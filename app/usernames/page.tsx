
import type { Metadata } from "next";
import Link from "next/link";
import {
    usernameHubMeta,
    usernamePages,
    usernameHubStats,
    usernameHubFaqs,
    usernameTips,

    type UsernamePage,
} from "@/data/usernameHubData";

// ── SEO Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
    title: usernameHubMeta.title,
    description: usernameHubMeta.description,
    alternates: { canonical: usernameHubMeta.canonical },
    openGraph: {
        title: usernameHubMeta.ogTitle,
        description: usernameHubMeta.ogDescription,
        url: usernameHubMeta.canonical,
        images: [{ url: usernameHubMeta.ogImage, width: 1200, height: 630 }],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: usernameHubMeta.ogTitle,
        description: usernameHubMeta.ogDescription,
    },
};

// ── Helpers ───────────────────────────────────────────────────────────────────
const gradientMap = {
    pink: "from-[#ff4fd8] to-[#8b5cf6]",
    purple: "from-[#8b5cf6] to-[#06b6d4]",
    cyan: "from-[#06b6d4] to-[#8b5cf6]",
    multi: "from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4]",
};
const glowMap = {
    pink: "rgba(255,79,216,0.32)",
    purple: "rgba(139,92,246,0.32)",
    cyan: "rgba(6,182,212,0.32)",
    multi: "rgba(139,92,246,0.32)",
};


// ── Username Card ─────────────────────────────────────────────────────────────
function UsernameCard({ page, hero }: { page: UsernamePage; hero?: boolean }) {
    const grad = gradientMap[page.gradient];
    const glow = glowMap[page.gradient];

    return (
        <Link
            href={`/usernames/${page.slug}/`}
            className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/[0.07] bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1"
            style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.45)" }}
            aria-label={`Browse ${page.title}`}
        >
            {/* Hover glow ring */}
            <span
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: `0 0 44px ${glow}` }}
                aria-hidden="true"
            />

            {/* Gradient accent line */}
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
                            <h2 className="font-display font-bold text-white text-[15px] leading-snug group-hover:text-white/90 transition-colors">
                                {page.shortTitle}
                            </h2>
                            {/* <span className="text-[11px] text-white/35">{page.badge}</span> */}
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                        {hero && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#ff4fd8]/10 text-[#ff4fd8] border border-[#ff4fd8]/20">
                                🔥 #1 Pick
                            </span>
                        )}
                        {page.fastWin && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#06b6d4]/10 text-[#06b6d4] border border-[#06b6d4]/20 whitespace-nowrap">
                                ⚡ Trending
                            </span>
                        )}
                    </div>
                </div>

                {/* Preview usernames — styled like @handles */}
                <ul className="flex flex-col gap-1.5" aria-label={`Sample ${page.shortTitle}`}>
                    {page.previews.map((handle, i) => (
                        <li
                            key={i}
                            className="text-xs text-white/60 leading-none border border-white/[0.05] rounded-lg px-3 py-2.5 bg-white/[0.02] font-mono tracking-wide"
                        >
                            {handle}
                        </li>
                    ))}
                </ul>

                {/* Footer CTA */}
                <div className="mt-auto flex items-center justify-end">
                    <span
                        className={`text-xs font-semibold bg-gradient-to-r ${grad} bg-clip-text text-transparent group-hover:opacity-75 transition-opacity`}
                    >
                        Browse all →
                    </span>
                </div>
            </div>
        </Link>
    );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function UsernameHubPage() {
    const [heroPage, ...restPages] = usernamePages;
    const mainPages = restPages.filter((p) => (p as any).volume >= 1000);
    const nichePages = restPages.filter((p) => (p as any).volume < 1000);

    return (
        <>
            {/* Structured data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(usernameHubMeta.jsonLd) }}
            />

            <main className="min-h-screen bg-[#0a0a0a] text-white">

                {/* ── HERO ──────────────────────────────────────────────────────── */}
                <header className="relative overflow-hidden pt-20 pb-16 px-4">
                    <div
                        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[650px] h-[420px] rounded-full opacity-[0.18] blur-[110px]"
                        style={{ background: "radial-gradient(ellipse, #8b5cf6, #ff4fd8, transparent)" }}
                        aria-hidden="true"
                    />
                    <div
                        className="pointer-events-none absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full opacity-[0.08] blur-[80px]"
                        style={{ background: "#06b6d4" }}
                        aria-hidden="true"
                    />

                    <div className="relative z-10 max-w-5xl mx-auto text-center">
                        {/* Live indicator */}
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs text-white/55 mb-6 backdrop-blur-md">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-pulse" aria-hidden="true" />
                            Fresh weekly · 500+ username ideas for girls
                        </span>

                        {/* H1 */}
                        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight mb-5">
                            Instagram{" "}
                            <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                                Usernames for Girls
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-white/50 max-w-2xl mx-auto leading-relaxed mb-8">
                            Aesthetic, cute, attitude, sad, savage, and unique Instagram username ideas — all in one place.
                            Pick a vibe, copy the handle, and claim it before someone else does.
                        </p>

                        {/* Quick filter pills */}
                        <nav aria-label="Username categories" className="flex flex-wrap justify-center gap-2 mb-10">
                            {[
                                { label: "✨ Aesthetic", href: "/usernames/aesthetic-usernames-for-instagram-for-girls/" },
                                { label: "🎀 Cute", href: "/usernames/cute-usernames-for-instagram-for-girls/" },
                                { label: "🔥 Attitude", href: "/usernames/attitude-username-for-instagram-for-girls/" },
                                { label: "🥀 Sad", href: "/usernames/sad-username-for-instagram-for-girls/" },
                                { label: "😈 Savage", href: "/usernames/savage-username-for-instagram-for-girls/" },
                                { label: "💡 Ideas", href: "/usernames/instagram-username-ideas-for-girls/" },
                            ].map((l) => (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-white/10 bg-white/[0.04] text-white/65 hover:text-white hover:border-white/20 hover:bg-white/[0.07] transition-all duration-200 backdrop-blur-sm"
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Stats */}
                        <div className="inline-flex flex-wrap justify-center gap-6 sm:gap-10 px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] backdrop-blur-xl">
                            {usernameHubStats.map((s) => (
                                <div key={s.label} className="text-center">
                                    <p className="font-display font-black text-2xl sm:text-3xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                                        {s.value}
                                    </p>
                                    <p className="text-[11px] text-white/35 mt-0.5">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </header>



                {/* ── HERO CARD (primary page) ──────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 pb-6" aria-labelledby="top-pick-heading">
                    <h2
                        id="top-pick-heading"
                        className="font-display font-bold text-2xl sm:text-3xl text-white mb-5"
                    >
                        Top Username Collection
                    </h2>
                    <div className="sm:max-w-sm">
                        <UsernameCard page={heroPage} hero />
                    </div>
                </section>

                {/* ── MAIN GRID ─────────────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-6" aria-labelledby="all-usernames-heading">
                    <div className="mb-6">
                        <h2
                            id="all-usernames-heading"
                            className="font-display font-bold text-2xl sm:text-3xl text-white mb-1"
                        >
                            Browse by Vibe
                        </h2>
                        <p className="text-sm text-white/40">
                            Every style of Instagram username for girls, sorted so you can find yours in seconds.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {mainPages.map((page) => (
                            <UsernameCard key={page.slug} page={page} />
                        ))}
                    </div>
                </section>

                {/* ── DIVIDER ───────────────────────────────────────────────────── */}
                <div className="max-w-5xl mx-auto px-4 py-4">
                    <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
                </div>

                {/* ── TIPS ──────────────────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 py-8" aria-labelledby="username-tips-heading">
                    <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl overflow-hidden">
                        <div
                            className="h-1 w-full"
                            style={{ background: "linear-gradient(90deg, #ff4fd8, #8b5cf6, #06b6d4)" }}
                            aria-hidden="true"
                        />
                        <div className="p-6 sm:p-10">
                            <h2
                                id="username-tips-heading"
                                className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
                            >
                                How to Choose the Perfect Instagram Username
                            </h2>
                            <p className="text-sm text-white/40 mb-8 max-w-2xl">
                                Your username is your identity on Instagram — it shows up on every post, every tag, every search result.
                                Here&apos;s how to pick one that actually works.
                            </p>
                            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Tips to choose Instagram username">
                                {usernameTips.map((tip) => (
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

                {/* ── NICHE PAGES ───────────────────────────────────────────────── */}
                {nichePages.length > 0 && (
                    <section className="max-w-5xl mx-auto px-4 py-6 pb-12" aria-labelledby="niche-usernames-heading">
                        <div className="mb-6">
                            <h2
                                id="niche-usernames-heading"
                                className="font-display font-bold text-xl sm:text-2xl text-white mb-1"
                            >
                                More Username Collections
                            </h2>
                            <p className="text-sm text-white/40">
                                Regional and niche username ideas — Punjabi, Indian, and more.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {nichePages.map((page) => (
                                <UsernameCard key={page.slug} page={page} />
                            ))}
                        </div>
                    </section>
                )}

                {/* ── SEO PROSE ─────────────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 pb-12">
                    <article>
                        <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl p-6 sm:p-10 space-y-5">
                            <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                                Why Your Instagram Username Matters More Than You Think
                            </h2>
                            <p className="text-sm text-white/50 leading-relaxed">
                                Your Instagram username is the first thing people see — before your photos, before your bio,
                                before anything else. A great username for Instagram for girls does two things at once: it tells
                                people exactly who you are, and it&apos;s easy enough to remember that they&apos;ll come back to find you.
                                Whether you want something aesthetic and dreamy, bold and full of attitude, or uniquely you —
                                the right handle makes your profile feel intentional from the very first glance.
                            </p>
                            <p className="text-sm text-white/50 leading-relaxed">
                                The most popular styles right now are aesthetic usernames that feel poetic and visual,
                                cute Instagram usernames that are warm and approachable, and attitude-driven handles that
                                project confidence. Sad usernames and savage usernames are growing fast too — they connect with
                                audiences who value raw, honest expression over a polished persona. If you want something with
                                cultural roots, our Arabic username and Punjabi username collections bring elegance and identity
                                to your profile.
                            </p>
                            <p className="text-sm text-white/50 leading-relaxed">
                                Every username idea on this page is free to copy and use. We refresh the collections weekly so
                                you&apos;re never working from a stale list. Pick your vibe, browse the category, and claim your
                                handle before it disappears.
                            </p>
                        </div>
                    </article>
                </section>

                {/* ── FAQ ───────────────────────────────────────────────────────── */}
                <section className="max-w-5xl mx-auto px-4 pb-16" aria-labelledby="faq-heading">
                    <h2
                        id="faq-heading"
                        className="font-display font-bold text-2xl sm:text-3xl text-white mb-8"
                    >
                        Frequently Asked Questions
                    </h2>

                    <div className="space-y-3">
                        {usernameHubFaqs.map((faq, i) => (
                            <details
                                key={i}
                                className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl overflow-hidden"
                            >
                                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none select-none">
                                    <span className="text-sm font-semibold text-white/80 pr-4">{faq.question}</span>
                                    <span
                                        className="shrink-0 w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-open:rotate-45 transition-transform duration-200"
                                        aria-hidden="true"
                                    >
                                        +
                                    </span>
                                </summary>
                                <div className="px-5 pb-5">
                                    <p className="text-sm text-white/45 leading-relaxed">{faq.answer}</p>
                                </div>
                            </details>
                        ))}
                    </div>

                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "FAQPage",
                                mainEntity: usernameHubFaqs.map((f) => ({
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
                            className="absolute inset-0 opacity-[0.09]"
                            style={{
                                background:
                                    "radial-gradient(ellipse at 30% 0%, #8b5cf6, transparent 60%), radial-gradient(ellipse at 80% 100%, #ff4fd8, transparent 55%)",
                            }}
                            aria-hidden="true"
                        />
                        <div className="relative z-10">
                            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white mb-3">
                                Find your{" "}
                                <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                                    perfect username
                                </span>{" "}
                                today.
                            </h2>
                            <p className="text-sm text-white/40 mb-8 max-w-md mx-auto">
                                500+ Instagram username ideas for girls — aesthetic, cute, attitude, and more.
                                Completely free, no sign-up needed.
                            </p>
                            <div className="flex flex-wrap justify-center gap-3">
                                <Link
                                    href="/usernames/instagram-usernames-for-girls/"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white"
                                    style={{
                                        background: "linear-gradient(135deg, #ff4fd8, #8b5cf6, #06b6d4)",
                                        boxShadow: "0 0 32px rgba(139,92,246,0.38)",
                                    }}
                                >
                                    ✨ Browse All Usernames
                                </Link>
                                <Link
                                    href="/usernames/aesthetic-usernames-for-instagram-for-girls/"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white/75 border border-white/15 hover:border-white/30 hover:text-white transition-all duration-200"
                                >
                                    🌙 Aesthetic Picks
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </>
    );
}