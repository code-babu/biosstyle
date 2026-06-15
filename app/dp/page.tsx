import type { Metadata } from "next";
import Link from "next/link";
import { DP_GALLERY } from "@/data/dp-data";

const DP_HUB_CARDS = [
    {
        href: "/dp/aesthetic-dp-for-instagram",
        title: "Aesthetic DP for Instagram",
        description:
            "Trendy profile pictures with pastel tones, moody lighting, and expressive girl portraits.",
        emoji: "🎨",
        category: "aesthetic",
    },
    {
        href: "/dp/best-dp-for-instagram-for-girls",
        title: "Best DP for Instagram for Girls",
        description:
            "Handpicked top girl DP images for Instagram, selected for style, clarity, and profile-ready impact.",
        emoji: "⭐",
        category: "all",
    },
    {
        href: "/dp/couple-dp-for-instagram",
        title: "Couple DP for Instagram",
        description:
            "Romantic matching DPs and partner profile pictures designed for couples who want a coordinated look.",
        emoji: "💑",
    },
    {
        href: "/dp/instagram-cute-dp",
        title: "Instagram Cute DP",
        description:
            "Adorable girl DPs with soft lighting, playful poses, and charming smiles for a cute Instagram profile.",
        emoji: "🥰",
        category: "cute",
    },
    {
        href: "/dp/instagram-dp-for-girls",
        title: "Instagram DP for Girls",
        description:
            "A versatile gallery of girl DPs for Instagram — from elegant portraits to everyday aesthetic looks.",
        emoji: "📸",
        category: "all",
    },
    {
        href: "/dp/instagram-hijab-dp",
        title: "Instagram Hijab DP",
        description:
            "Beautiful hijab-friendly Instagram DPs with modest style, soft lighting, and modern portrait composition.",
        emoji: "🧕",
        category: "hijab",
    },
    {
        href: "/dp/love-dp-for-instagram",
        title: "Love DP for Instagram",
        description:
            "Sweet and romantic DPs for Instagram that capture love, connection, and couple-worthy moods.",
        emoji: "💕",
    },
    {
        href: "/dp/sad-dp-for-instagram",
        title: "Sad DP for Instagram",
        description:
            "Moody and emotional sad DPs for Instagram with thoughtful portrait styles and expressive vibes.",
        emoji: "🌧️",
        category: "sad",
    },
];

function DPCard({ href, title, description, emoji }: {
    href: string;
    title: string;
    description: string;
    emoji: string;
}) {
    return (
        <Link
            href={href}
            className="group block rounded-3xl border border-white/8 bg-white/3 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/6"
            aria-label={`Explore ${title}`}
        >
            <div className="flex items-center justify-between gap-4 mb-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-pink-500 via-violet-500 to-cyan-500 text-xl">
                    {emoji}
                </span>

            </div>
            <h2 className="font-display text-xl font-bold text-white mb-3">{title}</h2>
            <p className="text-sm leading-6 text-white/70">{description}</p>
        </Link>
    );
}

export const metadata: Metadata = {
    title: "Instagram DP Hub 2026 – Browse All DP Categories",
    description:
        "Discover the Instagram DP hub with all DP categories — aesthetic, cute, couple, hijab, love, sad, and best picks. Free HD profile pictures for girls.",
    openGraph: {
        title: "Instagram DP Hub 2026 – Browse All DP Categories",
        description:
            "Explore all Instagram DP categories in one place. Find aesthetic, cute, couple, hijab, love, sad and best girl DPs with free downloads.",
        type: "website",
        url: "https://www.biosstyle.com/dp",
    },
    keywords: [
        "instagram dp hub",
        "dp categories",
        "aesthetic dp for instagram",
        "cute dp for instagram",
        "couple dp for instagram",
        "hijab dp",
        "sad dp for instagram",
        "best dp for instagram for girls",
        "instagram dp gallery",
    ],
};

export default function DPHubPage() {
    const totalDPs = DP_GALLERY.length;

    return (
        <main className="min-h-screen bg-[#050505] text-white">
            <section className="relative overflow-hidden pt-20 pb-16 px-4">
                <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-95 opacity-20 blur-3xl"
                    style={{ background: "radial-gradient(circle, #ff4fd8, transparent 60%)" }}
                    aria-hidden="true"
                />
                <div className="relative mx-auto max-w-5xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70 mb-6">
                        <span className="h-2.5 w-2.5 rounded-full bg-pink-500" aria-hidden="true" />
                        Instagram DP Hub
                    </span>
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
                        All Instagram DP Categories in One Place
                    </h1>
                    <p className="mt-6 max-w-3xl text-base sm:text-lg leading-8 text-white/70">
                        Browse every DP collection for Instagram — from aesthetic and cute girl DPs to couple,
                        hijab, love, and sad profile pictures. Each category page is curated for fast download and
                        better profile style.
                    </p>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                        <Link
                            href="/dp/aesthetic-dp-for-instagram"
                            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/6 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                        >
                            Browse Aesthetic DPs
                        </Link>
                        <Link
                            href="/dp/sad-dp-for-instagram"
                            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/6 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                        >
                            Browse Sad DPs
                        </Link>
                    </div>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4 pb-20">
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                    {DP_HUB_CARDS.map((card) => {
                        const count = card.category
                            ? DP_GALLERY.filter((dp) => dp.category.includes(card.category as any)).length
                            : undefined;
                        return (
                            <DPCard
                                key={card.href}
                                href={card.href}
                                title={card.title}
                                description={card.description}
                                emoji={card.emoji}

                            />
                        );
                    })}
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-4 pb-20">
                <div className="rounded-3xl border border-white/10 bg-white/3 p-8 backdrop-blur-xl">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.35em] text-[#8b5cf6] mb-3">DP Hub Overview</p>
                            <h2 className="font-display text-3xl font-bold text-white">All DP categories. One gallery.</h2>
                        </div>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                            <div className="rounded-3xl bg-white/6 p-4 text-center">
                                <p className="text-3xl font-bold text-white">{DP_HUB_CARDS.length}</p>
                                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Categories</p>
                            </div>
                            <div className="rounded-3xl bg-white/6 p-4 text-center">
                                <p className="text-3xl font-bold text-white">{totalDPs}</p>
                                <p className="text-xs uppercase tracking-[0.3em] text-white/60">DP Images</p>
                            </div>
                            <div className="rounded-3xl bg-white/6 p-4 text-center">
                                <p className="text-3xl font-bold text-white">Free</p>
                                <p className="text-xs uppercase tracking-[0.3em] text-white/60">HD Downloads</p>
                            </div>
                            <div className="rounded-3xl bg-white/6 p-4 text-center">
                                <p className="text-3xl font-bold text-white">Weekly</p>
                                <p className="text-xs uppercase tracking-[0.3em] text-white/60">New DPs</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        <div>
                            <h3 className="font-semibold text-white text-xl mb-3">Why use the DP hub?</h3>
                            <p className="text-sm leading-7 text-white/70">
                                The DP hub helps you find the right Instagram DP style fast. Each category is curated for a
                                different mood — from cute and romantic to moody sad and stylish aesthetic portraits.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-white text-xl mb-3">Quick category access</h3>
                            <p className="text-sm leading-7 text-white/70">
                                Tap any card to open a dedicated DP category page. Every page is optimized for SEO,
                                quick downloads, and easy Instagram profile setup.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="related-collections-heading">
                <div className="mb-8">
                    <h2 id="related-collections-heading" className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">Related Instagram Collections</h2>
                    <p className="text-sm text-white/40">Complete your Instagram presence with curated bios, captions, and usernames.</p>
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
                </div>
            </section>
        </main>
    );
}
