'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
    Sparkles,
    Copy,
    Check,
    ChevronDown,
    ChevronUp,
    Heart,
    ArrowRight,
    Search,
    Wand2,
} from 'lucide-react';

import {
    PAGE_META,
    SCHEMA_LD,
    BIO_CATEGORIES,
    BIO_FOR_GIRLS,
    BIO_TIPS,
    BIO_GIRLS_FAQS,
    RELATED_CATEGORIES,
    type BioCategory,
    type BioEntry,
} from '@/data/bio-for-girls';

// ─── Copy Hook ────────────────────────────────────────────────────────────────
function useCopy(timeout = 2000) {
    const [copiedId, setCopiedId] = useState<number | null>(null);

    const copy = (id: number, text: string) => {
        navigator.clipboard.writeText(text.replace(/\n/g, '\n'));
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), timeout);
    };

    return { copiedId, copy };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function BioCard({ bio, isCopied, onCopy }: { bio: BioEntry; isCopied: boolean; onCopy: () => void }) {
    return (
        <article
            className="group relative glass rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300 hover:border-white/20 neon-border"
            aria-label={`Bio: ${bio.tags.join(', ')}`}
        >
            {/* Category badge */}
            <span className="inline-flex self-start items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 text-white/60 capitalize tracking-wide">
                {BIO_CATEGORIES.find((c) => c.id === bio.category)?.emoji}{' '}
                {bio.category.replace('-', ' ')}
            </span>

            {/* Bio text */}
            <p className="font-sans text-[15px] leading-7 text-white/90 whitespace-pre-line flex-1">
                {bio.text}
            </p>

            {/* Copy button */}
            <button
                onClick={onCopy}
                aria-label={isCopied ? 'Copied!' : 'Copy bio'}
                className={`
          flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium
          transition-all duration-200 cursor-pointer
          ${isCopied
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/8 hover:border-white/20'
                    }
        `}
            >
                {isCopied ? (
                    <>
                        <Check size={14} strokeWidth={2.5} />
                        Copied!
                    </>
                ) : (
                    <>
                        <Copy size={14} strokeWidth={2} />
                        Copy Bio
                    </>
                )}
            </button>
        </article>
    );
}

function FAQItem({ faq, index }: { faq: { q: string; a: string }; index: number }) {
    const [open, setOpen] = useState(index === 0);
    return (
        <div className="glass rounded-2xl overflow-hidden">
            <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
            >
                <span className="font-display font-medium text-[15px] text-white/90">{faq.q}</span>
                {open ? (
                    <ChevronUp size={18} className="text-white/40 shrink-0" />
                ) : (
                    <ChevronDown size={18} className="text-white/40 shrink-0" />
                )}
            </button>
            {open && (
                <div className="px-6 pb-5 text-sm leading-7 text-white/60 border-t border-white/5 pt-4">
                    {faq.a}
                </div>
            )}
        </div>
    );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function InstagramBioForGirls() {
    const [activeCategory, setActiveCategory] = useState<BioCategory>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const { copiedId, copy } = useCopy();
    const [visibleCount, setVisibleCount] = useState(12);
    const tabsRef = useRef<HTMLDivElement>(null);

    // Filter bios
    const filtered = useMemo<BioEntry[]>(() => {
        let list = BIO_FOR_GIRLS;
        if (activeCategory !== 'all') list = list.filter((b) => b.category === activeCategory);
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            list = list.filter((b) => b.text.toLowerCase().includes(q) || b.tags.some((t) => t.includes(q)));
        }
        return list;
    }, [activeCategory, searchQuery]);

    const visible = filtered.slice(0, visibleCount);
    const hasMore = visibleCount < filtered.length;

    // Reset pagination on filter change
    useEffect(() => {
        setVisibleCount(12);
    }, [activeCategory, searchQuery]);

    return (
        <>
            <Head>
                <title>{PAGE_META.title}</title>
                <meta name="description" content={PAGE_META.description} />
                <meta name="keywords" content={PAGE_META.keywords} />
                <link rel="canonical" href={PAGE_META.canonical} />
                <meta name="robots" content="index, follow" />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:title" content={PAGE_META.title} />
                <meta property="og:description" content={PAGE_META.description} />
                <meta property="og:url" content={PAGE_META.canonical} />
                <meta property="og:site_name" content="BiosStyle" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={PAGE_META.title} />
                <meta name="twitter:description" content={PAGE_META.description} />

                {/* Structured Data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_LD) }}
                />
            </Head>

            <div className="min-h-screen bg-[#0a0a0a] text-white">

                {/* ── Hero Section ── */}
                <header className="relative overflow-hidden grain pt-16 pb-12 md:pt-24 md:pb-16">
                    {/* Ambient blobs */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                            background:
                                'radial-gradient(circle at 15% 30%, rgba(255,79,216,0.12) 0%, transparent 45%), radial-gradient(circle at 85% 20%, rgba(139,92,246,0.10) 0%, transparent 45%), radial-gradient(circle at 50% 80%, rgba(6,182,212,0.08) 0%, transparent 50%)',
                        }}
                    />

                    <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
                        {/* Breadcrumb */}
                        <nav aria-label="Breadcrumb" className="mb-6">
                            <ol className="flex items-center gap-2 text-sm text-white/40 flex-wrap">
                                <li><Link href="/" className="hover:text-white/70 transition-colors">Home</Link></li>
                                <li aria-hidden="true" className="text-white/20">/</li>
                                <li><Link href="/category/bios" className="hover:text-white/70 transition-colors">Bios</Link></li>
                                <li aria-hidden="true" className="text-white/20">/</li>
                                <li className="text-white/70" aria-current="page">Instagram Bio For Girls</li>
                            </ol>
                        </nav>

                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-white/60 mb-5">
                            <Sparkles size={12} className="text-neon-pink" />
                            450+ Ready-to-Copy Bios — Updated May 2025
                        </div>

                        {/* H1 */}
                        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-5">
                            Instagram Bio{' '}
                            <span className="text-gradient-neon">For Girls</span>
                        </h1>

                        <p className="text-base sm:text-lg text-white/60 max-w-2xl leading-relaxed mb-8">
                            Find the best <strong className="text-white/80 font-medium">Instagram bio for girls</strong> — stylish, attitude, aesthetic, cute, VIP &amp; Hindi bios. All copy-paste ready, no login needed. Whether you want a <em>cool Instagram bio for girls</em>, a <em>2 line bio for Instagram</em>, or a <em>simple Instagram bio for girls</em>, we've got 450+ options.
                        </p>

                        {/* Search */}
                        <div className="relative max-w-md">
                            <Search
                                size={16}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"
                                aria-hidden="true"
                            />
                            <input
                                type="search"
                                placeholder="Search bios — e.g. attitude, cute…"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all"
                                aria-label="Search Instagram bios for girls"
                            />
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">

                    {/* ── Category Tabs ── */}
                    <section aria-label="Filter bios by category">
                        <div
                            ref={tabsRef}
                            className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide mb-8"
                            role="tablist"
                            aria-label="Bio categories"
                        >
                            {BIO_CATEGORIES.map((cat) => (
                                <button
                                    key={cat.id}
                                    role="tab"
                                    aria-selected={activeCategory === cat.id}
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={`
                    flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
                    ${activeCategory === cat.id
                                            ? 'bg-neon-gradient text-white shadow-lg shadow-neon-purple/20'
                                            : 'glass text-white/60 hover:text-white hover:border-white/20'
                                        }
                  `}
                                >
                                    <span>{cat.emoji}</span>
                                    {cat.label}
                                </button>
                            ))}
                        </div>

                        {/* Results count */}
                        <p className="text-sm text-white/40 mb-6">
                            Showing <span className="text-white/70 font-medium">{filtered.length}</span> Instagram bios for girls
                            {activeCategory !== 'all' && (
                                <> in <span className="text-neon-pink font-medium capitalize">{activeCategory.replace('-', ' ')}</span></>
                            )}
                        </p>

                        {/* Bio Grid */}
                        {filtered.length === 0 ? (
                            <div className="text-center py-20 text-white/40">
                                <p className="text-lg mb-2">No bios found for "{searchQuery}"</p>
                                <button
                                    onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                                    className="text-neon-pink text-sm hover:underline cursor-pointer"
                                >
                                    Clear filters
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {visible.map((bio) => (
                                    <BioCard
                                        key={bio.id}
                                        bio={bio}
                                        isCopied={copiedId === bio.id}
                                        onCopy={() => copy(bio.id, bio.text)}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Load More */}
                        {hasMore && (
                            <div className="flex justify-center mt-10">
                                <button
                                    onClick={() => setVisibleCount((v) => v + 12)}
                                    className="inline-flex items-center gap-2 px-8 py-3.5 glass neon-border rounded-full text-sm font-medium text-white/80 hover:text-white transition-all duration-200 cursor-pointer hover:bg-white/5"
                                >
                                    Load More Bios
                                    <ChevronDown size={16} />
                                </button>
                            </div>
                        )}
                    </section>

                    {/* ── How to Write Section ── */}
                    <section className="mt-20" aria-labelledby="how-to-write-heading">
                        <h2 id="how-to-write-heading" className="font-display text-2xl sm:text-3xl font-bold mb-3">
                            How to Write a Stylish Instagram Bio for Girls
                        </h2>
                        <p className="text-white/55 text-sm sm:text-base max-w-2xl mb-8 leading-relaxed">
                            A great Instagram bio for girls communicates personality in under 150 characters. Here's how to craft one that stands out — whether you want attitude, aesthetic, or a simple bio for Instagram for girls.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {BIO_TIPS.map((tip) => (
                                <div key={tip.title} className="glass rounded-2xl p-5 flex gap-4">
                                    <span className="text-2xl shrink-0 mt-0.5" aria-hidden="true">{tip.emoji}</span>
                                    <div>
                                        <h3 className="font-display font-semibold text-[15px] text-white mb-1">{tip.title}</h3>
                                        <p className="text-sm text-white/55 leading-relaxed">{tip.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ── Bio Generator CTA ── */}
                    <section
                        className="mt-16 relative overflow-hidden rounded-3xl p-8 md:p-12"
                        style={{
                            background:
                                'linear-gradient(135deg, rgba(255,79,216,0.12) 0%, rgba(139,92,246,0.15) 50%, rgba(6,182,212,0.10) 100%)',
                            border: '1px solid rgba(255,255,255,0.08)',
                        }}
                        aria-labelledby="generator-cta-heading"
                    >
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full"
                            style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)' }}
                        />
                        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                            <div className="flex-1">
                                <div className="inline-flex items-center gap-2 text-xs font-medium text-neon-pink mb-3 uppercase tracking-widest">
                                    <Wand2 size={12} />
                                    AI Bio Generator
                                </div>
                                <h2 id="generator-cta-heading" className="font-display text-2xl sm:text-3xl font-bold mb-2">
                                    Build Your Perfect Bio in 10 Seconds
                                </h2>
                                <p className="text-white/55 text-sm leading-relaxed">
                                    Our Instagram bio generator for girls creates personalised, stylish bios based on your mood, niche, and emoji preferences. No login required.
                                </p>
                            </div>
                            <Link
                                href="/category/bio-generator"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-white shrink-0 transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                                style={{ background: 'linear-gradient(135deg, #ff4fd8, #8b5cf6)' }}
                            >
                                Try Bio Generator
                                <ArrowRight size={15} />
                            </Link>
                        </div>
                    </section>

                    {/* ── SEO Article Content ── */}
                    <section
                        className="mt-20 max-w-3xl"
                        aria-labelledby="article-heading"
                    >
                        <h2 id="article-heading" className="font-display text-2xl sm:text-3xl font-bold mb-6">
                            Best Instagram Bio for Girls — Complete Guide 2025
                        </h2>

                        <div className="space-y-5 text-[15px] text-white/60 leading-relaxed">
                            <p>
                                Your <strong className="text-white/80">Instagram bio for girls</strong> is the first thing anyone sees when they visit your profile. In 150 characters you need to communicate your personality, mood, and vibe — all before a visitor decides whether to hit follow. That's why choosing the right bio matters.
                            </p>

                            <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">
                                Attitude Bio for Instagram for Girl
                            </h3>
                            <p>
                                An <strong className="text-white/80">attitude bio for Instagram for girls</strong> projects confidence without arrogance. The best attitude bios mix a touch of sass with genuine self-belief. Lines like "Queen who doesn't need a king" or "Diamonds don't apologise for shining" have become iconic because they're assertive yet poetic. Attitude bios work especially well paired with a classy DP or a strong aesthetic feed.
                            </p>

                            <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">
                                Aesthetic Instagram Bio for Girls
                            </h3>
                            <p>
                                Aesthetic bios are the most-searched category for girls on Instagram in 2025. A great <strong className="text-white/80">aesthetic bio for Instagram for girls</strong> evokes a mood — soft, dreamy, poetic — rather than listing facts. Think "Moonchild with a golden mind 🌙 · Plant mom · poetry lover · tea drinker ✨ · Growing slowly and glowing daily." The best aesthetic bios read like a short poem.
                            </p>

                            <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">
                                Simple Instagram Bio for Girls
                            </h3>
                            <p>
                                Not every girl wants dramatic fonts or neon energy. A <strong className="text-white/80">simple Instagram bio for girls</strong> is honest, warm, and relatable — and it often performs best in engagement. "Just a girl building her dreams ☕ Coffee lover · occasional overthinker 🤍 Work in progress — and that's beautiful" resonates because it's real. Simple bios are perfect for personal accounts where authenticity is the brand.
                            </p>

                            <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">
                                VIP Bio for Instagram Girls
                            </h3>
                            <p>
                                The <strong className="text-white/80">Instagram VIP bio for girls</strong> category has exploded in 2025 as more creators and influencers want their profile to communicate premium positioning. VIP bios use words like "exclusive," "self-made," "rare breed," and "level up" to signal aspiration. They work best alongside a high-quality DP and consistent theme colours.
                            </p>

                            <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">
                                Instagram Bio for Girls in Hindi
                            </h3>
                            <p>
                                With over 200 million Instagram users in India, Hindi bios are among the fastest-growing categories. A well-crafted <strong className="text-white/80">Instagram bio in Hindi for girls</strong> mixes Hinglish energy with poetic shayari or bold self-expression. "दिल से दिल्ली · चाय + किताबें · ज़िन्दगी मेरी मर्ज़ी" connects deeply with the desi audience and positions the profile as both stylish and rooted.
                            </p>

                            <h3 className="font-display text-xl font-semibold text-white mt-8 mb-3">
                                Stylish Fonts in Instagram Bio for Girls
                            </h3>
                            <p>
                                Stylish fonts instantly make a bio visually distinctive. Instagram supports Unicode characters so you can use cursive (𝓈𝑜𝒻𝓉 𝑔𝒾𝓇𝓁 𝑒𝓇𝒶), bold (𝗦𝗘𝗟𝗙-𝗠𝗔𝗗𝗘), small-caps (ɢʟᴏᴡɪɴɢ ɪɴ ꜱɪʟᴇɴᴄᴇ) and more. Our <strong className="text-white/80">stylish font generator for Instagram bios</strong> converts your text into 100+ styles — just type, copy, and paste.
                            </p>
                        </div>
                    </section>

                    {/* ── FAQ Section ── */}
                    <section className="mt-20 max-w-3xl" aria-labelledby="faq-heading">
                        <h2 id="faq-heading" className="font-display text-2xl sm:text-3xl font-bold mb-8">
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-3">
                            {BIO_GIRLS_FAQS.map((faq, i) => (
                                <FAQItem key={faq.q} faq={faq} index={i} />
                            ))}
                        </div>
                    </section>

                    {/* ── Related Categories ── */}
                    <section className="mt-20" aria-labelledby="related-heading">
                        <h2 id="related-heading" className="font-display text-xl font-bold mb-5 text-white/80">
                            Explore Related Categories
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {RELATED_CATEGORIES.map((cat) => (
                                <Link
                                    key={cat.href}
                                    href={cat.href}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200 neon-border"
                                >
                                    <span>{cat.emoji}</span>
                                    {cat.label}
                                    <ArrowRight size={13} className="text-white/30" />
                                </Link>
                            ))}
                        </div>
                    </section>

                </main>
            </div>
        </>
    );
}