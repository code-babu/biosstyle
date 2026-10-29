import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BookOpen,
  Clock,
  Calendar,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Lightbulb,
  AlertTriangle,
  Info,
  ChevronRight,
} from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "@/lib/blogData";
import { JsonLdScript } from "@/components/common/JsonLdScript";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found — BiosStyle",
    };
  }

  const canonicalUrl = `https://www.biosstyle.com/blog/${post.slug}`;

  return {
    title: `${post.title} | BiosStyle`,
    description: post.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonicalUrl,
      type: "article",
      publishedTime: post.publishedDate,
      modifiedTime: post.updatedDate,
      authors: [post.author.name],
      siteName: "BiosStyle",
      images: post.coverImage
        ? [
            {
              url: post.coverImage.url.startsWith("http")
                ? post.coverImage.url
                : `https://www.biosstyle.com${post.coverImage.url}`,
              alt: post.coverImage.alt,
              width: post.coverImage.width || 1200,
              height: post.coverImage.height || 675,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: post.coverImage
        ? [
            post.coverImage.url.startsWith("http")
              ? post.coverImage.url
              : `https://www.biosstyle.com${post.coverImage.url}`,
          ]
        : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => post.relatedSlugs.includes(p.slug));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `https://www.biosstyle.com/blog/${post.slug}#article`,
        isPartOf: {
          "@type": "Blog",
          "@id": "https://www.biosstyle.com/blog#blog",
          name: "BiosStyle Creator Blog",
        },
        headline: post.title,
        description: post.description,
        image: post.coverImage
          ? post.coverImage.url.startsWith("http")
            ? post.coverImage.url
            : `https://www.biosstyle.com${post.coverImage.url}`
          : "https://www.biosstyle.com/og-image/biosstyle-og-image.webp",
        url: `https://www.biosstyle.com/blog/${post.slug}`,
        datePublished: post.publishedDate,
        dateModified: post.updatedDate,
        author: {
          "@type": "Person",
          name: post.author.name,
          jobTitle: post.author.role,
        },
        publisher: {
          "@type": "Organization",
          name: "BiosStyle",
          url: "https://www.biosstyle.com",
          logo: "https://www.biosstyle.com/logo/transparent-logo.png",
        },
        mainEntityOfPage: `https://www.biosstyle.com/blog/${post.slug}`,
      },
      {
        "@type": "FAQPage",
        "@id": `https://www.biosstyle.com/blog/${post.slug}#faq`,
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <JsonLdScript data={articleJsonLd} />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-br from-pink-500/15 via-purple-600/15 to-cyan-500/10 blur-[130px] rounded-full"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Navigation Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 mb-8">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <Link href="/blog" className="hover:text-white transition-colors">
            Blog
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-zinc-300 font-medium truncate max-w-[200px] sm:max-w-none">
            {post.category}
          </span>
        </nav>

        {/* Article Header */}
        <header className="mb-12 border-b border-white/10 pb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-500/15 border border-pink-500/30 text-pink-300">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
              <Clock className="w-3.5 h-3.5 text-zinc-500" />
              {post.readTime}
            </span>
            <span className="text-zinc-600">•</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
              <Calendar className="w-3.5 h-3.5 text-zinc-500" />
              Updated {post.updatedDate}
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-8">
            {post.description}
          </p>

          {/* Author Byline Box */}
          <div className="flex items-center justify-between p-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${post.author.color} flex items-center justify-center text-white text-xs font-bold shadow-md`}
              >
                {post.author.initials}
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>{post.author.name}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-xs text-zinc-400">{post.author.role}</div>
              </div>
            </div>

            <div className="text-right hidden sm:block">
              <div className="text-xs text-zinc-300 font-medium">Editorial Review Passed</div>
              <div className="text-[11px] text-zinc-400">Tested on iOS & Android</div>
            </div>
          </div>
        </header>

        {/* Cover Hero Image */}
        {post.coverImage && (
          <figure className="mb-12 rounded-3xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-2xl">
            <img
              src={post.coverImage.url}
              alt={post.coverImage.alt}
              width={post.coverImage.width || 1200}
              height={post.coverImage.height || 675}
              className="w-full h-auto object-cover rounded-3xl aspect-[16/9]"
              loading="eager"
            />
            {post.coverImage.caption && (
              <figcaption className="p-3 text-center text-xs text-zinc-400 border-t border-white/5 bg-black/20">
                {post.coverImage.caption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Table of Contents */}
        {post.tableOfContents.length > 0 && (
          <aside className="mb-12 p-6 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
            <div className="flex items-center gap-2 text-sm font-bold text-white mb-4">
              <BookOpen className="w-4 h-4 text-pink-400" />
              <span>In This Guide</span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {post.tableOfContents.map((toc, index) => (
                <li key={toc.id}>
                  <a
                    href={`#${toc.id}`}
                    className="text-zinc-400 hover:text-pink-300 transition-colors flex items-center gap-2"
                  >
                    <span className="text-zinc-600 font-mono text-xs">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <span>{toc.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Article Body */}
        <article className="prose prose-invert max-w-none space-y-12">
          {post.content.map((sec) => (
            <section key={sec.sectionId} id={sec.sectionId} className="scroll-mt-24">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight">
                {sec.heading}
              </h2>

              {sec.intro && (
                <p className="text-base sm:text-lg text-zinc-300 font-medium leading-relaxed mb-4">
                  {sec.intro}
                </p>
              )}

              {/* Section Image */}
              {sec.image && (
                <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-lg">
                  <img
                    src={sec.image.url}
                    alt={sec.image.alt}
                    width={sec.image.width || 1200}
                    height={sec.image.height || 675}
                    className="w-full h-auto object-cover rounded-2xl aspect-[16/9]"
                    loading="lazy"
                    decoding="async"
                  />
                  {sec.image.caption && (
                    <figcaption className="p-3 text-center text-xs text-zinc-400 border-t border-white/5 bg-black/20">
                      {sec.image.caption}
                    </figcaption>
                  )}
                </figure>
              )}

              {sec.paragraphs && sec.paragraphs.length > 0 && (
                <div className="space-y-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {sec.paragraphs.map((p, pIndex) => (
                    <p key={pIndex}>{p}</p>
                  ))}
                </div>
              )}

              {/* Callout Box */}
              {sec.callout && (
                <div
                  className={`my-6 p-5 rounded-2xl border ${
                    sec.callout.type === "tip"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                      : sec.callout.type === "warning"
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-200"
                        : "border-cyan-500/30 bg-cyan-500/10 text-cyan-200"
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider mb-2">
                    {sec.callout.type === "tip" && (
                      <Lightbulb className="w-4 h-4 text-emerald-400" />
                    )}
                    {sec.callout.type === "warning" && (
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                    )}
                    {sec.callout.type === "note" && <Info className="w-4 h-4 text-cyan-400" />}
                    <span>{sec.callout.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">{sec.callout.text}</p>
                </div>
              )}

              {/* Bullet List */}
              {sec.list && (
                <ul className="my-6 space-y-2.5">
                  {sec.list.map((item, lIndex) => (
                    <li
                      key={lIndex}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Examples Grid */}
              {sec.examples && (
                <div className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {sec.examples.map((ex, eIndex) => (
                    <div
                      key={eIndex}
                      className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md"
                    >
                      <div className="text-xs font-bold text-pink-400 uppercase tracking-wider mb-3">
                        {ex.title}
                      </div>
                      <div className="font-mono text-xs sm:text-sm text-zinc-200 space-y-1 bg-black/40 p-3 rounded-xl border border-white/5">
                        {ex.lines.map((line, lIdx) => (
                          <div key={lIdx}>{line}</div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </article>

        {/* FAQs Section */}
        {post.faqs.length > 0 && (
          <section id="faqs" className="my-16 pt-10 border-t border-white/10 scroll-mt-24">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-400 mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>Questions & Answers</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-8">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {post.faqs.map((faq, fIndex) => (
                <div
                  key={fIndex}
                  className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md"
                >
                  <h3 className="font-display text-base font-bold text-white mb-2">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Explore Collections CTA */}
        <section className="my-16 p-8 sm:p-10 rounded-3xl border border-pink-500/30 bg-gradient-to-br from-pink-950/30 via-purple-950/20 to-black text-center backdrop-blur-xl">
          <Sparkles className="w-8 h-8 text-pink-400 mx-auto mb-3" />
          <h2 className="font-display text-2xl font-bold text-white mb-3">
            Ready to Upgrade Your Instagram Bio?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mb-6 leading-relaxed">
            Browse our curated library of 50,000+ attitude, aesthetic, and VIP bios ready to copy
            with 1 click.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/bios"
              className="px-6 py-3 rounded-full bg-neon-gradient text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(255,79,216,0.35)] hover:scale-105 transition-transform"
            >
              Browse 10,000+ Bios
            </Link>
            <Link
              href="/captions"
              className="px-6 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Explore Captions
            </Link>
          </div>
        </section>

        {/* Related Editorial Guides */}
        {relatedPosts.length > 0 && (
          <section className="pt-10 border-t border-white/10">
            <h2 className="font-display text-xl font-bold text-white mb-6">
              Related Creator Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold text-pink-400 uppercase tracking-wider mb-2 block">
                      {rel.category}
                    </span>
                    <h3 className="font-display text-sm font-bold text-white group-hover:text-pink-300 transition-colors leading-snug mb-2">
                      {rel.title}
                    </h3>
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs text-zinc-500 font-medium pt-3">
                    <Clock className="w-3 h-3" />
                    <span>{rel.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back to Blog Hub */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Editorial Guides</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
