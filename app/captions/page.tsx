// app/captions/page.tsx  — Caption Hub Page
// Route: /captions/
// Uses: captionHubData.ts

import type { Metadata } from "next";
import Link from "next/link";
import {
    captionHubMeta,
    captionPages,
    captionHubStats,
    captionHubFaqs,
    captionTips,
    captionRelatedLinks,
    type CaptionPage,
} from "@/data/captionHubData";

// ── SEO Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
    title: "Cool Love Captions for Instagram - Free Copy & Paste",
    description: "Find cool love captions for Instagram. Browse 500+ free copy-paste captions for girls—attitude, aesthetic, self-love, nature & more. No login.",
    alternates: { canonical: captionHubMeta.canonical },
    openGraph: {
        title: captionHubMeta.ogTitle,
        description: captionHubMeta.ogDescription,
        url: captionHubMeta.canonical,
        images: [{ url: captionHubMeta.ogImage, width: 1200, height: 630 }],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: captionHubMeta.ogTitle,
        description: captionHubMeta.ogDescription,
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

// ── Caption Card ──────────────────────────────────────────────────────────────
function CaptionCard({ page, featured }: { page: CaptionPage; featured?: boolean }) {
    const grad = gradientMap[page.gradient];
    const glow = glowMap[page.gradient];

    return (
        <Link
            href={`/captions/${page.slug}/`}
            className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/[0.07] bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1"
            style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            aria-label={`Explore ${page.title}`}
        >
            {/* Hover glow */}
            <span
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: `0 0 40px ${glow}` }}
                aria-hidden="true"
            />

            {/* Top gradient bar */}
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
                        <h2 className="font-display font-bold text-white text-base leading-snug group-hover:text-white/90 transition-colors">
                            {page.shortTitle}
                        </h2>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                        {page.fastWin && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#06b6d4]/10 text-[#06b6d4] border border-[#06b6d4]/20 whitespace-nowrap">
                                ⚡ Trending
                            </span>
                        )}
                        {featured && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#ff4fd8]/10 text-[#ff4fd8] border border-[#ff4fd8]/20 whitespace-nowrap">
                                🔥 Top Pick
                            </span>
                        )}
                    </div>
                </div>

                {/* Preview captions */}
                <ul className="flex flex-col gap-1.5" aria-label={`Sample ${page.shortTitle}`}>
                    {page.previewCaptions.map((cap, i) => (
                        <li
                            key={i}
                            className="text-xs text-white/55 leading-relaxed border border-white/[0.05] rounded-lg px-3 py-2 bg-white/[0.02] font-mono"
                        >
                            {cap}
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <div className="mt-auto">
                    <span className={`text-xs font-semibold bg-gradient-to-r ${grad} bg-clip-text text-transparent group-hover:opacity-80 transition-opacity`}>
                        View all →
                    </span>
                </div>
            </div>
        </Link>
    );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function CaptionHubPage() {
    // Tier 1: 22K+ (main captions for girls page)
    const tier1 = captionPages.filter((p) => p.volume >= 22000);
    // Tier 2: 4K–22K (attitude, traditional, self love x3, hashtag, aesthetic, nature)
    const tier2 = captionPages.filter((p) => p.volume >= 4000 && p.volume < 22000);
    // Tier 3: niche (couple attitude captions)
    const tier3 = captionPages.filter((p) => p.volume < 4000);

    return (
        <>
            {/* CollectionPage JSON-LD */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(captionHubMeta.jsonLd) }}
            />

            <main className="min-h-screen bg-[#0a0a0a] text-white">

                {/* ── HERO ──────────────────────────────────────────────────────── */}
                <header className="relative overflow-hidden pt-20 pb-16 px-4">
                    {/* Ambient blobs */}
                    <div
                        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[420px] rounded-full opacity-20 blur-[110px]"
                        style={{ background: "radial-gradient(ellipse, #ff4fd8, #8b5cf6, transparent)" }}
                        aria-hidden="true"
                    />
                    <div
                        className="pointer-events-none absolute top-20 right-0 w-[320px] h-[320px] rounded-full opacity-10 blur-[80px]"
                        style={{ background: "#06b6d4" }}
                        aria-hidden="true"
                    />

                    <div className="relative z-10 max-w-5xl mx-auto text-center">
                        {/* Pill */}
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs text-white/60 mb-6 backdrop-blur-md">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4fd8] animate-pulse" aria-hidden="true" />
                            Updated Weekly · 500+ Copy-Paste Captions · No Login
                        </span>

                        {/* H1 */}
                        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight mb-5">
                            Cool{" "}
                            <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                                Love Captions
                            </span>{" "}
                            for Instagram
                        </h1>

                        <p className="text-base sm:text-lg text-white/55 max-w-2xl mx-auto leading-relaxed mb-8">
                            Discover the perfect{" "}
                            <strong className="text-white/80 font-semibold">cool Instagram captions</strong> and{" "}
                            <strong className="text-white/80 font-semibold">love captions for girls</strong> — attitude,
                            self love, aesthetic, traditional, nature, Hindi, and more.
                            Every caption is free to{" "}
                            <strong className="text-white/80 font-semibold">copy and paste</strong> instantly. No login required.
                        </p>

                        {/* Quick nav — all 10 real categories */}
                        <nav aria-label="Caption category quick links">
                            <div className="flex flex-wrap justify-center gap-2 mb-10">
                                {captionRelatedLinks.map((l) => (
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

                        {/* Stats */}
                        <div className="inline-flex flex-wrap justify-center gap-6 sm:gap-10 px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] backdrop-blur-xl">
                            {captionHubStats.map((s) => (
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

                {/* ── TIER 1: MOST SEARCHED ─────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-8" aria-labelledby="popular-captions-heading">
                    <div className="mb-8">
                        <h2
                            id="popular-captions-heading"
                            className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                        >
                            Most Searched Caption Categories
                        </h2>
                        <p className="text-sm text-white/40">
                            Millions of people search for these caption styles every month — the definitive collections.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tier1.map((page, i) => (
                            <CaptionCard key={page.slug} page={page} featured={i === 0} />
                        ))}
                    </div>
                </section>

                {/* ── DIVIDER ───────────────────────────────────────────────────── */}
                <div className="max-w-5xl mx-auto px-4">
                    <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
                </div>

                {/* ── TIER 2: TRENDING ──────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="trending-captions-heading">
                    <div className="mb-8">
                        <span className="text-xs font-semibold text-[#ff4fd8] uppercase tracking-widest mb-2 block">
                            Trending now
                        </span>
                        <h2
                            id="trending-captions-heading"
                            className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                        >
                            Trending Caption Styles
                        </h2>
                        <p className="text-sm text-white/40">
                            Self love captions, aesthetic captions, nature captions, hashtag captions & more — every mood covered.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tier2.map((page) => (
                            <CaptionCard key={page.slug} page={page} />
                        ))}
                    </div>
                </section>

                {/* ── CAPTION TIPS ──────────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-4 pb-12" aria-labelledby="caption-tips-heading">
                    <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl overflow-hidden">
                        <div
                            className="h-1 w-full"
                            style={{ background: "linear-gradient(90deg, #ff4fd8, #8b5cf6, #06b6d4)" }}
                            aria-hidden="true"
                        />
                        <div className="p-6 sm:p-10">
                            <h2
                                id="caption-tips-heading"
                                className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                            >
                                How to Write the Perfect Instagram Caption
                            </h2>
                            <p className="text-sm text-white/40 mb-8 max-w-2xl">
                                The right caption can double your engagement. Here are five rules the top creators follow.
                            </p>

                            <ol
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                                aria-label="Caption writing tips"
                            >
                                {captionTips.map((tip) => (
                                    <li
                                        key={tip.step}
                                        className="flex flex-col gap-2 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
                                    >
                                        <span
                                            className="font-display font-black text-3xl bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] bg-clip-text text-transparent leading-none"
                                            aria-hidden="true"
                                        >
                                            {tip.step}
                                        </span>
                                        <strong className="text-white font-semibold text-sm">{tip.heading}</strong>
                                        <p className="text-xs text-white/45 leading-relaxed">{tip.body}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </section>

                {/* ── TIER 3: NICHE PAGES ───────────────────────────────────────── */}
                {tier3.length > 0 && (
                    <section className="max-w-5xl mx-auto px-4 py-4 pb-12" aria-labelledby="more-captions-heading">
                        <div className="mb-8">
                            <h2
                                id="more-captions-heading"
                                className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                            >
                                More Caption Collections
                            </h2>
                            <p className="text-sm text-white/40">
                                Couple attitude captions and niche styles for every kind of Instagram post.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {tier3.map((page) => (
                                <CaptionCard key={page.slug} page={page} />
                            ))}
                        </div>
                    </section>
                )}

                {/* ── SEO PROSE BLOCK ───────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-4 pb-12" aria-label="About this caption collection">
                    <article>
                        <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl p-6 sm:p-10 space-y-5">
                            <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                                Why the Right Instagram Caption Makes All the Difference
                            </h2>

                            <p className="text-sm text-white/55 leading-relaxed">
                                Your photo gets attention — your{" "}
                                <strong className="text-white/80">Instagram caption</strong> keeps it. The best{" "}
                                <strong className="text-white/80">cool love captions for Instagram</strong> do three things:
                                they reflect your personality, invite engagement, and make people stop their scroll.
                                Whether you need a fierce{" "}
                                <strong className="text-white/80">attitude caption for girls</strong> or a heartfelt{" "}
                                <strong className="text-white/80">love caption</strong>, the right
                                words turn a good photo into a viral post.
                            </p>

                            <p className="text-sm text-white/55 leading-relaxed">
                                Right now the fastest-growing caption styles are{" "}
                                <strong className="text-white/80">self love captions in Hindi for Instagram</strong> —
                                empowering lines that resonate with Hindi-speaking audiences —{" "}
                                <strong className="text-white/80">aesthetic captions for Instagram</strong> for dreamy
                                and poetic posts, and{" "}
                                <strong className="text-white/80">nature captions for Instagram</strong> for anyone
                                capturing travel, mountains, or golden-hour moments. Our{" "}
                                <strong className="text-white/80">hashtag captions for Instagram</strong> page pairs
                                ready-to-copy captions with the right hashtags for maximum reach.
                            </p>

                            <p className="text-sm text-white/55 leading-relaxed">
                                We also cover niche styles:{" "}
                                <strong className="text-white/80">traditional captions for girls</strong> for saree and
                                ethnic wear posts,{" "}
                                <strong className="text-white/80">attitude captions for couples</strong> for power
                                couple energy, and multiple{" "}
                                <strong className="text-white/80">self love caption</strong> pages for both
                                English and Hindi audiences. Everything is 100% free — tap to copy and paste
                                directly into your Instagram post.
                            </p>

                            {/* Internal link block */}
                            <nav
                                aria-label="Related caption collections"
                                className="pt-2 flex flex-wrap gap-2"
                            >
                                {captionRelatedLinks.map((l) => (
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
                        <p className="text-sm text-white/40">Enhance your Instagram presence with curated bios, usernames, and profile pictures.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <Link
                            href="/bios/"
                            className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
                            style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
                        >
                            <span className={`block h-0.75 w-full bg-linear-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] mb-4`} aria-hidden="true" />
                            <span className="text-2xl mb-2">📝</span>
                            <h3 className="font-display font-bold text-white text-lg mb-2">Instagram Bios Hub</h3>
                            <p className="text-sm text-white/55 leading-relaxed flex-1">Discover unique, attitude, stylish, and sad Instagram bios for girls and boys.</p>
                            <span className="text-xs font-semibold text-[#8b5cf6] mt-4 group-hover:opacity-80 transition-opacity">Browse Bios →</span>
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
                        {captionHubFaqs.map((faq, i) => (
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

                    {/* FAQPage JSON-LD */}
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "FAQPage",
                                mainEntity: captionHubFaqs.map((f) => ({
                                    "@type": "Question",
                                    name: f.question,
                                    acceptedAnswer: { "@type": "Answer", text: f.answer },
                                })),
                            }),
                        }}
                    />
                </section>

                {/* ── FOOTER CTA ────────────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 pb-20">
                    <div className="relative rounded-3xl overflow-hidden border border-white/[0.07] text-center py-14 px-6">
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
                                    caption
                                </span>{" "}
                                is one tap away.
                            </h2>
                            <p className="text-sm text-white/45 mb-8 max-w-md mx-auto">
                                Pick a category, copy your favourite caption, and paste it directly into your Instagram post.
                                Zero hassle. Zero login.
                            </p>
                            <div className="flex flex-wrap justify-center gap-3">
                                <Link
                                    href="/captions/instagram-captions-for-girls/"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white"
                                    style={{
                                        background: "linear-gradient(135deg, #ff4fd8, #8b5cf6, #06b6d4)",
                                        boxShadow: "0 0 32px rgba(139,92,246,0.4)",
                                    }}
                                >
                                    💫 Browse All Captions
                                </Link>
                                <Link
                                    href="/captions/instagram-captions-for-girls-attitude/"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white/80 border border-white/15 hover:border-white/30 hover:text-white transition-all duration-200"
                                >
                                    🔥 Attitude Captions
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </>
    );
}