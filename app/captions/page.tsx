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
  popularCaptionCopy,
  emojiCommentInstagram,
  type CaptionPage,
} from "./data";
import { CaptionQuickCopyItem, EmojiCommentQuickCopyItem } from "./CaptionQuickCopy";

// ── SEO Metadata ──────────────────────────────────────────────────────────────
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
      href={`/captions/${page.slug}`}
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
export default function CaptionHubPage() {
  // Tier 1: 22K+ (main captions for girls page)
  const tier1 = captionPages.filter((p) => p.volume >= 22000);
  // Tier 2: 4K–22K (attitude, traditional, self love x3, hashtag, aesthetic, nature)
  const tier2 = captionPages.filter((p) => p.volume >= 4000 && p.volume < 22000);
  // Tier 3: niche (couple attitude captions)
  const tier3 = captionPages.filter((p) => p.volume < 4000);

  return (
    <>
      {/* Structured Data: CollectionPage, ItemList, Breadcrumbs & FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                ...captionHubMeta.jsonLd,
                mainEntity: {
                  "@type": "ItemList",
                  name: "Instagram Caption Collections",
                  numberOfItems: captionPages.length,
                  itemListElement: captionPages.map((page, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: page.title,
                    url: `https://www.biosstyle.com/captions/${page.slug}`,
                  })),
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://www.biosstyle.com",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Instagram Captions",
                    item: "https://www.biosstyle.com/captions",
                  },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: captionHubFaqs.map((f) => ({
                  "@type": "Question",
                  name: f.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: f.answer,
                  },
                })),
              },
            ],
          }),
        }}
      />

      <main className="min-h-screen bg-background text-foreground">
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
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#ff4fd8] animate-pulse"
                aria-hidden="true"
              />
              Updated Weekly · 5,200+ Copy-Paste Captions · No Login
            </span>

            {/* H1 */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight mb-5">
              Instagram{" "}
              <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                Caption Copy
              </span>{" "}
              (2026) – Cool & Short Lines
            </h1>

            <p className="text-base sm:text-lg text-white/55 max-w-2xl mx-auto leading-relaxed mb-8">
              Discover 5,200+ top-rated{" "}
              <strong className="text-white/80 font-semibold">Instagram caption copy</strong>{" "}
              templates and{" "}
              <strong className="text-white/80 font-semibold">cool Instagram captions</strong> for
              girls and boys — attitude, saree, self love, aesthetic, nature & couple lines. Free to{" "}
              <strong className="text-white/80 font-semibold">1-click copy and paste</strong>{" "}
              directly into your posts.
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

        {/* ── INSTAGRAM CAPTION COPY (1-CLICK QUICK COPY) ───────────────── */}
        <section className="max-w-5xl mx-auto px-4 py-6" aria-labelledby="caption-copy-heading">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-[#06b6d4] uppercase tracking-widest block mb-1">
                Instant 1-Click Copy
              </span>
              <h2
                id="caption-copy-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white"
              >
                Instagram Caption Copy
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-white/45 max-w-md">
              Tap copy on any popular Instagram caption copy line to paste straight into your post
              or Reel.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularCaptionCopy.map((item) => (
              <CaptionQuickCopyItem
                key={item.id}
                text={item.text}
                category={item.category}
                emoji={item.emoji}
              />
            ))}
          </div>
        </section>

        {/* ── EMOJI COMMENT INSTAGRAM SECTION ───────────────────────────── */}
        <section
          className="max-w-5xl mx-auto px-4 py-8 pb-12"
          aria-labelledby="emoji-comment-heading"
        >
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-[#ff4fd8] uppercase tracking-widest block mb-1">
                Trending Combos
              </span>
              <h2
                id="emoji-comment-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white"
              >
                Instagram Emoji Comments
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-white/45 max-w-md">
              High-engagement emoji comment Instagram sets to boost comment visibility on friends
              and creator posts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {emojiCommentInstagram.map((item) => (
              <EmojiCommentQuickCopyItem
                key={item.id}
                text={item.combo}
                label={item.label}
                desc={item.desc}
              />
            ))}
          </div>
        </section>

        {/* ── DIVIDER ───────────────────────────────────────────────────── */}
        <div className="max-w-5xl mx-auto px-4">
          <div
            className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
            aria-hidden="true"
          />
        </div>
        <section className="max-w-5xl mx-auto px-4 py-8" aria-labelledby="popular-captions-heading">
          <div className="mb-8">
            <h2
              id="popular-captions-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
            >
              Most Searched Caption Categories
            </h2>
            <p className="text-sm text-white/40">
              Millions of people search for these caption styles every month — the definitive
              collections.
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
          <div
            className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* ── TIER 2: TRENDING ──────────────────────────────────────────── */}
        <section
          className="max-w-5xl mx-auto px-4 py-12"
          aria-labelledby="trending-captions-heading"
        >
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
              Self love captions, aesthetic captions, nature captions, hashtag captions & more —
              every mood covered.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tier2.map((page) => (
              <CaptionCard key={page.slug} page={page} />
            ))}
          </div>
        </section>

        {/* ── CAPTION TIPS ──────────────────────────────────────────────── */}
        <section
          className="max-w-5xl mx-auto px-4 py-4 pb-12"
          aria-labelledby="caption-tips-heading"
        >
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
                The right caption can double your engagement. Here are five rules the top creators
                follow.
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
          <section
            className="max-w-5xl mx-auto px-4 py-4 pb-12"
            aria-labelledby="more-captions-heading"
          >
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

        {/* ── SEO PROSE BLOCK (500+ WORDS) ─────────────────────────────── */}
        <section
          className="max-w-5xl mx-auto px-4 py-4 pb-12"
          aria-label="About this caption collection"
        >
          <article>
            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl p-6 sm:p-10 space-y-6">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                How Instagram Caption Copy and Emoji Comments Transform Your Social Reach
              </h2>

              <p className="text-sm text-white/55 leading-relaxed">
                In today&apos;s fast-scrolling social feeds, having an eye-catching photo or reel is
                only half the battle. Your{" "}
                <strong className="text-white/80">Instagram caption copy</strong> is what stops
                users in their tracks, sparks conversations, and triggers the algorithm to push your
                content to the Explore page. A well-crafted caption communicates personality,
                creates emotional resonance, and encourages followers to like, share, and save.
              </p>

              <p className="text-sm text-white/55 leading-relaxed">
                Whether you need ready-to-use{" "}
                <strong className="text-white/80">Instagram caption copy</strong> for aesthetic
                golden-hour selfies, high-energy gym flexes, traditional ethnic attire, or
                thoughtful nature quotes, BiosStyle provides 1000+ hand-curated captions. Each line
                is formatted to land the punchline within the first two visible lines on mobile,
                ensuring maximum readability before Instagram&apos;s &quot;more&quot; fold.
              </p>

              <p className="text-sm text-white/55 leading-relaxed">
                Alongside captions, deploying the right{" "}
                <strong className="text-white/80">emoji comment Instagram</strong> combinations is
                one of the most effective organic growth tactics. Leaving hype emoji comments like
                &apos;🔥🔥🔥 Sheesh!&apos; or supportive aesthetic sets like &apos;🌸🕊️🤍 Pure angel
                vibes&apos; on creator posts increases your profile visibility and attracts
                reciprocal engagement from active community members.
              </p>

              <p className="text-sm text-white/55 leading-relaxed">
                Our caption directory spans 10 specialized categories including{" "}
                <strong className="text-white/80">attitude captions for girls</strong>,{" "}
                <strong className="text-white/80">self love captions in Hindi</strong>,{" "}
                <strong className="text-white/80">nature photography quotes</strong>, and viral{" "}
                <strong className="text-white/80">hashtag captions for Instagram</strong>. Every
                item features instant 1-click copying with zero registration required.
              </p>

              {/* Internal link block */}
              <nav aria-label="Related caption collections" className="pt-2 flex flex-wrap gap-2">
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
          <div
            className="h-px bg-linear-to-r from-transparent via-white/10 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* ── RELATED COLLECTIONS ───────────────────────────────────────── */}
        <section
          className="max-w-5xl mx-auto px-4 py-12"
          aria-labelledby="related-collections-heading"
        >
          <div className="mb-8">
            <h2
              id="related-collections-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
            >
              Related Instagram Collections
            </h2>
            <p className="text-sm text-white/40">
              Enhance your Instagram presence with curated bios, usernames, and profile pictures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/bios/"
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            >
              <span
                className={`block h-0.75 w-full bg-linear-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] mb-4`}
                aria-hidden="true"
              />
              <span className="text-2xl mb-2">📝</span>
              <h3 className="font-display font-bold text-white text-lg mb-2">Instagram Bios Hub</h3>
              <p className="text-sm text-white/55 leading-relaxed flex-1">
                Discover unique, attitude, stylish, and sad Instagram bios for girls and boys.
              </p>
              <span className="text-xs font-semibold text-[#8b5cf6] mt-4 group-hover:opacity-80 transition-opacity">
                Browse Bios →
              </span>
            </Link>

            <Link
              href="/usernames"
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            >
              <span
                className={`block h-0.75 w-full bg-linear-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] mb-4`}
                aria-hidden="true"
              />
              <span className="text-2xl mb-2">👤</span>
              <h3 className="font-display font-bold text-white text-lg mb-2">
                Instagram Usernames Hub
              </h3>
              <p className="text-sm text-white/55 leading-relaxed flex-1">
                Discover unique, aesthetic, attitude, and stylish Instagram handles.
              </p>
              <span className="text-xs font-semibold text-[#8b5cf6] mt-4 group-hover:opacity-80 transition-opacity">
                Browse Usernames →
              </span>
            </Link>

            <Link
              href="/dp/"
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            >
              <span
                className={`block h-0.75 w-full bg-linear-to-r from-[#ff4fd8] to-[#06b6d4] mb-4`}
                aria-hidden="true"
              />
              <span className="text-2xl mb-2">📸</span>
              <h3 className="font-display font-bold text-white text-lg mb-2">Instagram DP Hub</h3>
              <p className="text-sm text-white/55 leading-relaxed flex-1">
                Browse aesthetic, cute, couple, and sad profile pictures for Instagram.
              </p>
              <span className="text-xs font-semibold text-[#ff4fd8] mt-4 group-hover:opacity-80 transition-opacity">
                Browse DPs →
              </span>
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
                  <span className="text-sm font-semibold text-white/85 pr-4">{faq.question}</span>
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
                Pick a category, copy your favourite caption, and paste it directly into your
                Instagram post. Zero hassle. Zero login.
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
                  href="/captions/instagram-captions-for-girls-attitude"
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
