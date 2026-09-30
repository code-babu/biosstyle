"use client";

import React, { useState, useMemo } from "react";
import { usePathname } from "next/navigation";
import { PageHero } from "./PageHero";
import { FilterTabs, type TabItem } from "./FilterTabs";
import { ContentCard } from "./ContentCard";
import { FaqSection } from "./FaqSection";
import { RelatedPagesGrid } from "./RelatedPagesGrid";
import { ComparisonTable } from "./ComparisonTable";
import { FeaturedSnippetSection } from "./FeaturedSnippetSection";
import { JsonLdScript } from "./JsonLdScript";
import { generateCollectionJsonLd } from "@/lib/contentSchema";
import { useCopy } from "@/lib/useCopy";
import { ToolPromoBanner } from "@/components/tools/ToolPromoBanner";
import { ContextualSiloWidget } from "./ContextualSiloWidget";
import { InContentAd, InFeedAd } from "@/components/ads/AdSlot";
import { AffiliateWidget } from "@/components/ads/AffiliateWidget";
import { Search, Lightbulb } from "lucide-react";
import type { CollectionPageData, ContentItem } from "@/types/content";
import { cn, formatTextWithLinks } from "@/lib/utils";

interface ContentCollectionTemplateProps {
  data: CollectionPageData;
  className?: string;
  children?: React.ReactNode;
}

export const ContentCollectionTemplate: React.FC<ContentCollectionTemplateProps> = ({
  data,
  className,
  children,
}) => {
  const {
    hero,
    categories,
    tips,
    faqs,
    relatedPages,
    seoIntro,
    contentType = "bio",
    accentColor = "pink",
  } = data;

  const pathname = usePathname();
  const pageSlug = pathname.split("/").filter(Boolean).pop() || "default";

  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const { isCopied, copy } = useCopy(1800);

  const jsonLd = useMemo(() => generateCollectionJsonLd(data), [data]);

  // Compute tabs including "All"
  const tabs: TabItem[] = useMemo(() => {
    const totalCount = categories.reduce((sum, cat) => sum + (cat.items?.length || 0), 0);
    const allTab: TabItem = {
      id: "all",
      label: "All Ideas",
      emoji: "✨",
      count: totalCount,
    };

    const categoryTabs: TabItem[] = categories.map((cat) => ({
      id: cat.id,
      label: cat.title,
      emoji: cat.emoji,
      count: cat.items?.length || 0,
    }));

    return [allTab, ...categoryTabs];
  }, [categories]);

  // Compute all items or active category items
  const activeCategory = useMemo(() => {
    if (activeTab === "all") return null;
    return categories.find((c) => c.id === activeTab) || null;
  }, [categories, activeTab]);

  // Filter items based on active tab and search query
  const displayedItems: ContentItem[] = useMemo(() => {
    let list: ContentItem[] = [];
    if (activeTab === "all") {
      list = categories.flatMap((cat) => cat.items || []);
    } else if (activeCategory) {
      list = activeCategory.items || [];
    }

    if (!searchQuery.trim()) return list;

    const q = searchQuery.toLowerCase().trim();
    return list.filter(
      (item) =>
        item.text.toLowerCase().includes(q) ||
        item.translation?.toLowerCase().includes(q) ||
        item.vibe?.toLowerCase().includes(q) ||
        item.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [activeTab, activeCategory, categories, searchQuery]);

  return (
    <div
      className={cn(
        "min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground",
        className
      )}
    >
      <JsonLdScript data={jsonLd} id="collection-graph-schema" />

      {/* 1. Hero Section */}
      <PageHero
        badge={hero.badge}
        titlePrimary={hero.titlePrimary}
        titleSecondary={hero.titleSecondary}
        subheading={hero.subheading}
        stats={hero.stats}
        accent={accentColor}
        ctaAnchor="#collection"
        ctaLabel="Explore Collection"
      />

      <main id="collection" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* 2. Filter Tabs & Search Bar */}
        <section aria-label="Filter Collection" className="mb-10 space-y-4">
          <FilterTabs
            tabs={tabs}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            accent={accentColor}
          />

          {/* Quick in-page Search & Results Counter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="text-sm text-zinc-400">
              Showing <span className="font-bold text-white">{displayedItems.length}</span>{" "}
              {contentType === "bio"
                ? "bios"
                : contentType === "caption"
                  ? "captions"
                  : "usernames"}
              {activeCategory && (
                <span>
                  {" "}
                  in <span className="text-fuchsia-300 font-semibold">{activeCategory.title}</span>
                </span>
              )}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${contentType}s...`}
                className="w-full rounded-full border border-white/[0.08] bg-white/[0.04] pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 outline-none transition-colors focus:border-fuchsia-500/50 focus:bg-white/[0.07]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 3. Main Content Cards Grid */}
        {displayedItems.length > 0 ? (
          <section
            aria-label="Content Grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-16"
          >
            {displayedItems.map((item, index) => (
              <React.Fragment key={item.id || index}>
                <ContentCard
                  item={item}
                  contentType={contentType}
                  accent={accentColor}
                  isCopied={isCopied(item.id)}
                  onCopy={() => copy(item.id, item.text, item.isOneWord ? "Word" : contentType)}
                />
                {/* Insert an in-feed ad after every 12th card */}
                {(index + 1) % 12 === 0 && index < displayedItems.length - 1 && (
                  <InFeedAd className="col-span-1" />
                )}
              </React.Fragment>
            ))}
          </section>
        ) : (
          <div className="text-center py-16 px-6 rounded-3xl border border-white/[0.08] bg-white/[0.02] my-8 backdrop-blur-md">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] mb-4 text-fuchsia-400 shadow-[0_0_25px_rgba(255,79,216,0.15)]">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-zinc-200 mb-2">
              No matching {contentType}s found
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto mb-6 leading-relaxed">
              We couldn&apos;t find any results matching &quot;
              <span className="text-white font-medium">{searchQuery}</span>&quot;. Try searching
              with a different term or browse across all categories.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="rounded-full bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:opacity-95 shadow-[0_0_20px_rgba(255,79,216,0.3)] transition-all cursor-pointer"
              >
                Clear Search
              </button>
              {activeTab !== "all" && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTab("all");
                  }}
                  className="rounded-full bg-white/[0.06] border border-white/[0.1] px-5 py-2 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-white hover:bg-white/[0.1] transition-all cursor-pointer"
                >
                  View All Categories
                </button>
              )}
            </div>
          </div>
        )}

        {/* ── CONTEXTUAL CROSS-CATEGORY SILO TEASER (HIGH VALUE INTERNAL LINKING) ── */}
        {data.siloTeaser && <ContextualSiloWidget data={data.siloTeaser} accent={accentColor} />}

        {/* 4. Practical Tips Grid (SEO & High Value) */}
        {tips && tips.length > 0 && (
          <section aria-labelledby="tips-heading" className="my-16">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-10 backdrop-blur-md">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300 mb-3">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Pro Tips</span>
                </div>
                <h2
                  id="tips-heading"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2"
                >
                  How to Pick the Best{" "}
                  {contentType === "bio"
                    ? "Instagram Bio"
                    : contentType === "caption"
                      ? "Caption"
                      : "Username"}
                </h2>
                <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                  Simple strategies to stand out and attract genuine engagement.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {tips.map((tip, i) => (
                  <div
                    key={tip.title || i}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-5 transition-colors hover:border-white/15"
                  >
                    <div className="text-2xl mb-3">{tip.icon || "💡"}</div>
                    <h3 className="font-display text-base font-bold text-white mb-2">
                      {tip.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{tip.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* In-Content Creator Tools Funnel */}
        <ToolPromoBanner />

        {/* ── In-Content Ad Break ──────────────────────────── */}
        <InContentAd className="my-8" />

        {/* 5. Editorial SEO Content Block (Topical Authority for Google) */}
        {seoIntro && seoIntro.paragraphs && seoIntro.paragraphs.length > 0 && (
          <section aria-labelledby="seo-heading" className="my-16">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-10 backdrop-blur-md">
              {seoIntro.title && (
                <h2
                  id="seo-heading"
                  className="font-display text-xl sm:text-2xl font-bold text-white mb-4"
                >
                  {seoIntro.title}
                </h2>
              )}
              <div className="space-y-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                {seoIntro.paragraphs.map((p, i) => (
                  <p key={i}>{formatTextWithLinks(p)}</p>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── COMPARISON TABLE (FOR POSITION 0 & AI OVERVIEWS) ── */}
        {data.comparisonTable && (
          <ComparisonTable data={data.comparisonTable} accent={accentColor} />
        )}

        {/* ── FEATURED SNIPPET & PAA DIRECT ANSWERS ── */}
        {data.featuredSnippets && data.featuredSnippets.length > 0 && (
          <FeaturedSnippetSection items={data.featuredSnippets} accent={accentColor} />
        )}

        {/* In-Content Custom Children / Deep Editorial Guides */}
        {children}

        {/* 6. FAQ Section */}
        <FaqSection
          faqs={faqs}
          accent={accentColor}
          title={`Frequently Asked Questions`}
          subtitle={`Quick answers about choosing and copying ${contentType}s.`}
        />

        {/* ── Contextual Affiliate Recommendations ─────── */}
        <AffiliateWidget pageSlug={pageSlug} maxProducts={2} />

        {/* 7. Related Collections (Internal Link Grid) */}
        <RelatedPagesGrid
          relatedPages={relatedPages}
          accent={accentColor}
          title="Explore More Instagram Collections"
          subtitle="Discover trending captions, attitude bios, aesthetic DP collections, and stylish usernames."
        />
      </main>
    </div>
  );
};
