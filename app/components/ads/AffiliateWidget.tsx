"use client";

import React from "react";
import Image from "next/image";
import { ExternalLink, ShoppingBag } from "lucide-react";
import {
  AFFILIATE_CONFIG,
  getProductsForPage,
  PLATFORM_CONFIG,
  type AffiliateProduct,
} from "@/lib/monetization";

interface AffiliateWidgetProps {
  /** URL slug of the current page (e.g. "instagram-bio-for-girls") */
  pageSlug: string;
  /** Maximum number of products to show */
  maxProducts?: number;
  /** Optional title override */
  title?: string;
  /** Optional CSS class */
  className?: string;
}

/**
 * Contextual affiliate product recommendations widget.
 *
 * Shows relevant products based on the current page content.
 * For example:
 * - DP pages → ring lights, phone tripods
 * - Girls bio pages → phone cases, selfie sticks
 * - Couple pages → matching tees, couple bracelets
 *
 * Usage:
 *   <AffiliateWidget pageSlug="instagram-bio-for-girls" />
 *   <AffiliateWidget pageSlug="aesthetic-dp-for-instagram" maxProducts={2} />
 */
export const AffiliateWidget: React.FC<AffiliateWidgetProps> = ({
  pageSlug,
  maxProducts = 2,
  title,
  className = "",
}) => {
  if (!AFFILIATE_CONFIG.enabled) return null;

  const products = getProductsForPage(pageSlug).slice(0, maxProducts);

  if (products.length === 0) return null;

  return (
    <section
      aria-label="Recommended products"
      className={`w-full max-w-4xl mx-auto my-10 ${className}`}
    >
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/20">
          <ShoppingBag className="w-4 h-4 text-amber-400" />
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-white">
            {title || "You Might Also Like"}
          </h3>
          <p className="text-[11px] text-zinc-500">
            Handpicked products for your vibe • Affiliate links
          </p>
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

// ── Individual Product Card ───────────────────────────────────────────────────

function ProductCard({ product }: { product: AffiliateProduct }) {
  const platform = PLATFORM_CONFIG[product.platform];

  return (
    <a
      href={product.affiliateUrl}
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      className="group relative flex flex-row gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.15] hover:bg-white/[0.06]"
      style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.3)" }}
    >
      {/* Product Image */}
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-white/[0.05] border border-white/[0.08] shrink-0">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="96px"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-1.5 left-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-black/70 backdrop-blur-sm text-white border border-white/20">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 min-w-0 justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full border ${platform.bgColor} ${platform.color}`}
            >
              {platform.label}
            </span>
          </div>
          <h4 className="font-display text-sm font-bold text-white leading-snug line-clamp-1 group-hover:text-white/90 transition-colors">
            {product.title}
          </h4>
          <p className="text-[11px] text-zinc-400 leading-relaxed mt-1 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-sm font-bold text-white">{product.price}</span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400 group-hover:text-amber-300 transition-colors">
            View Deal
            <ExternalLink className="w-3 h-3" />
          </span>
        </div>
      </div>
    </a>
  );
}

export default AffiliateWidget;
