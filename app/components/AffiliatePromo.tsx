"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Sparkles,
  Heart,
  CheckCircle2,
  Star,
  Flame,
  MessageCircle,
  Zap,
} from "lucide-react";

const AFFILIATE_URL = "https://35acc9riytdfg3jkoezxr6qn49.hop.clickbank.net";

const AffiliatePromo: React.FC = () => {
  return (
    <section
      data-testid="affiliate-promo-banner"
      className="relative py-12 sm:py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.a
          href={AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="group relative block rounded-2xl sm:rounded-3xl overflow-hidden glass border border-white/10 dark:border-white/10 hover:border-rose-500/50 dark:hover:border-rose-500/50 transition-all duration-500 shadow-2xl cursor-pointer"
        >
          {/* Ambient lighting glows */}
          <div
            className="absolute -top-28 -left-28 w-80 h-80 rounded-full bg-gradient-to-br from-rose-500 via-red-500 to-amber-600 opacity-25 blur-3xl group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-28 -right-28 w-80 h-80 rounded-full bg-gradient-to-br from-amber-500 via-rose-600 to-purple-500 opacity-25 blur-3xl group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"
            aria-hidden="true"
          />

          {/* 
            Responsive Grid:
            - Mobile (< md): 2 columns.
              Row 1 Col 1 (order-1): Left Image (Man / Hook)
              Row 1 Col 2 (order-2): Right Image (Woman / Attraction)
              Row 2 Col 1-2 (order-3): Center Copy & CTA
            - Tablet/Desktop (md+): 3 columns.
              Col 1 (order-1): Left Image
              Col 2 (order-2): Center Copy & CTA
              Col 3 (order-3): Right Image
          */}
          <div className="relative grid grid-cols-2 md:grid-cols-[220px_1fr_220px] lg:grid-cols-[280px_1fr_280px] xl:grid-cols-[320px_1fr_320px] items-stretch">
            {/* ── LEFT SIDE: Clickbait Intrigue Image ── */}
            <div className="order-1 relative h-52 sm:h-64 md:h-auto min-h-[200px] md:min-h-[320px] overflow-hidden border-b md:border-b-0 md:border-r border-white/10 bg-black">
              <Image
                src="/images/affiliate-dating-left.jpg"
                alt="Intrigued confident man discovering the secret"
                fill
                priority={false}
                className="object-cover object-top group-hover:scale-108 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 280px, 320px"
              />
              {/* Desktop blend gradient to the right */}
              <div
                className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[var(--card)]/90 pointer-events-none"
                aria-hidden="true"
              />
              {/* Subtle contrast overlay */}
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors pointer-events-none" />

              {/* Top badge overlay */}
              <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white shadow-lg">
                <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500/40" aria-hidden="true" />
                <span>Trending Secret</span>
              </div>

              {/* Bottom clickbait hook pill */}
              <div className="absolute bottom-3 left-3 right-3 z-10">
                <span className="inline-block px-2.5 py-1 rounded-md bg-rose-600/95 backdrop-blur-md text-[10px] sm:text-xs font-bold text-white tracking-wide shadow-md">
                  87% Don&apos;t Know This
                </span>
              </div>
            </div>

            {/* ── RIGHT SIDE: Attraction & Reward Image ── */}
            <div className="order-2 md:order-3 relative h-52 sm:h-64 md:h-auto min-h-[200px] md:min-h-[320px] overflow-hidden border-b md:border-b-0 md:border-l border-white/10 bg-black">
              <Image
                src="/images/affiliate-dating-right.jpg"
                alt="Alluring woman glancing over shoulder with attraction"
                fill
                priority={false}
                className="object-cover object-top group-hover:scale-108 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 280px, 320px"
              />
              {/* Desktop blend gradient to the left */}
              <div
                className="hidden md:block absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[var(--card)]/90 pointer-events-none"
                aria-hidden="true"
              />
              {/* Subtle contrast overlay */}
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors pointer-events-none" />

              {/* Top badge overlay */}
              <div className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white shadow-lg">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" aria-hidden="true" />
                <span>The &ldquo;Scrambler&rdquo; Effect</span>
              </div>

              {/* Bottom clickbait hook pill */}
              <div className="absolute bottom-3 left-3 right-3 z-10 text-right">
                <span className="inline-block px-2.5 py-1 rounded-md bg-amber-500/95 backdrop-blur-md text-[10px] sm:text-xs font-bold text-black tracking-wide shadow-md">
                  Make Her Chase You
                </span>
              </div>
            </div>

            {/* ── CENTER: Copy, Value Props & High-Converting CTA ── */}
            <div className="order-3 md:order-2 col-span-2 md:col-span-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-center items-center text-center">
              {/* Top trust badge */}
              <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-gradient-to-r from-rose-500/10 via-amber-500/10 to-purple-500/10 border border-rose-500/25">
                <span className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </span>
                <span className="text-[11px] font-semibold tracking-wide text-foreground/90 uppercase">
                  47,000+ Men Transformed
                </span>
              </div>

              {/* Headline */}
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-foreground leading-tight mb-2">
                She&apos;s Not{" "}
                <span className="line-through decoration-rose-400/60 decoration-2 text-foreground/40">
                  Ignoring
                </span>{" "}
                You. She&apos;s{" "}
                <span className="bg-gradient-to-r from-rose-400 via-amber-400 to-fuchsia-400 bg-clip-text text-transparent">
                  Testing You.
                </span>
              </h3>

              {/* Subheading */}
              <p className="text-sm sm:text-base text-muted-foreground max-w-lg mb-4 leading-relaxed">
                Discover the one simple psychological technique that makes her chase you — even if
                she&apos;s been pulling away. Free training reveals how.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6 text-xs text-foreground/80 font-medium">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                  <MessageCircle className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                  Works via Text
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                  <Zap className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  Results in 24 Hours
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  Free Video Training
                </span>
              </div>

              {/* CTA Button */}
              <div className="relative group/btn">
                <span className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 text-white font-semibold text-sm sm:text-base shadow-xl shadow-rose-500/25 group-hover/btn:shadow-rose-500/40 group-hover/btn:scale-102 group-hover:from-rose-500 group-hover:to-amber-500 transition-all duration-300">
                  <Sparkles className="w-4 h-4 text-amber-200" aria-hidden="true" />
                  <span>Watch Free Training Now</span>
                  <ExternalLink
                    className="w-4 h-4 text-white/80 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </div>

              <span className="mt-2.5 text-[11px] text-muted-foreground">
                Free video • No credit card • Instant access
              </span>
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  );
};

export default AffiliatePromo;
