// app/usernames/page.tsx — Username Hub Page

import type { Metadata } from "next";
import Link from "next/link";

// ── SEO Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
    title: "Instagram Usernames Hub — Best Username Ideas & Collections",
    description: "Browse curated Instagram username collections: aesthetic, attitude, stylish, unique, sad and more. Find the perfect handle for your profile.",
    alternates: { canonical: "https://www.biosstyle.com/usernames" },
};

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

// Minimal dataset for hub cards — mirrors the bios hub pattern
const usernamePages = [
    {
        slug: "instagram-username-for-girls",
        shortTitle: "Instagram Username for Girls",
        title: "Instagram Username for Girls",
        emoji: "🌸",
        gradient: "multi",
        volume: 240000,
        preview: ["rose.glow", "meraki.rose", "velvet.dreams", "pearl.styl"],
    },
    {
        slug: "instagram-usernames-for-boys",
        shortTitle: "Instagram Usernames for Boys",
        title: "Instagram Usernames for Boys",
        emoji: "🌙",
        gradient: "multi",
        volume: 210000,
        preview: ["neon.warden", "echo.carve", "steel.dusk", "tide.ledger"],
    },
    {
        slug: "aesthetic-instagram-usernames",
        shortTitle: "Aesthetic Usernames",
        title: "Aesthetic Instagram Usernames",
        emoji: "✨",
        gradient: "purple",
        volume: 68000,
        preview: ["kaleido.note", "studio.wisp", "paper.sunset", "orbit.dream"],
    },
    {
        slug: "attitude-instagram-usernames",
        shortTitle: "Attitude Usernames",
        title: "Attitude Instagram Usernames",
        emoji: "🔥",
        gradient: "pink",
        volume: 54000,
        preview: ["rebel.forth", "edge.tyson", "viper.gaze", "raw.venom"],
    },
    {
        slug: "stylish-instagram-usernames",
        shortTitle: "Stylish Usernames",
        title: "Stylish Instagram Usernames",
        emoji: "🎩",
        gradient: "cyan",
        volume: 33000,
        preview: ["velvet.expert", "neon.chic", "metro.rose", "mode.house"],
    },
    {
        slug: "unique-instagram-usernames",
        shortTitle: "Unique Usernames",
        title: "Unique Instagram Usernames",
        emoji: "🌟",
        gradient: "purple",
        volume: 22000,
        preview: ["petrichor.she", "mirror.rune", "opal.shift", "modern.crest"],
    },
    {
        slug: "sad-instagram-usernames",
        shortTitle: "Sad Usernames",
        title: "Sad Instagram Usernames",
        emoji: "💧",
        gradient: "pink",
        volume: 7200,
        preview: ["teardrop.bloom", "broken.sky", "midnight.sigh", "velvet.rain"],
    },
];

function Card({ page, priority }: { page: typeof usernamePages[number]; priority?: boolean }) {
    const grad = gradientMap[page.gradient as keyof typeof gradientMap] || gradientMap.purple;
    const glow = glowMap[page.gradient as keyof typeof glowMap] || glowMap.purple;

    return (
        <Link
            href={`/usernames/${page.slug}`}
            className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/[0.07] bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1"
            style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            aria-label={`Explore ${page.title} collection`}
        >
            <span
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: `0 0 40px ${glow}` }}
                aria-hidden="true"
            />

            <span className={`block h-0.75 w-full bg-linear-to-r ${grad}`} aria-hidden="true" />

            <div className="flex flex-col flex-1 p-5 gap-4">
                <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                        <span
                            className={`flex items-center justify-center w-10 h-10 rounded-xl text-xl bg-linear-to-br ${grad} shrink-0`}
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

                <ul className="flex flex-col gap-1.5" aria-label={`Sample ${page.shortTitle} usernames`}>
                    {page.preview.map((u, i) => (
                        <li key={i} className="text-xs text-white/55 leading-relaxed border border-white/5 rounded-lg px-3 py-2 bg-white/2 font-mono">
                            {u}
                        </li>
                    ))}
                </ul>

                <div className="mt-auto">
                    <span className={`text-xs font-semibold bg-linear-to-r ${grad} bg-clip-text text-transparent group-hover:opacity-80 transition-opacity`}>
                        View all →
                    </span>
                </div>
            </div>
        </Link>
    );
}

export default function UsernameHubPage() {
    const topPages = usernamePages.filter((p) => p.volume >= 100000);
    const midPages = usernamePages.filter((p) => p.volume >= 22200 && p.volume < 100000);
    const restPages = usernamePages.filter((p) => p.volume < 22200);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Instagram Username Hub",
        description: "Browse curated Instagram username collections: aesthetic, attitude, stylish, unique, sad and more.",
        url: "https://www.biosstyle.com/usernames",
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <main className="min-h-screen bg-[#0a0a0a] text-white">
                <header className="relative overflow-hidden pt-20 pb-16 px-4">
                    {/* decorative radial background removed per request */}

                    <div className="relative z-10 max-w-5xl mx-auto text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/4 text-xs text-white/60 mb-6 backdrop-blur-md">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-pulse" aria-hidden="true" />
                            Updated Weekly · Collections & Handle Ideas · No Login
                        </span>

                        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight mb-5">
                            The Instagram
                            <span className="bg-linear-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent"> Username</span>
                            Hub
                        </h1>

                        <p className="text-base sm:text-lg text-white/55 max-w-2xl mx-auto leading-relaxed mb-8">
                            Curated username collections for girls, boys, and every style — aesthetic, attitude, stylish, unique, sad, and more.
                        </p>

                        <nav aria-label="Username category quick links">
                            <div className="flex flex-wrap justify-center gap-2 mb-10">
                                {usernamePages.map((l) => (
                                    <Link
                                        key={l.slug}
                                        href={`/usernames/${l.slug}`}
                                        className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-white/10 bg-white/4 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/7 transition-all duration-200 backdrop-blur-sm"
                                    >
                                        {l.emoji} {l.shortTitle}
                                    </Link>
                                ))}
                            </div>
                        </nav>

                        <div className="inline-flex flex-wrap justify-center gap-6 sm:gap-10 px-6 py-4 rounded-2xl bg-white/3 border border-white/7 backdrop-blur-xl">
                            <div className="text-center">
                                <p className="font-display font-black text-2xl sm:text-3xl bg-linear-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">7+</p>
                                <p className="text-[11px] text-white/40 mt-0.5">Collections</p>
                            </div>

                            <div className="text-center">
                                <p className="font-display font-black text-2xl sm:text-3xl bg-linear-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">200+</p>
                                <p className="text-[11px] text-white/40 mt-0.5">Example Handles</p>
                            </div>

                            <div className="text-center">
                                <p className="font-display font-black text-2xl sm:text-3xl bg-linear-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">Free</p>
                                <p className="text-[11px] text-white/40 mt-0.5">Copy & Paste</p>
                            </div>
                        </div>
                    </div>
                </header>

                <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="top-usernames-heading">
                    <div className="mb-8">
                        <h2 id="top-usernames-heading" className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">Most Popular Username Collections</h2>
                        <p className="text-sm text-white/40">High-traffic username themes people search for every month.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {topPages.map((p) => (
                            <Card key={p.slug} page={p} priority />
                        ))}
                    </div>
                </section>

                <div className="max-w-5xl mx-auto px-4">
                    <div className="h-px bg-linear-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
                </div>

                <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="trending-usernames-heading">
                    <div className="mb-8">
                        <span className="text-xs font-semibold text-[#8b5cf6] uppercase tracking-widest mb-2 block">Trending right now</span>
                        <h2 id="trending-usernames-heading" className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">Trending Username Styles & Themes</h2>
                        <p className="text-sm text-white/40">Aesthetic, attitude, stylish, and unique collections curated for search and discovery.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {midPages.map((p) => (
                            <Card key={p.slug} page={p} />
                        ))}
                    </div>
                </section>

                {restPages.length > 0 && (
                    <section className="max-w-5xl mx-auto px-4 py-4 pb-12" aria-labelledby="more-usernames-heading">
                        <div className="mb-8">
                            <h2 id="more-usernames-heading" className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">More Username Collections</h2>
                            <p className="text-sm text-white/40">Niche and rising username ideas for specific vibes.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {restPages.map((p) => (
                                <Card key={p.slug} page={p} />
                            ))}
                        </div>
                    </section>
                )}

                <div className="max-w-5xl mx-auto px-4">
                    <div className="h-px bg-linear-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
                </div>

                <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="related-collections-heading">
                    <div className="mb-8">
                        <h2 id="related-collections-heading" className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">Related Instagram Collections</h2>
                        <p className="text-sm text-white/40">Complete your Instagram presence with curated bios, captions, and profile pictures.</p>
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
                            href="/captions"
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

                <section className="max-w-5xl mx-auto px-4 py-10" aria-label="About this username collection">
                    <article>
                        <div className="rounded-3xl border border-white/7 bg-white/2 backdrop-blur-xl p-6 sm:p-10 space-y-5">
                            <h2 className="font-display font-bold text-xl sm:text-2xl text-white">Why Your Instagram Username Matters</h2>

                            <p className="text-sm text-white/55 leading-relaxed">Your Instagram username is the primary identity across tags, search, and shares. Pick a handle that is memorable, readable, and aligned with your content tone. Whether you want a sad username for instagram for girl, a cool instagram username idea, or a brandable handle, this hub connects you to curated lists to try.</p>

                            <nav aria-label="Related username collections" className="pt-2 flex flex-wrap gap-2">
                                {usernamePages.map((p) => (
                                    <Link key={p.slug} href={`/usernames/${p.slug}`} className="text-xs px-3 py-1.5 rounded-full border border-white/8 bg-white/3 text-white/50 hover:text-white/80 hover:border-white/20 transition-colors">{p.shortTitle}</Link>
                                ))}
                            </nav>
                        </div>
                    </article>
                </section>

                <section className="max-w-5xl mx-auto px-4 py-4 pb-16" aria-labelledby="faq-heading">
                    <h2 id="faq-heading" className="font-display font-bold text-2xl sm:text-3xl text-white mb-8">Frequently Asked Questions</h2>
                    <div className="space-y-3">
                        <details className="group rounded-2xl border border-white/7 bg-white/2 backdrop-blur-xl overflow-hidden">
                            <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none select-none">
                                <span className="text-sm font-semibold text-white/85 pr-4">How do I pick a unique Instagram username?</span>
                                <span className="shrink-0 w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-open:rotate-45 transition-transform duration-200">+</span>
                            </summary>
                            <div className="px-5 pb-5">
                                <p className="text-sm text-white/50 leading-relaxed">Start with a mood or rare word, pair it with a simple second word, and keep the handle under 18 characters where possible. Check availability before you commit.</p>
                            </div>
                        </details>
                    </div>

                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "How do I pick a unique Instagram username?", acceptedAnswer: { "@type": "Answer", text: "Start with a mood or rare word, pair it with a simple second word, and keep the handle under 18 characters where possible. Check availability before you commit." } }] }) }} />
                </section>

                <section className="max-w-5xl mx-auto px-4 pb-20">
                    <div className="relative rounded-3xl overflow-hidden border border-white/[0.07] text-center py-14 px-6">
                        <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(ellipse at 50% 0%, #ff4fd8, transparent 65%), radial-gradient(ellipse at 80% 100%, #06b6d4, transparent 60%)" }} aria-hidden="true" />
                        <div className="relative z-10">
                            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white mb-3">Your perfect <span className="bg-linear-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">Instagram username</span> is one tap away.</h2>
                            <p className="text-sm text-white/45 mb-8 max-w-lg mx-auto">Pick a collection, copy your favourite handle, and paste it into your Instagram profile. Zero hassle, zero login.</p>
                            <Link href="/usernames/unique-instagram-usernames/" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white" style={{ background: "linear-gradient(135deg, #ff4fd8, #8b5cf6, #06b6d4)", boxShadow: "0 0 32px rgba(139,92,246,0.4)" }}>
                                ✨ Browse Unique Usernames Free
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
