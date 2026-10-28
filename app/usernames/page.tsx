// app/usernames/page.tsx — Username Hub Page
// Route: /usernames/

import type { Metadata } from "next";
import Link from "next/link";
import {
  usernameHubMeta,
  usernamePages,
  curatedGirlsNames,
  curatedBoysNames,
  curatedStyleNames,
  usernameHubFaqs,
  type UsernameSubPage,
} from "./data";
import { UsernameQuickCopyItem } from "./UsernameQuickCopy";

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

function Card({ page, priority }: { page: UsernameSubPage; priority?: boolean }) {
  const grad = gradientMap[page.gradient] || gradientMap.purple;
  const glow = glowMap[page.gradient] || glowMap.purple;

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

      <span className={`block h-[3px] w-full bg-gradient-to-r ${grad}`} aria-hidden="true" />

      <div className="flex flex-col flex-1 p-5 gap-4">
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

        <ul className="flex flex-col gap-1.5" aria-label={`Sample ${page.shortTitle} usernames`}>
          {page.preview.map((u, i) => (
            <li
              key={i}
              className="text-xs text-white/55 leading-relaxed border border-white/5 rounded-lg px-3 py-2 bg-white/2 font-mono"
            >
              {u}
            </li>
          ))}
        </ul>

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

export default function UsernameHubPage() {
  const topPages = usernamePages.filter((p) => p.volume >= 100000);
  const midPages = usernamePages.filter((p) => p.volume >= 22200 && p.volume < 100000);
  const restPages = usernamePages.filter((p) => p.volume < 22200);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                ...usernameHubMeta.jsonLd,
                mainEntity: {
                  "@type": "ItemList",
                  name: "Instagram Username Collections",
                  numberOfItems: usernamePages.length,
                  itemListElement: usernamePages.map((page, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: page.title,
                    url: `https://www.biosstyle.com/usernames/${page.slug}`,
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
                    name: "Instagram Usernames",
                    item: "https://www.biosstyle.com/usernames",
                  },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: usernameHubFaqs.map((f) => ({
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
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/4 text-xs text-white/60 mb-6 backdrop-blur-md">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-pulse"
                aria-hidden="true"
              />
              Updated Weekly · 5,000+ Handle Ideas · 100% Free
            </span>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight mb-5">
              The Best{" "}
              <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                Instagram Names
              </span>{" "}
              & Usernames (2026)
            </h1>

            <p className="text-base sm:text-lg text-white/55 max-w-2xl mx-auto leading-relaxed mb-8">
              Explore 5,000+ viral{" "}
              <strong className="text-white/80 font-semibold">instagram names for girls</strong>,{" "}
              <strong className="text-white/80 font-semibold">instagram names for boys</strong>, and
              trendy <strong className="text-white/80 font-semibold">instagram style name</strong>{" "}
              handles ready to copy and paste in 1 click.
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
                <p className="font-display font-black text-2xl sm:text-3xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                  3,000+
                </p>
                <p className="text-[11px] text-white/40 mt-0.5">Handle Ideas</p>
              </div>

              <div className="text-center">
                <p className="font-display font-black text-2xl sm:text-3xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                  8
                </p>
                <p className="text-[11px] text-white/40 mt-0.5">Categories</p>
              </div>

              <div className="text-center">
                <p className="font-display font-black text-2xl sm:text-3xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                  Free
                </p>
                <p className="text-[11px] text-white/40 mt-0.5">1-Tap Copy</p>
              </div>
            </div>
          </div>
        </header>

        {/* ── SECTION 1: INSTAGRAM NAMES FOR GIRLS ──────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 py-8" aria-labelledby="names-for-girls-heading">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-[#ff4fd8] uppercase tracking-widest block mb-1">
                Trending Female Handles
              </span>
              <h2
                id="names-for-girls-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white"
              >
                Instagram Names for Girls
              </h2>
            </div>
            <Link
              href="/usernames/instagram-username-for-girls"
              className="text-xs sm:text-sm font-semibold text-[#ff4fd8] hover:underline"
            >
              View all 360+ girls names →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {curatedGirlsNames.map((item) => (
              <UsernameQuickCopyItem key={item.id} handle={item.handle} badge={item.style} />
            ))}
          </div>
        </section>

        {/* ── SECTION 2: INSTAGRAM NAMES FOR BOYS ───────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 py-8" aria-labelledby="names-for-boys-heading">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-[#06b6d4] uppercase tracking-widest block mb-1">
                Trending Male Handles
              </span>
              <h2
                id="names-for-boys-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white"
              >
                Instagram Names for Boys
              </h2>
            </div>
            <Link
              href="/usernames/instagram-usernames-for-boys"
              className="text-xs sm:text-sm font-semibold text-[#06b6d4] hover:underline"
            >
              View all 360+ boys names →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {curatedBoysNames.map((item) => (
              <UsernameQuickCopyItem key={item.id} handle={item.handle} badge={item.style} />
            ))}
          </div>
        </section>

        {/* ── SECTION 3: INSTAGRAM STYLE NAME ───────────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 py-8 pb-12" aria-labelledby="style-name-heading">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-[#8b5cf6] uppercase tracking-widest block mb-1">
                Fancy &amp; Aesthetic Fonts
              </span>
              <h2
                id="style-name-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white"
              >
                Instagram Style Name
              </h2>
            </div>
            <Link
              href="/usernames/stylish-instagram-usernames"
              className="text-xs sm:text-sm font-semibold text-[#8b5cf6] hover:underline"
            >
              View all stylish name instagram collections →
            </Link>
          </div>

          <p className="text-sm text-white/50 mb-6 max-w-2xl">
            Choose a trendy <strong className="text-white/80">style name instagram</strong> preset
            below, copy it with 1 tap, and paste it directly into your Instagram Name or Bio field.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {curatedStyleNames.map((item) => (
              <UsernameQuickCopyItem key={item.id} handle={item.handle} badge={item.fontStyle} />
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

        {/* ── POPULAR COLLECTIONS ───────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="top-usernames-heading">
          <div className="mb-8">
            <h2
              id="top-usernames-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
            >
              Most Popular Username Collections
            </h2>
            <p className="text-sm text-white/40">
              High-traffic username collections for boys, girls, and stylish profiles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {topPages.map((p) => (
              <Card key={p.slug} page={p} priority />
            ))}
          </div>
        </section>

        {/* ── TRENDING STYLES ───────────────────────────────────────────── */}
        <section
          className="max-w-5xl mx-auto px-4 py-8"
          aria-labelledby="trending-usernames-heading"
        >
          <div className="mb-8">
            <span className="text-xs font-semibold text-[#8b5cf6] uppercase tracking-widest mb-2 block">
              Trending right now
            </span>
            <h2
              id="trending-usernames-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
            >
              Trending Username Styles &amp; Themes
            </h2>
            <p className="text-sm text-white/40">
              Aesthetic, attitude, stylish, and unique collections curated for instant copy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {midPages.map((p) => (
              <Card key={p.slug} page={p} />
            ))}
          </div>
        </section>

        {restPages.length > 0 && (
          <section
            className="max-w-5xl mx-auto px-4 py-4 pb-12"
            aria-labelledby="more-usernames-heading"
          >
            <div className="mb-8">
              <h2
                id="more-usernames-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
              >
                More Username Collections
              </h2>
              <p className="text-sm text-white/40">
                Niche and emotional username ideas for specific vibes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {restPages.map((p) => (
                <Card key={p.slug} page={p} />
              ))}
            </div>
          </section>
        )}

        {/* ── SEO PROSE BLOCK (500+ WORDS) ─────────────────────────────── */}
        <section
          className="max-w-5xl mx-auto px-4 py-10"
          aria-label="About this username collection"
        >
          <article>
            <div className="rounded-3xl border border-white/7 bg-white/2 backdrop-blur-xl p-6 sm:p-10 space-y-6">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                How Choosing the Right Instagram Names for Girls and Boys Defines Your Brand
              </h2>

              <p className="text-sm text-white/55 leading-relaxed">
                Your Instagram handle is the primary identifier of your digital persona across
                social media feeds, search algorithms, and story tags. Choosing the best{" "}
                <strong className="text-white/80">instagram names for girls</strong> or high-impact{" "}
                <strong className="text-white/80">instagram names for boys</strong> makes your
                profile memorable, recognizable, and easy to find when friends or potential
                collaborators search for you.
              </p>

              <p className="text-sm text-white/55 leading-relaxed">
                When curating <strong className="text-white/80">instagram names for girls</strong>,
                creators often blend soft poetic nouns with minimalist punctuation (such as dots or
                underscores) to produce dreamy aesthetic handles. In contrast, top{" "}
                <strong className="text-white/80">instagram names for boys</strong> emphasize
                strong, bold themes like sigma attitude, dark aesthetic, gamer tags, or urban
                swagger.
              </p>

              <p className="text-sm text-white/55 leading-relaxed">
                Beyond regular alphanumeric handles, adopting an eye-catching{" "}
                <strong className="text-white/80">instagram style name</strong> using unicode
                typography and fancy fonts gives your profile a VIP appearance. A creative{" "}
                <strong className="text-white/80">style name instagram</strong> look makes your
                profile header stand out in direct messages and comment sections.
              </p>

              <p className="text-sm text-white/55 leading-relaxed">
                Whether you want a stylish username for girls, an attitude username for boys, or a
                unique brand handle, BiosStyle provides 3,000+ curated handles sorted by personality
                and vibe. Explore each dedicated sub-category below to copy your favorite username
                directly into your Instagram settings.
              </p>

              <nav aria-label="Related username collections" className="pt-2 flex flex-wrap gap-2">
                {usernamePages.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/usernames/${p.slug}`}
                    className="text-xs px-3 py-1.5 rounded-full border border-white/8 bg-white/3 text-white/50 hover:text-white/80 hover:border-white/20 transition-colors"
                  >
                    {p.shortTitle}
                  </Link>
                ))}
              </nav>
            </div>
          </article>
        </section>

        {/* ── RELATED HUBS ──────────────────────────────────────────────── */}
        <section
          className="max-w-5xl mx-auto px-4 py-8"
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
              Complete your Instagram presence with curated bios, captions, and profile pictures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/bios/"
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            >
              <span
                className="block h-[3px] w-full bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] mb-4"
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
              href="/captions"
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            >
              <span
                className="block h-[3px] w-full bg-gradient-to-r from-[#06b6d4] to-[#8b5cf6] mb-4"
                aria-hidden="true"
              />
              <span className="text-2xl mb-2">✍️</span>
              <h3 className="font-display font-bold text-white text-lg mb-2">
                Instagram Captions Hub
              </h3>
              <p className="text-sm text-white/55 leading-relaxed flex-1">
                Find aesthetic, attitude, self-love, and couple captions with hashtags.
              </p>
              <span className="text-xs font-semibold text-[#06b6d4] mt-4 group-hover:opacity-80 transition-opacity">
                Browse Captions →
              </span>
            </Link>

            <Link
              href="/dp/"
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            >
              <span
                className="block h-[3px] w-full bg-gradient-to-r from-[#ff4fd8] to-[#06b6d4] mb-4"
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

        {/* ── USERNAME SELECTION STRATEGY GUIDE ─────────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 py-8" aria-labelledby="username-guide-heading">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-8 sm:p-10 backdrop-blur-md">
            <div className="mb-6">
              <span className="text-xs font-semibold text-[#8b5cf6] uppercase tracking-widest mb-1 block">
                Creator Handbook
              </span>
              <h2
                id="username-guide-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
              >
                How to Pick a Memorable Instagram Username
              </h2>
              <p className="text-sm text-white/50 max-w-2xl leading-relaxed">
                Your handle is your digital address. Follow these four proven rules to pick a
                username that stands out and stays easy to type.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.02]">
                <span className="font-display font-black text-2xl text-[#ff4fd8] block mb-2">
                  01
                </span>
                <h3 className="font-display font-semibold text-white text-sm mb-1">
                  Avoid Number Stacking
                </h3>
                <p className="text-xs text-white/45 leading-relaxed">
                  Avoid trailing random digits like &apos;alex83921&apos;. If your name is taken,
                  add subtle prefixes like &apos;iam&apos;, &apos;hey&apos;, or &apos;the&apos;.
                </p>
              </div>
              <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.02]">
                <span className="font-display font-black text-2xl text-[#8b5cf6] block mb-2">
                  02
                </span>
                <h3 className="font-display font-semibold text-white text-sm mb-1">
                  Clean Underscore Use
                </h3>
                <p className="text-xs text-white/45 leading-relaxed">
                  Never use more than one underscore or period. Multiple symbols make word-of-mouth
                  sharing nearly impossible.
                </p>
              </div>
              <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.02]">
                <span className="font-display font-black text-2xl text-[#06b6d4] block mb-2">
                  03
                </span>
                <h3 className="font-display font-semibold text-white text-sm mb-1">
                  Match Your Visual Vibe
                </h3>
                <p className="text-xs text-white/45 leading-relaxed">
                  Pair soft aesthetic profiles with airy, lowercase handles; pair dark streetwear
                  feeds with concise attitude words.
                </p>
              </div>
              <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.02]">
                <span className="font-display font-black text-2xl text-emerald-400 block mb-2">
                  04
                </span>
                <h3 className="font-display font-semibold text-white text-sm mb-1">
                  Under 15 Characters
                </h3>
                <p className="text-xs text-white/45 leading-relaxed">
                  Short handles display cleanly in comments and DMs without truncating on small
                  smartphone screens.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ SECTION ───────────────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 py-4 pb-16" aria-labelledby="faq-heading">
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
                className="group rounded-2xl border border-white/7 bg-white/2 backdrop-blur-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none select-none">
                  <span className="text-sm font-semibold text-white/85 pr-4">{faq.question}</span>
                  <span className="shrink-0 w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-open:rotate-45 transition-transform duration-200">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-sm text-white/50 leading-relaxed">{faq.answer}</p>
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
                  Instagram username
                </span>{" "}
                is one tap away.
              </h2>
              <p className="text-sm text-white/45 mb-8 max-w-lg mx-auto">
                Pick a collection, copy your favourite handle, and paste it into your Instagram
                profile. Zero hassle, zero login.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/usernames/instagram-username-for-girls"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white"
                  style={{
                    background: "linear-gradient(135deg, #ff4fd8, #8b5cf6, #06b6d4)",
                    boxShadow: "0 0 32px rgba(139,92,246,0.4)",
                  }}
                >
                  🌸 Names for Girls
                </Link>
                <Link
                  href="/usernames/instagram-usernames-for-boys"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white/80 border border-white/15 hover:border-white/30 hover:text-white transition-all duration-200"
                >
                  🌙 Names for Boys
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
