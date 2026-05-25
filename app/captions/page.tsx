
import type { Metadata } from "next";
import Link from "next/link";
import {
    captionHubMeta,
    captionPages,
    captionHubStats,
    captionHubFaqs,
    captionTips,
    type CaptionPage,
} from "@/data/captionHubData";

// ── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
    title: captionHubMeta.title,
    description: captionHubMeta.description,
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

// ── Gradient Maps ─────────────────────────────────────────────────────────────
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
                        <div>
                            <h2 className="font-display font-bold text-white text-base leading-snug group-hover:text-white/90 transition-colors">
                                {page.shortTitle}
                            </h2>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                        {page.fastWin && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#06b6d4]/10 text-[#06b6d4] border border-[#06b6d4]/20 whitespace-nowrap">
                                ⚡ Fast Rank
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

                {/* Footer */}
                <div className="mt-auto flex items-center justify-between">
                  
                    <span className={`text-xs font-semibold bg-gradient-to-r ${grad} bg-clip-text text-transparent group-hover:opacity-80 transition-opacity`}>
                        View all →
                    </span>
                </div>
            </div>
        </Link>
    );
}


// ── Page ──────────────────────────────────────────────────────────────────────
export default function CaptionHubPage() {
    const tier1 = captionPages.filter((p) => p.volume >= 22000);
    const tier2 = captionPages.filter((p) => p.volume >= 4000 && p.volume < 22000);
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
                            Updated Weekly · 500+ Copy-Paste Captions for Girls
                        </span>

                        {/* H1 */}
                        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight mb-5">
                            Instagram{" "}
                            <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                                Captions for Girls
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-white/55 max-w-2xl mx-auto leading-relaxed mb-8">
                            Find the perfect <strong className="text-white/80 font-semibold">caption for instagram for girls</strong> —
                            short, attitude, aesthetic, cute, traditional, Hindi shayari, and more.
                            Every caption is free to <strong className="text-white/80 font-semibold">copy and paste</strong> instantly.
                        </p>

                        {/* Quick nav */}
                        <div className="flex flex-wrap justify-center gap-2 mb-10">
                            {[
                                { label: "Short Captions", href: "/captions/short-captions-for-instagram-for-girls/" },
                                { label: "Attitude Captions", href: "/captions/attitude-captions-for-instagram-for-girls/" },
                                { label: "Self Love Captions", href: "/captions/self-captions-for-instagram-for-girls/" },
                                { label: "Traditional Captions", href: "/captions/traditional-captions-for-instagram-for-girls/" },
                                { label: "Hindi Captions", href: "/captions/instagram-captions-for-girls-in-hindi/" },
                                { label: "Cute Captions", href: "/captions/cute-captions-for-instagram-for-girls/" },
                            ].map((l) => (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/20 hover:bg-white/[0.07] transition-all duration-200 backdrop-blur-sm"
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </div>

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

                {/* ── FAST-WIN SPOTLIGHT ────────────────────────────────────────── */}
                {/* <section className="max-w-5xl mx-auto px-4 py-10" aria-labelledby="fast-win-heading">
                    <div className="rounded-3xl border border-[#06b6d4]/20 bg-[#06b6d4]/[0.04] backdrop-blur-xl overflow-hidden">
                        <div className="h-[2px] w-full bg-gradient-to-r from-[#06b6d4] via-[#8b5cf6] to-[#ff4fd8]" aria-hidden="true" />
                        <div className="p-6 sm:p-8">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
                                <span className="text-[#06b6d4] text-lg" aria-hidden="true">⚡</span>
                                <div>
                                    <h2 id="fast-win-heading" className="font-display font-bold text-white text-lg sm:text-xl">
                                        Fast-Rank Caption Pages
                                    </h2>
                                    <p className="text-xs text-white/40 mt-0.5">
                                        Low keyword difficulty (KD ≤ 25) — these pages are built to rank quickly on Google.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {fastWinPages.map((p) => (
                                    <Link
                                        key={p.href}
                                        href={p.href}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-sm text-white/80 hover:text-white transition-all duration-200 backdrop-blur-sm group"
                                    >
                                        <span>{p.label}</span>
                                        <KdBadge kd={p.kd} />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </section> */}

                {/* ── TIER 1: HIGH VOLUME ───────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-8" aria-labelledby="popular-captions-heading">
                    <div className="mb-8">
                        <h2
                            id="popular-captions-heading"
                            className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                        >
                            Most Searched Caption Categories
                        </h2>
                        <p className="text-sm text-white/40">
                            Millions of girls search for these caption styles every month — the definitive collections.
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

                {/* ── TIER 2: MID VOLUME ────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="trending-captions-heading">
                    <div className="mb-8">
                        <span className="text-xs font-semibold text-[#ff4fd8] uppercase tracking-widest mb-2 block">
                            Trending now
                        </span>
                        <h2
                            id="trending-captions-heading"
                            className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                        >
                            Trending Caption Styles for Girls
                        </h2>
                        <p className="text-sm text-white/40">
                            Outfit captions, smile captions, self love captions, post captions — every moment covered.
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
                                The right <strong className="text-white/60">caption for instagram for girls</strong> can double
                                your engagement. Here are five rules the top creators follow.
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
                <section className="max-w-5xl mx-auto px-4 py-4 pb-12" aria-labelledby="more-captions-heading">
                    <div className="mb-8">
                        <h2
                            id="more-captions-heading"
                            className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                        >
                            More Caption Collections for Girls
                        </h2>
                        <p className="text-sm text-white/40">
                            Niche caption pages with low competition — Hindi, Punjabi, love, funny, and aesthetic captions for every girl&apos;s Instagram.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tier3.map((page) => (
                            <CaptionCard key={page.slug} page={page} />
                        ))}
                    </div>
                </section>

                {/* ── SEO PROSE BLOCK ───────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-4 pb-12">
                    <article>
                        <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl p-6 sm:p-10 space-y-5">
                            <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                                Why the Right Instagram Caption Makes All the Difference
                            </h2>

                            <p className="text-sm text-white/55 leading-relaxed">
                                Your photo gets attention — your <strong className="text-white/80">Instagram caption</strong> keeps it.
                                The best <strong className="text-white/80">Instagram captions for girls</strong> do three things at once:
                                they reflect your personality, invite engagement, and make people stop their scroll. Whether you need a
                                fierce <strong className="text-white/80">attitude caption for instagram for girl</strong> or a
                                soft <strong className="text-white/80">self love caption for instagram for girl</strong>, the right words
                                turn a good photo into a viral post.
                            </p>

                            <p className="text-sm text-white/55 leading-relaxed">
                                Short captions dominate in 2025. A punchy <strong className="text-white/80">short caption for
                                    instagram for girl</strong> — under 10 words, maybe a single emoji — outperforms paragraph-length
                                captions almost every time. But context matters: a traditional outfit post earns a thoughtful
                                <strong className="text-white/80"> traditional look caption</strong>, while a mirror selfie needs
                                something snappier, like our <strong className="text-white/80">attitude captions for instagram for girl</strong> collection.
                            </p>

                            <p className="text-sm text-white/55 leading-relaxed">
                                We cover every niche: <strong className="text-white/80">cute instagram captions for girls</strong>,
                                <strong className="text-white/80"> aesthetic captions</strong>, festival captions for Diwali, Navratri,
                                Eid and Garba, <strong className="text-white/80">Instagram captions for girls in Hindi</strong>, Punjabi
                                captions, and even <strong className="text-white/80">funny instagram captions for girls</strong> for those
                                who make followers laugh. Everything is free — just tap the copy button and you&apos;re done.
                            </p>
                        </div>
                    </article>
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
                                Pick a category below, find your vibe, and copy the caption directly into your Instagram post.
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
                                    href="/captions/attitude-captions-for-instagram-for-girls/"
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