"use client";

import * as React from "react";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Sparkles, Flame, ArrowRight, ArrowUpRight, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  COUPLE_DP,
  INSTA_DP_FOR_GIRLS,
  AESTHETIC_DP_FOR_INSTAGRAM,
  INSTAGRAM_CUTE_DP,
  LOVE_DP_FOR_INSTAGRAM,
  INSTA_HIJAB_DP,
  SAD_DP_FOR_INSTAGRAM,
} from "@/dp/data";

type GalleryCategory = "all" | "aesthetic" | "girls" | "couple" | "cute" | "love" | "hijab" | "sad";

interface EnhancedDPItem {
  id: string;
  url: string;
  label: string;
  keyword: string;
  category: GalleryCategory;
  categoryName: string;
  hubHref: string;
  badge?: string;
}

const CATEGORY_TABS: { id: GalleryCategory; label: string; emoji: string; hubHref: string }[] = [
  { id: "all", label: "All Trending", emoji: "✨", hubHref: "/dp" },
  {
    id: "aesthetic",
    label: "Aesthetic DP",
    emoji: "🎨",
    hubHref: "/dp/aesthetic-dp-for-instagram",
  },
  { id: "girls", label: "Girls DP", emoji: "👸", hubHref: "/dp/instagram-dp-for-girls" },
  { id: "couple", label: "Couple DP", emoji: "💑", hubHref: "/dp/couple-dp-for-instagram" },
  { id: "cute", label: "Cute DP", emoji: "🌸", hubHref: "/dp/instagram-cute-dp" },
  { id: "love", label: "Love DP", emoji: "💖", hubHref: "/dp/love-dp-for-instagram" },
  { id: "hijab", label: "Hijab DP", emoji: "🧕", hubHref: "/dp/instagram-hijab-dp" },
  { id: "sad", label: "Sad DP", emoji: "🌧️", hubHref: "/dp/sad-dp-for-instagram" },
];

const DP_HUBS = [
  {
    title: "Aesthetic DP for Instagram",
    href: "/dp/aesthetic-dp-for-instagram",
    emoji: "✨",
    desc: "Dreamy retro, minimal, golden hour & shadow aesthetic profile pictures",
    badge: "Trending 2026",
    count: "100+ HD DPs",
    gradient: "from-pink-500/20 via-purple-500/20 to-fuchsia-500/20",
    borderGlow: "hover:border-pink-500/40",
  },
  {
    title: "Instagram DP for Girls",
    href: "/dp/instagram-dp-for-girls",
    emoji: "👸",
    desc: "Queen energy, stylish poses, street fashion & luxury portrait ideas",
    badge: "Most Popular",
    count: "150+ HD DPs",
    gradient: "from-fuchsia-500/20 via-pink-500/20 to-rose-500/20",
    borderGlow: "hover:border-fuchsia-500/40",
  },
  {
    title: "Best DP for Girls [Curated]",
    href: "/dp/best-dp-for-instagram-for-girls",
    emoji: "👑",
    desc: "Top-rated girl profile pictures hand-curated for maximum profile engagement",
    badge: "VIP Choice",
    count: "120+ HD DPs",
    gradient: "from-amber-500/20 via-orange-500/20 to-yellow-500/20",
    borderGlow: "hover:border-amber-500/40",
  },
  {
    title: "Couple DP for Instagram",
    href: "/dp/couple-dp-for-instagram",
    emoji: "💑",
    desc: "Romantic sunsets, rooftop silhouettes, neon vibes & cute matching DPs",
    badge: "Top Pick",
    count: "80+ HD DPs",
    gradient: "from-rose-500/20 via-pink-500/20 to-purple-500/20",
    borderGlow: "hover:border-rose-500/40",
  },
  {
    title: "Instagram Cute DP",
    href: "/dp/instagram-cute-dp",
    emoji: "🌸",
    desc: "Soft girl era, pastel flowers, cute smiles & charming aesthetic pictures",
    badge: "Soft Aesthetic",
    count: "90+ HD DPs",
    gradient: "from-cyan-500/20 via-teal-500/20 to-blue-500/20",
    borderGlow: "hover:border-cyan-500/40",
  },
  {
    title: "Love DP for Instagram",
    href: "/dp/love-dp-for-instagram",
    emoji: "💖",
    desc: "Heartfelt romance, cozy coffee dates, rainy moods & moonlit love portraits",
    badge: "Romantic",
    count: "75+ HD DPs",
    gradient: "from-red-500/20 via-rose-500/20 to-pink-500/20",
    borderGlow: "hover:border-red-500/40",
  },
  {
    title: "Instagram Hijab DP",
    href: "/dp/instagram-hijab-dp",
    emoji: "🧕",
    desc: "Modest elegance, graceful silhouettes & stylish aesthetic hijab portraits",
    badge: "Modest Chic",
    count: "60+ HD DPs",
    gradient: "from-emerald-500/20 via-teal-500/20 to-cyan-500/20",
    borderGlow: "hover:border-emerald-500/40",
  },
  {
    title: "Sad DP for Instagram",
    href: "/dp/sad-dp-for-instagram",
    emoji: "🌧️",
    desc: "Emotional aesthetic, rain moods, deep monochrome & alone profile pictures",
    badge: "Moody Vibes",
    count: "65+ HD DPs",
    gradient: "from-indigo-500/20 via-purple-500/20 to-slate-500/20",
    borderGlow: "hover:border-indigo-500/40",
  },
];

const DPGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GalleryCategory>("all");
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Compile a balanced, diverse curated list from all main collections
  const allItems: EnhancedDPItem[] = useMemo(() => {
    const aestheticItems: EnhancedDPItem[] = (AESTHETIC_DP_FOR_INSTAGRAM || [])
      .slice(0, 4)
      .map((item, i) => ({
        id: `aesthetic-${i}`,
        url: item.url,
        label: item.label,
        keyword: item.keyword,
        category: "aesthetic",
        categoryName: "Aesthetic DP",
        hubHref: "/dp/aesthetic-dp-for-instagram",
        badge: "Aesthetic",
      }));

    const girlsItems: EnhancedDPItem[] = (INSTA_DP_FOR_GIRLS || []).slice(0, 4).map((item, i) => ({
      id: `girls-${i}`,
      url: item.url,
      label: item.label,
      keyword: item.keyword,
      category: "girls",
      categoryName: "Girls DP",
      hubHref: "/dp/instagram-dp-for-girls",
      badge: "Girls DP",
    }));

    const coupleItems: EnhancedDPItem[] = (COUPLE_DP || []).slice(0, 4).map((item, i) => ({
      id: `couple-${i}`,
      url: item.url,
      label: item.label,
      keyword: item.keyword,
      category: "couple",
      categoryName: "Couple DP",
      hubHref: "/dp/couple-dp-for-instagram",
      badge: "Couple",
    }));

    const cuteItems: EnhancedDPItem[] = (INSTAGRAM_CUTE_DP || []).slice(0, 4).map((item, i) => ({
      id: `cute-${i}`,
      url: item.url,
      label: item.label,
      keyword: item.keyword,
      category: "cute",
      categoryName: "Cute DP",
      hubHref: "/dp/instagram-cute-dp",
      badge: "Cute",
    }));

    const loveItems: EnhancedDPItem[] = (LOVE_DP_FOR_INSTAGRAM || [])
      .slice(0, 3)
      .map((item, i) => ({
        id: `love-${i}`,
        url: item.url,
        label: item.label,
        keyword: item.keyword,
        category: "love",
        categoryName: "Love DP",
        hubHref: "/dp/love-dp-for-instagram",
        badge: "Love",
      }));

    const hijabItems: EnhancedDPItem[] = (INSTA_HIJAB_DP || []).slice(0, 3).map((item, i) => ({
      id: `hijab-${i}`,
      url: item.url,
      label: item.label,
      keyword: item.keyword,
      category: "hijab",
      categoryName: "Hijab DP",
      hubHref: "/dp/instagram-hijab-dp",
      badge: "Hijab",
    }));

    const sadItems: EnhancedDPItem[] = (SAD_DP_FOR_INSTAGRAM || []).slice(0, 3).map((item, i) => ({
      id: `sad-${i}`,
      url: item.url,
      label: item.label,
      keyword: item.keyword,
      category: "sad",
      categoryName: "Sad DP",
      hubHref: "/dp/sad-dp-for-instagram",
      badge: "Sad",
    }));

    // Interleave items for aesthetic visual diversity
    const merged: EnhancedDPItem[] = [];
    const maxLen = Math.max(
      girlsItems.length,
      aestheticItems.length,
      coupleItems.length,
      cuteItems.length,
      loveItems.length,
      hijabItems.length,
      sadItems.length
    );

    for (let i = 0; i < maxLen; i++) {
      if (girlsItems[i]) merged.push(girlsItems[i]);
      if (aestheticItems[i]) merged.push(aestheticItems[i]);
      if (coupleItems[i]) merged.push(coupleItems[i]);
      if (cuteItems[i]) merged.push(cuteItems[i]);
      if (loveItems[i]) merged.push(loveItems[i]);
      if (hijabItems[i]) merged.push(hijabItems[i]);
      if (sadItems[i]) merged.push(sadItems[i]);
    }

    return merged;
  }, []);

  const displayedItems = useMemo(() => {
    if (activeTab === "all") return allItems;
    return allItems.filter((item) => item.category === activeTab);
  }, [activeTab, allItems]);

  return (
    <section data-testid="dp-gallery" className="relative py-16 sm:py-20 lg:py-28 overflow-hidden">
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-br from-fuchsia-600/10 via-pink-600/10 to-transparent blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/20 bg-pink-500/10 px-3.5 py-1 text-xs font-semibold text-pink-300 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-pink-400" />
              <span>HD 4K Profile Pictures &middot; Updated 2026</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              Trending <span className="text-gradient-neon">Instagram DP Ideas</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
              Explore 1,000+ aesthetic profile pictures for your Instagram profile. High resolution,
              free 1-click downloads & Pinterest save ready.
            </p>
          </div>

          <div>
            <Link
              href="/dp"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/[0.1] hover:border-pink-500/40 transition-all duration-300 shadow-sm group"
            >
              <span>Explore All DP Collections</span>
              <ArrowRight className="w-4 h-4 text-pink-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Category Filter Pills (Internal Navigation) */}
        <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 border-transparent font-semibold"
                    : "bg-card/60 border border-border text-muted-foreground hover:text-foreground hover:bg-card"
                }`}
              >
                <span>{tab.emoji}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Portrait Grid (Proper Aspect Ratio: 3/4 or 4/5) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
          <AnimatePresence mode="popLayout">
            {displayedItems.map((g, i: number) => {
              const isLiked = likedMap[g.id];
              return (
                <motion.div
                  key={g.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: (i % 6) * 0.03 }}
                  className="group relative flex flex-col"
                  data-testid={`dp-card-${i}`}
                >
                  <Link
                    href={g.hubHref}
                    title={`View ${g.label} & full ${g.categoryName} collection`}
                    className="relative flex flex-col rounded-2xl overflow-hidden border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 block cursor-pointer"
                  >
                    {/* Portrait Image Container with fixed 3:4 Aspect Ratio */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-900">
                      <Image
                        src={g.url}
                        alt={`${g.label} - ${g.keyword} | BiosStyle HD Instagram DP`}
                        title={`${g.label} - ${g.keyword}`}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                        priority={i < 4}
                        loading={i < 4 ? "eager" : "lazy"}
                      />

                      {/* Gradient Overlay for Text Readability */}
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/20 opacity-80 group-hover:opacity-90 transition-opacity"
                        aria-hidden="true"
                      />

                      {/* Top Floating Badges & Favorite Action */}
                      <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between z-10">
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 px-2.5 py-0.5 text-xs font-medium text-white group-hover:bg-pink-500/80 group-hover:border-pink-400 transition-colors shadow-sm">
                          <span>{g.badge || g.categoryName}</span>
                        </span>

                        <button
                          type="button"
                          onClick={(e) => toggleLike(g.id, e)}
                          aria-label={isLiked ? "Remove DP from favorites" : "Save DP to favorites"}
                          title={isLiked ? "Remove from favorites" : "Save to favorites"}
                          className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-pink-400 transition-all cursor-pointer opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                        >
                          <Heart
                            className={`w-4 h-4 ${isLiked ? "fill-pink-500 text-pink-500" : ""}`}
                          />
                        </button>
                      </div>

                      {/* Bottom Caption & Action Links */}
                      <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col justify-end z-10">
                        <span className="font-display font-semibold text-xs sm:text-sm text-white group-hover:text-pink-300 transition-colors line-clamp-1 mb-2">
                          {g.label}
                        </span>

                        {/* Action Buttons Row with Hover Reveal & Standardized Labels */}
                        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-white/[0.1] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-200">
                          {/* Pin Button */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              const pageUrl =
                                typeof window !== "undefined"
                                  ? `${window.location.origin}${g.hubHref}`
                                  : `https://www.biosstyle.com${g.hubHref}`;
                              const imgUrl =
                                typeof window !== "undefined"
                                  ? `${window.location.origin}${g.url}`
                                  : `https://www.biosstyle.com${g.url}`;
                              const desc = `${g.label} – ${g.keyword}. Download Free HD on BiosStyle.com #InstagramDP #AestheticDP #BiosStyle`;
                              window.open(
                                `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(pageUrl)}&media=${encodeURIComponent(imgUrl)}&description=${encodeURIComponent(desc)}`,
                                "_blank",
                                "noopener,noreferrer,width=750,height=600"
                              );
                            }}
                            title="Pin to Pinterest"
                            aria-label={`Pin ${g.label} to Pinterest`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E60023] hover:bg-[#c9001f] text-white text-xs font-semibold transition-transform hover:scale-105 shadow-sm cursor-pointer min-h-[32px]"
                          >
                            <svg
                              className="w-3 h-3 fill-current"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.357-.053.225-.177.271-.407.165-1.52-.709-2.469-2.933-2.469-4.721 0-3.847 2.795-7.382 8.06-7.382 4.282 0 7.61 3.052 7.61 7.13 0 4.255-2.683 7.679-6.408 7.679-1.251 0-2.428-.65-2.83-1.417l-.77 2.937c-.279 1.074-1.032 2.42-1.537 3.242C10.28 23.844 11.127 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                            </svg>
                            <span>Pin</span>
                          </button>

                          {/* Download HD Button (Standardized from 'Save' to 'Download') */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              const link = document.createElement("a");
                              link.href = g.url;
                              link.download = `${g.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-dp-biosstyle.webp`;
                              document.body.appendChild(link);
                              link.click();
                              document.body.removeChild(link);
                            }}
                            data-testid={`dp-save-${i}`}
                            title="Download Free HD Profile Picture"
                            aria-label={`Download ${g.label} HD Profile Picture`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black hover:bg-zinc-200 text-xs font-semibold transition-transform hover:scale-105 shadow-sm cursor-pointer min-h-[32px]"
                          >
                            <Download className="w-3 h-3" aria-hidden="true" />
                            <span>Download</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* High-Authority Internal Linking Hubs Grid */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-white/[0.08]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-semibold text-fuchsia-300 mb-3">
              <Flame className="w-3.5 h-3.5 text-fuchsia-400" />
              <span>Explore Dedicated Instagram DP Hubs</span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Browse 8+ Complete Instagram DP Collections [HD & 4K]
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-zinc-400">
              Hand-curated profile picture collections categorized by vibe, aesthetic, and mood.
              Free HD downloads.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DP_HUBS.map((hub, idx) => (
              <motion.div
                key={hub.href}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
              >
                <Link
                  href={hub.href}
                  className={`group relative block h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 hover:bg-white/[0.05] ${hub.borderGlow} transition-all duration-300 hover:-translate-y-1`}
                >
                  <div
                    className={`absolute -top-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-br ${hub.gradient} opacity-0 group-hover:opacity-70 blur-xl transition-opacity`}
                    aria-hidden="true"
                  />

                  <div className="relative flex items-start justify-between mb-4">
                    <span className="text-2xl">{hub.emoji}</span>
                    <span className="rounded-full bg-white/[0.06] border border-white/[0.08] px-2.5 py-0.5 text-xs font-semibold text-pink-300">
                      {hub.badge}
                    </span>
                  </div>

                  <h4 className="relative font-display font-bold text-base text-white group-hover:text-pink-300 transition-colors mb-1.5 flex items-center justify-between">
                    <span>{hub.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-pink-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h4>

                  <p className="relative text-xs text-zinc-400 line-clamp-2 leading-relaxed mb-3">
                    {hub.desc}
                  </p>

                  <div className="relative text-xs font-semibold text-zinc-400 group-hover:text-zinc-300 transition-colors">
                    {hub.count}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Primary Call-to-Action Link */}
          <div className="mt-10 text-center">
            <Link
              href="/dp"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 px-7 py-3.5 text-sm font-bold text-white hover:opacity-95 hover:shadow-lg hover:shadow-fuchsia-500/25 hover:scale-105 transition-all duration-300"
            >
              <span>Explore All 1,000+ Profile Picture DPs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DPGallery;
