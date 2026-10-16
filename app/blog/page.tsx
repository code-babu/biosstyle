import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Sparkles, Clock, ArrowRight, CheckCircle2, User } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blogData";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Instagram Creator Guides & Editorial Blog — BiosStyle",
  description:
    "In-depth guides, formatting strategies, aesthetic formulas, and character limit rules to elevate your Instagram profile. Curated and fact-checked by our editorial team.",
  alternates: {
    canonical: "https://www.biosstyle.com/blog",
  },
  openGraph: {
    title: "Instagram Creator Guides & Editorial Blog — BiosStyle",
    description:
      "Expert Instagram guides on bio writing, character limits, aesthetic typography, and profile optimization.",
    url: "https://www.biosstyle.com/blog",
    type: "website",
    siteName: "BiosStyle",
  },
};

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "BiosStyle Creator Blog",
  url: "https://www.biosstyle.com/blog",
  description:
    "Authoritative creator guides on crafting aesthetic Instagram bios, character limits, typography, and profile styling.",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
    logo: "https://www.biosstyle.com/logo/transparent-logo.png",
  },
  blogPost: BLOG_POSTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: `https://www.biosstyle.com/blog/${post.slug}`,
    datePublished: post.publishedDate,
    dateModified: post.updatedDate,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
  })),
};

export default function BlogHubPage() {
  const [featuredPost, ...otherPosts] = BLOG_POSTS;

  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <JsonLdScript data={blogJsonLd} />

      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-br from-pink-500/15 via-purple-600/15 to-cyan-500/10 blur-[130px] rounded-full"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-6">
            <BookOpen className="w-3.5 h-3.5" />
            <span>BiosStyle Editorial Guides</span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white mb-6 leading-tight">
            Master the Science of Your <span className="text-gradient-neon">Instagram Profile</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-6">
            Actionable, research-backed guides on bio copy, Unicode typography, line break
            formatting, and aesthetic coherence — written and verified by our editorial team.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-zinc-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Fact-Checked & Device Tested
            </span>
            <span>•</span>
            <span>Updated Monthly for 2026 Algorithms</span>
            <span>•</span>
            <span>Zero AI-Generated Fluff</span>
          </div>
        </header>

        {/* Featured Post */}
        {featuredPost && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Guide</span>
              </div>
            </div>

            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group block rounded-3xl border border-pink-500/30 bg-gradient-to-br from-pink-950/20 via-purple-950/20 to-black p-8 sm:p-12 backdrop-blur-xl transition-all duration-300 hover:border-pink-500/50 hover:shadow-[0_15px_40px_rgba(255,79,216,0.15)]"
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-500/15 border border-pink-500/30 text-pink-300">
                  {featuredPost.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-zinc-400 font-medium">
                  <Clock className="w-3.5 h-3.5 text-zinc-500" />
                  {featuredPost.readTime}
                </span>
                <span className="text-xs text-zinc-500">•</span>
                <span className="text-xs text-zinc-400">Updated {featuredPost.updatedDate}</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mb-4 group-hover:text-pink-300 transition-colors leading-tight">
                {featuredPost.title}
              </h2>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6 max-w-3xl">
                {featuredPost.description}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${featuredPost.author.color} flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {featuredPost.author.initials}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{featuredPost.author.name}</div>
                    <div className="text-[11px] text-zinc-400">{featuredPost.author.role}</div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-pink-400 group-hover:text-pink-300">
                  <span>Read Guide</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* All Other Guides */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold text-white">All Editorial Guides</h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Deep dive into typography, character constraints, and aesthetic frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] p-7 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:scale-[1.01] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/5 border border-white/10 text-zinc-300">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-zinc-500 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6 line-clamp-3">
                    {post.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-white/5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-lg bg-gradient-to-br ${post.author.color} flex items-center justify-center text-white text-[11px] font-bold`}
                    >
                      {post.author.initials}
                    </div>
                    <span className="text-xs text-zinc-300 font-medium">{post.author.name}</span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-400 group-hover:text-pink-300">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* E-E-A-T Editorial Commitment Banner */}
        <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-purple-950/30 via-pink-950/20 to-black p-8 sm:p-10 text-center sm:text-left backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-white mb-2">
              Our Editorial Quality Guarantee
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed">
              Every guide on BiosStyle is authored by experienced content creators and tested on
              active iOS and Android devices. We never publish unverified advice or automated fluff.
            </p>
          </div>
          <Link
            href="/about"
            className="shrink-0 px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold transition-colors"
          >
            Learn About Our Process
          </Link>
        </section>
      </div>
    </main>
  );
}
