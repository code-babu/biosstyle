"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Sparkles, Heart, CheckCircle2, Star } from "lucide-react";

const AFFILIATE_URL = "https://clnk.in/CR6x";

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
          className="group relative block rounded-2xl sm:rounded-3xl overflow-hidden glass border border-white/10 dark:border-white/10 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-500 shadow-2xl cursor-pointer"
        >
          {/* Ambient lighting glows */}
          <div
            className="absolute -top-28 -left-28 w-80 h-80 rounded-full bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 opacity-25 blur-3xl group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-28 -right-28 w-80 h-80 rounded-full bg-gradient-to-br from-fuchsia-500 via-purple-600 to-cyan-500 opacity-25 blur-3xl group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"
            aria-hidden="true"
          />

          {/* 
            Responsive Grid:
            - Mobile (< md): 2 columns.
              Row 1 Col 1 (order-1): Skincare Flatlay (Left)
              Row 1 Col 2 (order-2): Radiant Girl Portrait (Right)
              Row 2 Col 1-2 (order-3): Center Copy & CTA
            - Tablet/Desktop (md+): 3 columns.
              Col 1 (order-1): Skincare Flatlay (Left side)
              Col 2 (order-2): Center Copy & CTA (Center)
              Col 3 (order-3): Radiant Girl Portrait (Right side)
          */}
          <div className="relative grid grid-cols-2 md:grid-cols-[220px_1fr_220px] lg:grid-cols-[280px_1fr_280px] xl:grid-cols-[320px_1fr_320px] items-stretch">
            {/* ── LEFT SIDE: Skincare Flatlay Image ── */}
            <div className="order-1 relative h-48 sm:h-64 md:h-auto min-h-[190px] md:min-h-[320px] overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
              <Image
                src="/images/affiliate-skincare.jpg"
                alt="Vegan skincare serums and creams on soft pink marble with cherry blossoms"
                fill
                priority={false}
                className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 280px, 320px"
              />
              {/* Desktop blend gradient to the right */}
              <div
                className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[var(--card)]/90 pointer-events-none"
                aria-hidden="true"
              />
              {/* Badge overlay */}
              <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white shadow-sm">
                <Sparkles className="w-3 h-3 text-pink-400" aria-hidden="true" />
                <span>100% Vegan</span>
              </div>
            </div>

            {/* ── RIGHT SIDE: Glowing Girl Portrait ── */}
            <div className="order-2 md:order-3 relative h-48 sm:h-64 md:h-auto min-h-[190px] md:min-h-[320px] overflow-hidden border-b md:border-b-0 md:border-l border-white/10">
              <Image
                src="/images/affiliate-glow.jpg"
                alt="Radiant young woman with dewy, glowing skin surrounded by soft floral petals"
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
              {/* Badge overlay */}
              <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white shadow-sm">
                <Heart className="w-3 h-3 text-rose-400 fill-rose-400/40" aria-hidden="true" />
                <span>Glow Aesthetic</span>
              </div>
            </div>

            {/* ── CENTER: Copy, Value Props & High-Converting CTA ── */}
            <div className="order-3 md:order-2 col-span-2 md:col-span-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-center items-center text-center">
              {/* Top trust badge */}
              <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-gradient-to-r from-pink-500/10 via-fuchsia-500/10 to-purple-500/10 border border-fuchsia-500/25">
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
                  Top Recommended Pick
                </span>
              </div>

              {/* Headline */}
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-foreground leading-tight mb-2">
                Get Picture-Perfect Skin with{" "}
                <span className="bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
                  Plum Goodness
                </span>
              </h3>

              {/* Subheading */}
              <p className="text-sm sm:text-base text-muted-foreground max-w-lg mb-4 leading-relaxed">
                Elevate your Instagram aesthetic IRL. Science-backed vegan skincare &amp; beauty
                formulated for radiant, filter-free confidence.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6 text-xs text-foreground/80 font-medium">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  Dermatologist Approved
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  Cruelty-Free &amp; Toxin-Free
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  Free Shipping Deals
                </span>
              </div>

              {/* CTA Button */}
              <div className="relative group/btn">
                <span className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-fuchsia-600 via-pink-600 to-purple-600 text-white font-semibold text-sm sm:text-base shadow-xl shadow-fuchsia-500/25 group-hover/btn:shadow-fuchsia-500/40 group-hover/btn:scale-102 group-hover:from-fuchsia-500 group-hover:to-purple-500 transition-all duration-300">
                  <Sparkles className="w-4 h-4 text-pink-200" aria-hidden="true" />
                  <span>Shop Plum Now &amp; Claim Exclusive Offers</span>
                  <ExternalLink
                    className="w-4 h-4 text-white/80 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </div>

              <span className="mt-2.5 text-[11px] text-muted-foreground">
                Official store link • Instant discounts auto-applied at checkout
              </span>
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  );
};

export default AffiliatePromo;
