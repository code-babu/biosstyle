// app/dp/page.tsx — Instagram DP Hub Page
// Route: /dp/

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { dpHubMeta, dpHubCards, featuredDPGallery, dpHubFaqs, type DPHubCard } from "./data";

export const metadata: Metadata = {
  title: dpHubMeta.title,
  description: dpHubMeta.description,
  alternates: {
    canonical: dpHubMeta.canonical,
  },
  openGraph: {
    title: dpHubMeta.ogTitle,
    description: dpHubMeta.ogDescription,
    url: dpHubMeta.canonical,
    images: [{ url: dpHubMeta.ogImage, width: 1200, height: 630 }],
    type: "website",
    siteName: "BiosStyle",
  },
  twitter: {
    card: "summary_large_image",
    title: dpHubMeta.ogTitle,
    description: dpHubMeta.ogDescription,
  },
};

const gradientMap = {
  pink: "from-[#ff4fd8] to-[#8b5cf6]",
  purple: "from-[#8b5cf6] to-[#06b6d4]",
  cyan: "from-[#06b6d4] to-[#8b5cf6]",
  multi: "from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4]",
};

function DPCard({ card, priority = false }: { card: DPHubCard; priority?: boolean }) {
  const grad = gradientMap[card.gradient] || gradientMap.purple;

  return (
    <Link
      href={card.href}
      className="group relative flex flex-col rounded-3xl overflow-hidden border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.06]"
      style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
      aria-label={`Explore ${card.title} collection`}
    >
      <span className={`block h-[3px] w-full bg-gradient-to-r ${grad}`} aria-hidden="true" />

      {/* Image Preview */}
      <div className="relative w-full h-48 bg-black/40 overflow-hidden">
        <Image
          src={card.sampleImage}
          alt={card.sampleAlt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />

        {card.badge && (
          <span className="absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20">
            {card.badge}
          </span>
        )}

        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl flex items-center justify-center bg-black/60 backdrop-blur-md text-base border border-white/10">
            {card.emoji}
          </span>
          <span className="text-xs font-semibold text-white/90 drop-shadow-md">
            {card.shortTitle}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <h2 className="font-display font-bold text-white text-lg leading-snug group-hover:text-white/90 transition-colors">
          {card.title}
        </h2>

        <p className="text-xs text-white/60 leading-relaxed flex-1">{card.description}</p>

        <div className="pt-2 mt-auto">
          <span
            className={`text-xs font-semibold bg-gradient-to-r ${grad} bg-clip-text text-transparent group-hover:opacity-80 transition-opacity`}
          >
            Browse collection →
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function DPHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: dpHubMeta.title,
    description: dpHubMeta.description,
    url: dpHubMeta.canonical,
    publisher: {
      "@type": "Organization",
      name: "BiosStyle",
      url: "https://www.biosstyle.com",
    },
    mainEntity: {
      "@type": "ItemList",
      name: "Instagram DP Collections",
      numberOfItems: dpHubCards.length,
      itemListElement: dpHubCards.map((card, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: card.title,
        url: `https://www.biosstyle.com${card.href}`,
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dpHubFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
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
        name: "Instagram DP",
        item: "https://www.biosstyle.com/dp",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="min-h-screen bg-background text-foreground">
        {/* ── HERO SECTION ──────────────────────────────────────────────── */}
        <header className="relative overflow-hidden pt-20 pb-16 px-4">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-96 opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #ff4fd8, transparent 60%)" }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/4 text-xs text-white/60 mb-6 backdrop-blur-md">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#ff4fd8] animate-pulse"
                aria-hidden="true"
              />
              1000+ HD Profile Pictures · Updated Weekly · 100% Free
            </span>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight mb-5">
              Best{" "}
              <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                Instagram DP
              </span>{" "}
              Collections (2026)
            </h1>

            <p className="text-base sm:text-lg text-white/60 max-w-3xl mx-auto leading-relaxed mb-8">
              Explore 1000+ trending{" "}
              <strong className="text-white/85 font-semibold">instagram dp</strong> ideas, aesthetic{" "}
              <strong className="text-white/85 font-semibold">dp for instagram</strong> options, and
              stunning <strong className="text-white/85 font-semibold">instagram dp photo</strong>{" "}
              collections in full HD resolution ready for instant download.
            </p>

            <nav aria-label="Quick category links">
              <div className="flex flex-wrap justify-center gap-2 mb-10">
                {dpHubCards.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-white/10 bg-white/4 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/7 transition-all duration-200 backdrop-blur-sm"
                  >
                    {c.emoji} {c.shortTitle}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="inline-flex flex-wrap justify-center gap-6 sm:gap-10 px-6 py-4 rounded-2xl bg-white/3 border border-white/7 backdrop-blur-xl">
              <div className="text-center">
                <p className="font-display font-black text-2xl sm:text-3xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                  1000+
                </p>
                <p className="text-[11px] text-white/40 mt-0.5">HD DPs</p>
              </div>

              <div className="text-center">
                <p className="font-display font-black text-2xl sm:text-3xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                  8+
                </p>
                <p className="text-[11px] text-white/40 mt-0.5">Categories</p>
              </div>

              <div className="text-center">
                <p className="font-display font-black text-2xl sm:text-3xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                  Free
                </p>
                <p className="text-[11px] text-white/40 mt-0.5">1-Click Save</p>
              </div>
            </div>
          </div>
        </header>

        {/* ── ALL DP CATEGORIES GRID ───────────────────────────────────── */}
        <section
          className="max-w-6xl mx-auto px-4 py-8"
          aria-labelledby="all-dp-categories-heading"
        >
          <div className="mb-8">
            <span className="text-xs font-semibold text-[#ff4fd8] uppercase tracking-widest block mb-1">
              Explore By Theme
            </span>
            <h2
              id="all-dp-categories-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white mb-2"
            >
              All Instagram DP Categories
            </h2>
            <p className="text-sm text-white/50">
              Select your preferred aesthetic style, mood, or identity below to browse dedicated
              high-resolution galleries.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dpHubCards.map((card, idx) => (
              <DPCard key={card.href} card={card} priority={idx < 4} />
            ))}
          </div>
        </section>

        {/* ── FEATURED PREVIEW GALLERY ──────────────────────────────────── */}
        <section
          className="max-w-6xl mx-auto px-4 py-12"
          aria-labelledby="featured-dp-gallery-heading"
        >
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-[#06b6d4] uppercase tracking-widest block mb-1">
                Curated Highlights
              </span>
              <h2
                id="featured-dp-gallery-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-white"
              >
                Featured Instagram DP Photo Highlights
              </h2>
            </div>
            <Link
              href="/dp/aesthetic-dp-for-instagram"
              className="text-xs sm:text-sm font-semibold text-[#06b6d4] hover:underline"
            >
              Explore all aesthetic DPs →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredDPGallery.map((dp) => (
              <div
                key={dp.id}
                className="group relative rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.02] aspect-square flex flex-col justify-end p-3 transition-all duration-300 hover:border-white/20 hover:-translate-y-1"
              >
                <Image
                  src={dp.url}
                  alt={dp.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[10px] font-semibold text-white/60 block">
                    {dp.category}
                  </span>
                  <p className="text-xs font-semibold text-white truncate">{dp.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SEO PROSE SECTION (800+ WORDS) ───────────────────────────── */}
        <section
          className="max-w-5xl mx-auto px-4 py-10"
          aria-label="About Instagram DP collections"
        >
          <article className="rounded-3xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-6 sm:p-10 space-y-6">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              The Ultimate Guide to Choosing the Best Instagram DP (Display Picture) in 2026
            </h2>

            <p className="text-sm text-white/60 leading-relaxed">
              Your <strong className="text-white/85">instagram dp</strong> (display picture) is the
              most critical visual anchor of your digital presence on social media. Before a user
              reads your bio, taps your link in bio, or scrolls through your latest grid posts, they
              interact with your profile avatar in story rings, DM inboxes, search suggestions, and
              post comments. Choosing an exceptional{" "}
              <strong className="text-white/85">dp for instagram</strong> ensures your account
              stands out with memorable authority and charisma.
            </p>

            <h3 className="font-display font-semibold text-lg text-white pt-2">
              Why Having a High-Resolution Instagram DP Photo Matters
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Instagram automatically compresses profile images to fit small 110x110 pixel mobile
              thumbnails and 320x320 pixel profile headers. Uploading a blurry, low-contrast, or
              poorly cropped <strong className="text-white/85">instagram dp photo</strong> degrades
              your overall aesthetic and harms account trust. By selecting high-definition,
              professionally graded photos formatted with balanced contrast, your avatar stays crisp
              across both Retina iPhone screens and Android devices.
            </p>

            <h3 className="font-display font-semibold text-lg text-white pt-2">
              Popular DP Categories &amp; Trends for 2026
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Today&apos;s Instagram creators and personal accounts utilize curated aesthetics to
              express specific moods and identities. On BiosStyle, we provide dedicated
              sub-categories for every aesthetic:
            </p>
            <ul className="list-disc list-inside text-sm text-white/60 space-y-2 pl-2">
              <li>
                <strong className="text-white/80">Aesthetic DP for Instagram:</strong> Golden hour
                lighting, grainy film photography, and soft focus portraits that bring artistic
                warmth.
              </li>
              <li>
                <strong className="text-white/80">Instagram DP for Girls:</strong> Glamorous baddie
                portraits, soft girl pastels, and elegant minimalist silhouettes.
              </li>
              <li>
                <strong className="text-white/80">Couple DP for Instagram:</strong> Romantic beach
                silhouettes, matching partner photos, and rooftop sunsets designed for couple
                accounts.
              </li>
              <li>
                <strong className="text-white/80">Instagram Cute DP:</strong> Playful smiles, cozy
                coffee shop vibes, and sweet cheerful portraits.
              </li>
              <li>
                <strong className="text-white/80">Instagram Hijab DP:</strong> Modest fashion,
                graceful floral compositions, and modern portrait elegance.
              </li>
              <li>
                <strong className="text-white/80">Sad DP for Instagram:</strong> Rainy window
                reflections, moody shadow portraits, and contemplative solitude themes.
              </li>
            </ul>

            <h3 className="font-display font-semibold text-lg text-white pt-2">
              How to Perfect Your DP for Instagram: Pro Tips
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              When applying a new <strong className="text-white/85">dp for instagram</strong>, keep
              these rules in mind:
            </p>
            <ol className="list-decimal list-inside text-sm text-white/60 space-y-2 pl-2">
              <li>
                <strong className="text-white/80">Center the Focus:</strong> Remember that Instagram
                crops photos into a perfect circle. Keep your face or key visual element directly in
                the middle 60% of the frame to prevent awkward cropping.
              </li>
              <li>
                <strong className="text-white/80">Prioritize High Contrast:</strong> Since avatars
                appear small in comment feeds, ensure strong separation between your subject and the
                backdrop.
              </li>
              <li>
                <strong className="text-white/80">Maintain Grid Harmony:</strong> Align your{" "}
                <strong className="text-white/85">instagram dp photo</strong> with your bio theme
                and highlight cover color palette for a cohesive, professional profile.
              </li>
            </ol>

            <p className="text-sm text-white/60 leading-relaxed pt-2">
              Explore our full directory of <strong className="text-white/85">instagram dp</strong>{" "}
              categories above to find the exact style that mirrors your personality, and download
              it in 1080p HD for free.
            </p>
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
              Complete your Instagram aesthetic with matching bios, captions, and usernames.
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
              href="/usernames"
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/7 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ boxShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
            >
              <span
                className="block h-[3px] w-full bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] mb-4"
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
            {dpHubFaqs.map((faq, i) => (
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
                Upgrade your{" "}
                <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                  Instagram DP
                </span>{" "}
                today.
              </h2>
              <p className="text-sm text-white/45 mb-8 max-w-lg mx-auto">
                Select your favorite DP collection, download in high definition, and update your
                profile picture in seconds.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/dp/aesthetic-dp-for-instagram"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white"
                  style={{
                    background: "linear-gradient(135deg, #ff4fd8, #8b5cf6, #06b6d4)",
                    boxShadow: "0 0 32px rgba(139,92,246,0.4)",
                  }}
                >
                  🎨 Aesthetic DPs
                </Link>
                <Link
                  href="/dp/instagram-dp-for-girls"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white/80 border border-white/15 hover:border-white/30 hover:text-white transition-all duration-200"
                >
                  👸 Girls DPs
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
