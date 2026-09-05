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
} from "./data";

export const metadata: Metadata = {
  title: "Instagram Bios Copy Paste (2026) – 1000+ Stylish Bios",
  description:
    "Free Instagram bio copy and paste collection. Explore 1000+ stylish bios, aesthetic bio templates, and trending copypasta for boys, girls & attitude.",
  keywords: [
    "instagram bio copy and paste",
    "instagram bio copy paste",
    "instagram caption copy",
    "instagram bio generator",
    "instagram copypasta",
    "instagram bio for girls",
    "instagram bio for boys",
    "attitude bio for instagram",
    "stylish bio for instagram",
  ],
  alternates: {
    canonical: "https://www.biosstyle.com/bios",
  },
  openGraph: {
    title: "Instagram Bios Copy Paste (2026) – 1000+ Stylish Bios",
    description:
      "Explore 1000+ ready-to-use Instagram bio copy paste templates, Instagram copypasta, stylish caption copy, and bio generator ideas. 100% free.",
    url: "https://www.biosstyle.com/bios",
    type: "website",
    siteName: "BiosStyle",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram Bios Copy Paste (2026) – 1000+ Stylish Bios",
    description:
      "1000+ copy-paste Instagram bios, copypasta formatting, and generator templates for boys and girls.",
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
      href={`/bios/${page.slug}`}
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
  // Tier 1: 100k+ (girls, boys, stylish)
  const topPages = bioPages.filter((p) => p.volume >= 100000);
  // Tier 2: 22k–100k (attitude boys, shayari, nepali, quotes hindi, attitude girls)
  const midPages = bioPages.filter((p) => p.volume >= 22200 && p.volume < 100000);
  // Tier 3: rest (sad hindi, swag girl)
  const restPages = bioPages.filter((p) => p.volume < 22200);

  return (
    <>
      {/* ── Structured Data ─────────────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                ...bioHubMeta.jsonLd,
                mainEntity: {
                  "@type": "ItemList",
                  name: "Instagram Bio Collections",
                  numberOfItems: bioPages.length,
                  itemListElement: bioPages.map((page, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: page.title,
                    url: `https://www.biosstyle.com/bios/${page.slug}`,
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
                    name: "Instagram Bios",
                    item: "https://www.biosstyle.com/bios",
                  },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: hubFaqs.map((f) => ({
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
          <div
            className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full opacity-20 blur-[100px]"
            style={{
              background: "radial-gradient(ellipse, #8b5cf6, #ff4fd8, transparent)",
            }}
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
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#ff4fd8] animate-pulse"
                aria-hidden="true"
              />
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
              Explore our master{" "}
              <strong className="text-white/80 font-semibold">Instagram bio copy and paste</strong>{" "}
              hub with over 1,000 stylish bios for girls, boys, attitude, shayari, and aesthetic
              profiles. Use our pre-built{" "}
              <strong className="text-white/80 font-semibold">Instagram bio generator</strong>{" "}
              templates and viral{" "}
              <strong className="text-white/80 font-semibold">Instagram copypasta</strong> blocks
              for instant 1-click copying.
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
              The highest-searched Instagram bio categories — ready for instant copy and paste.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topPages.map((page) => (
              <BioCard key={page.slug} page={page} priority />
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
              Attitude bios, shayari in Hindi, Nepali bios, stylish fonts, and Hindi quotes — every
              vibe covered.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {midPages.map((page) => (
              <BioCard key={page.slug} page={page} />
            ))}
          </div>
        </section>

        {/* ── HOW TO WRITE BIO ──────────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 py-12" aria-labelledby="how-to-write-heading">
          <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl overflow-hidden">
            <div
              className="h-1 w-full"
              style={{
                background: "linear-gradient(90deg, #ff4fd8, #8b5cf6, #06b6d4)",
              }}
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
                A great Instagram bio tells visitors who you are in under 150 characters.
                Here&apos;s a simple 5-step process used by top creators.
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
          <section
            className="max-w-5xl mx-auto px-4 py-4 pb-12"
            aria-labelledby="more-bios-heading"
          >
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

        {/* ── SEO EDITORIAL CONTENT BLOCK ──────────────────────────────── */}
        <section
          className="max-w-5xl mx-auto px-4 py-10"
          aria-label="About this Instagram bio collection"
        >
          <article className="space-y-6">
            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl p-6 sm:p-10 space-y-6">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Instagram Bio Copy and Paste — The #1 Creator Bio Resource
              </h2>

              <p className="text-sm text-white/55 leading-relaxed">
                Your profile bio is the first piece of text any visitor reads. Whether you want an
                impactful{" "}
                <strong className="text-white/80 font-semibold">Instagram bio for boys</strong>{" "}
                packed with confidence or an aesthetic{" "}
                <strong className="text-white/80 font-semibold">Instagram bio for girls</strong>,
                our free{" "}
                <strong className="text-white font-semibold">Instagram bio copy and paste</strong>{" "}
                hub makes upgrading your profile effortless. With over 1,000 handpicked options, you
                can browse, copy with one tap, and refresh your profile in seconds.
              </p>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-4">
                <h3 className="font-display font-bold text-lg text-white">
                  Using Our Free Instagram Bio Generator Templates
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">
                  Instead of spending hours staring at a blank screen, use our curated{" "}
                  <strong className="text-white font-semibold">Instagram bio generator</strong>{" "}
                  frameworks. Our layout ideas give you pre-formatted templates incorporating fancy
                  fonts, line breaks, bio symbols, and emoji spacers. Simply treat our categories as
                  your personal{" "}
                  <strong className="text-white font-semibold">Instagram bio generator</strong>,
                  choose your preferred aesthetic, and replace the sample text with your personal
                  highlights.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-4">
                <h3 className="font-display font-bold text-lg text-white">
                  Trending Instagram Copypasta &amp; Aesthetic Text Blocks
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">
                  Aesthetic typography and stylized symbol borders are known across social media as
                  viral <strong className="text-white font-semibold">Instagram copypasta</strong>.
                  These formatted blocks of text use special unicode characters that render cleanly
                  in the mobile Instagram app without breaking. We regularly update our{" "}
                  <strong className="text-white font-semibold">Instagram copypasta</strong>{" "}
                  collection so you always have access to fresh VIP borders, sparkles, Japanese
                  kaomoji, and attitude dividers that make your profile stand out from the crowd.
                </p>
                <p className="text-sm text-white/55 leading-relaxed">
                  Every <strong className="text-white font-semibold">Instagram copypasta</strong>{" "}
                  entry on BiosStyle is tested across iPhone iOS and Android to guarantee zero
                  formatting glitches.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-4">
                <h3 className="font-display font-bold text-lg text-white">
                  Instagram Caption Copy &amp; Bio Combinations
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">
                  Need a catchy one-liner for your next photo post or Reel? Many of our short
                  attitude bios and aesthetic lines double as ready-to-use{" "}
                  <strong className="text-white font-semibold">Instagram caption copy</strong>. You
                  can take any punchy line from our collection and use it as instant{" "}
                  <strong className="text-white font-semibold">Instagram caption copy</strong> for
                  selfies, travel photos, and fitness reels.
                </p>
                <p className="text-sm text-white/55 leading-relaxed">
                  Pairing your profile bio with matching{" "}
                  <strong className="text-white font-semibold">Instagram caption copy</strong>{" "}
                  creates a cohesive, memorable visual brand that attracts consistent engagement.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-display font-bold text-base text-white">
                  Why Creators Love Our Instagram Bio Copy Paste Hub:
                </h3>
                <ul className="text-sm text-white/55 leading-relaxed list-inside list-disc space-y-2">
                  <li>
                    <strong className="text-white">1-Tap Copy:</strong> Every{" "}
                    <strong className="text-white">Instagram bio copy paste</strong> entry is ready
                    to copy instantly with zero sign-up or login.
                  </li>
                  <li>
                    <strong className="text-white">Full Customization:</strong> Use our{" "}
                    <strong className="text-white">Instagram bio generator</strong> styles to
                    customize names, dates, and interests.
                  </li>
                  <li>
                    <strong className="text-white">Mobile Optimized:</strong> All bios and{" "}
                    <strong className="text-white">Instagram copypasta</strong> fit comfortably
                    within Instagram&apos;s 150-character limit.
                  </li>
                  <li>
                    <strong className="text-white">Cross-Format Versatility:</strong> Lines double
                    as bio text or <strong className="text-white">Instagram caption copy</strong>{" "}
                    for daily posts.
                  </li>
                </ul>
              </div>

              {/* Internal link block */}
              <div className="pt-4 border-t border-white/[0.06]">
                <span className="text-xs font-semibold text-white/60 block mb-3">
                  Explore Curated Bio Sub-Categories:
                </span>
                <nav aria-label="Related bio collections" className="flex flex-wrap gap-2">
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
            </div>
          </article>
        </section>

        <div className="max-w-5xl mx-auto px-4">
          <div
            className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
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
              Expand your Instagram profile with curated usernames, captions, and profile pictures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/captions"
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            >
              <span
                className="block h-0.75 w-full bg-gradient-to-r from-[#06b6d4] to-[#8b5cf6] mb-4"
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
              href="/usernames"
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            >
              <span
                className="block h-0.75 w-full bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] mb-4"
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
              href="/dp"
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            >
              <span
                className="block h-0.75 w-full bg-gradient-to-r from-[#ff4fd8] to-[#06b6d4] mb-4"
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

        {/* ── FAQ SECTION ───────────────────────────────────────────────── */}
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
                  Instagram bio
                </span>{" "}
                is one tap away.
              </h2>
              <p className="text-sm text-white/45 mb-8 max-w-lg mx-auto">
                Pick a category, copy your favourite bio, and paste it directly into your Instagram
                profile. Zero hassle, zero login.
              </p>
              <Link
                href="/bios/instagram-stylish-bio"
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
