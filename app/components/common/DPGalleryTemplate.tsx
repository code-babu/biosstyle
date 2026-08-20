"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { toast } from "sonner";
import {
  Download,
  Eye,
  Maximize2,
  Copy,
  Check,
  Search,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Share2,
  Heart,
} from "lucide-react";
import type { DPGalleryPageData, DPImageItem } from "@/types/dp";
import type { AccentColor } from "@/types/content";
import { FaqSection } from "./FaqSection";
import { RelatedPagesGrid } from "./RelatedPagesGrid";
import { cn } from "@/lib/utils";

interface DPGalleryTemplateProps {
  data: DPGalleryPageData;
}

const accentGlowMap: Record<AccentColor, string> = {
  pink: "from-pink-500/20 via-purple-500/10 to-transparent",
  purple: "from-purple-500/20 via-cyan-500/10 to-transparent",
  cyan: "from-cyan-500/20 via-blue-500/10 to-transparent",
  mixed: "from-fuchsia-500/20 via-indigo-500/10 to-transparent",
  amber: "from-amber-500/20 via-orange-500/10 to-transparent",
  emerald: "from-emerald-500/20 via-teal-500/10 to-transparent",
};

const accentButtonMap: Record<AccentColor, string> = {
  pink: "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-pink-500/25",
  purple:
    "bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-purple-500/25",
  cyan: "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-cyan-500/25",
  mixed:
    "bg-gradient-to-r from-fuchsia-500 via-purple-600 to-cyan-500 hover:opacity-95 text-white shadow-fuchsia-500/25",
  amber:
    "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-amber-500/25",
  emerald:
    "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-emerald-500/25",
};

export const DPGalleryTemplate: React.FC<DPGalleryTemplateProps> = ({ data }) => {
  const accent = data.accentColor || "pink";
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [previewImage, setPreviewImage] = useState<DPImageItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  // Filter images based on category & search
  const filteredImages = useMemo(() => {
    return data.images.filter((img) => {
      const matchesCategory =
        selectedCategory === "all" ||
        img.category?.includes(selectedCategory) ||
        img.label.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        img.keyword.toLowerCase().includes(selectedCategory.toLowerCase());

      const matchesSearch =
        !searchQuery ||
        img.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        img.alt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        img.keyword.toLowerCase().includes(searchQuery.toLowerCase()) ||
        img.quote?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [data.images, selectedCategory, searchQuery]);

  // Extract category chips dynamically if not provided
  const categories = useMemo(() => {
    if (data.categories && data.categories.length > 0) return data.categories;
    const catMap = new Map<string, number>();
    data.images.forEach((img) => {
      img.category?.forEach((c) => {
        catMap.set(c, (catMap.get(c) || 0) + 1);
      });
    });
    const generated = Array.from(catMap.entries()).map(([cat, count]) => ({
      id: cat,
      label: cat.charAt(0).toUpperCase() + cat.slice(1).replace("-", " "),
      count,
    }));
    return [{ id: "all", label: "All DPs", count: data.images.length }, ...generated];
  }, [data.categories, data.images]);

  // 1-Tap HD Download Handler
  const handleDownload = async (img: DPImageItem) => {
    try {
      toast.loading("Preparing HD download...", { id: `dl-${img.id}` });
      const res = await fetch(img.url);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      const cleanLabel = img.label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      a.download = `biosstyle-${cleanLabel}-dp.webp`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
      toast.success("HD DP downloaded successfully!", { id: `dl-${img.id}` });
    } catch {
      window.open(img.url, "_blank");
      toast.success("Opened full resolution image", { id: `dl-${img.id}` });
    }
  };

  // Copy Image Link
  const handleCopyLink = (img: DPImageItem) => {
    const fullUrl = `https://www.biosstyle.com${img.url}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedId(img.id);
    toast.success("Image link copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Pin to Pinterest
  const handlePinterestPin = (img: DPImageItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const pageUrl =
      typeof window !== "undefined" ? window.location.href : "https://www.biosstyle.com/dp";
    const imgUrl = `https://www.biosstyle.com${img.url}`;
    const desc = `${img.label} – ${img.keyword}. Free HD download on BiosStyle #InstagramDP #AestheticDP #BiosStyle`;
    const pinUrl = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(pageUrl)}&media=${encodeURIComponent(imgUrl)}&description=${encodeURIComponent(desc)}`;
    window.open(pinUrl, "_blank", "noopener,noreferrer,width=750,height=600");
  };

  // Toggle Like
  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    if (!likedIds[id]) {
      toast.success("Saved to favorites!");
    }
  };

  // Lightbox Navigation
  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextLightbox = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  };
  const prevLightbox = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <main className="min-h-screen bg-[#070709] text-zinc-100 selection:bg-fuchsia-500 selection:text-white pb-24">
      {/* ── AMBIENT BACKGROUND GLOW ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div
          className={cn(
            "absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] rounded-full blur-[140px] opacity-25 bg-gradient-to-b",
            accentGlowMap[accent]
          )}
        />
        <div className="absolute top-[40%] -right-40 w-[600px] h-[600px] rounded-full blur-[160px] opacity-15 bg-purple-600/20" />
        <div className="absolute bottom-20 -left-40 w-[600px] h-[600px] rounded-full blur-[160px] opacity-15 bg-cyan-600/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16">
        {/* ── HERO BANNER ── */}
        <section className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs sm:text-sm font-medium text-zinc-300 mb-6 backdrop-blur-md shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <Sparkles className="w-4 h-4 text-fuchsia-400" />
            <span>{data.hero.badge}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6">
            <span className="text-white">{data.hero.titlePrimary} </span>
            <span className="bg-gradient-to-r from-fuchsia-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
              {data.hero.titleSecondary}
            </span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-8">
            {data.hero.subheading}
          </p>

          {/* Stats Row */}
          <div className="inline-flex flex-wrap justify-center gap-4 sm:gap-8 px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl mb-8">
            {data.hero.stats.map((stat, i) => (
              <div key={i} className="text-center px-2">
                <p className="font-display text-xl sm:text-3xl font-black bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-[11px] font-medium text-zinc-400 mt-0.5 tracking-wider uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Quick Jump CTA */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#gallery"
              className={cn(
                "inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-all transform hover:-translate-y-0.5",
                accentButtonMap[accent]
              )}
            >
              <Download className="w-4 h-4" />
              <span>Browse All HD Photos</span>
            </a>
            <a
              href="#tips"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 hover:text-white hover:bg-white/[0.08] font-semibold text-sm transition-all backdrop-blur-md"
            >
              <span>DP Tips & Size Guide</span>
            </a>
          </div>
        </section>

        {/* ── CONTROLS: SEARCH & CATEGORY FILTER TABS ── */}
        <section id="gallery" className="mb-10 space-y-5">
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by mood, style (e.g. sunset, hidden face, aesthetic, cute)..."
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.1] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 backdrop-blur-xl transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5",
                  selectedCategory === cat.id
                    ? "bg-white text-black shadow-lg shadow-white/10"
                    : "bg-white/[0.04] text-zinc-400 border border-white/[0.06] hover:bg-white/[0.08] hover:text-white"
                )}
              >
                <span>{cat.label}</span>
                {cat.count !== undefined && (
                  <span
                    className={cn(
                      "text-[10px] px-1.5 py-0.2 rounded-full",
                      selectedCategory === cat.id
                        ? "bg-black/10 text-black font-bold"
                        : "bg-white/[0.08] text-zinc-400"
                    )}
                  >
                    {cat.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Results Count & Active Info */}
          <div className="flex items-center justify-between text-xs text-zinc-400 px-2">
            <p>
              Showing <strong className="text-white">{filteredImages.length}</strong> HD photos
              {searchQuery && ` matching "${searchQuery}"`}
            </p>
            <span className="hidden sm:inline text-zinc-400">
              💡 Tip: Click on any image to simulate live Instagram profile preview
            </span>
          </div>
        </section>

        {/* ── RESPONSIVE IMAGE GRID (HIGH CTR MASONRY) ── */}
        <section className="mb-20">
          {filteredImages.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-3xl bg-white/[0.02] border border-white/[0.06]">
              <Search className="w-10 h-10 text-zinc-500 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-1">
                No DP found matching your search
              </h3>
              <p className="text-sm text-zinc-400 mb-4">
                Try searching for other keywords or reset your filters
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="px-4 py-2 rounded-xl bg-white/[0.08] text-white text-xs font-semibold hover:bg-white/20 transition-all"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
              {filteredImages.map((img, index) => {
                const isLiked = likedIds[img.id];
                return (
                  <figure
                    key={img.id || index}
                    itemScope
                    itemType="https://schema.org/ImageObject"
                    className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.02] backdrop-blur-md transition-all duration-300 hover:border-fuchsia-500/40 hover:shadow-[0_0_35px_rgba(255,79,216,0.15)] hover:-translate-y-1"
                  >
                    {/* Top Aspect Ratio Image Container */}
                    <div
                      className="relative aspect-square sm:aspect-[4/5] w-full overflow-hidden bg-zinc-900 cursor-pointer"
                      onClick={() => setPreviewImage(img)}
                    >
                      <Image
                        src={img.url}
                        alt={img.alt || `${img.label} - HD Instagram Profile Picture DP`}
                        title={img.label}
                        fill
                        itemProp="contentUrl"
                        priority={index < 4}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                        <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-bold text-white tracking-wider uppercase shadow-sm">
                          HD 4K Free
                        </span>

                        <div className="flex items-center gap-1.5 pointer-events-auto">
                          {/* Pin to Pinterest Quick Button */}
                          <button
                            onClick={(e) => handlePinterestPin(img, e)}
                            className="w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#E60023] hover:border-[#E60023] transition-all shadow-sm group/pin"
                            title="Save to Pinterest"
                            aria-label={`Save ${img.label} to Pinterest`}
                          >
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                              <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.357-.053.225-.177.271-.407.165-1.52-.709-2.469-2.933-2.469-4.721 0-3.847 2.795-7.382 8.06-7.382 4.282 0 7.61 3.052 7.61 7.13 0 4.255-2.683 7.679-6.408 7.679-1.251 0-2.428-.65-2.83-1.417l-.77 2.937c-.279 1.074-1.032 2.42-1.537 3.242C10.28 23.844 11.127 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                            </svg>
                          </button>

                          {/* Favorite Button */}
                          <button
                            onClick={(e) => handleLike(img.id, e)}
                            className="w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:text-pink-400 transition-colors shadow-sm"
                            aria-label={`Save ${img.label} to favorites`}
                          >
                            <Heart
                              className={cn(
                                "w-4 h-4 transition-transform",
                                isLiked ? "fill-pink-500 text-pink-500 scale-110" : "text-white"
                              )}
                            />
                          </button>
                        </div>
                      </div>

                      {/* Quote Overlay if present */}
                      {img.quote && (
                        <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                          <p className="text-xs text-white/95 font-medium line-clamp-2 italic">
                            &ldquo;{img.quote}&rdquo;
                          </p>
                        </div>
                      )}

                      {/* Hover Overlay Action Bar (Desktop Quick Jump) */}
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex flex-col items-center justify-center gap-2.5 p-4 z-20">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewImage(img);
                          }}
                          className="w-full py-2 px-3 rounded-xl bg-white text-black font-bold text-xs flex items-center justify-center gap-2 hover:bg-zinc-100 transition-all shadow-lg"
                        >
                          <svg className="w-4 h-4 text-pink-600 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                          </svg>
                          <span>Simulate Insta Profile</span>
                        </button>

                        <div className="flex items-center gap-2 w-full">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownload(img);
                            }}
                            className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-fuchsia-500/20"
                            title="Download HD WebP"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download HD</span>
                          </button>

                          <button
                            onClick={(e) => handlePinterestPin(img, e)}
                            className="p-2 rounded-xl bg-[#E60023] hover:bg-[#c9001f] text-white transition-all shadow-md shadow-red-900/30"
                            title="Pin to Pinterest"
                            aria-label="Pin to Pinterest"
                          >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                              <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.357-.053.225-.177.271-.407.165-1.52-.709-2.469-2.933-2.469-4.721 0-3.847 2.795-7.382 8.06-7.382 4.282 0 7.61 3.052 7.61 7.13 0 4.255-2.683 7.679-6.408 7.679-1.251 0-2.428-.65-2.83-1.417l-.77 2.937c-.279 1.074-1.032 2.42-1.537 3.242C10.28 23.844 11.127 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                            </svg>
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openLightbox(index);
                            }}
                            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
                            title="Fullscreen Zoom"
                            aria-label="View Fullscreen"
                          >
                            <Maximize2 className="w-4 h-4" />
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopyLink(img);
                            }}
                            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
                            title="Copy Image Link"
                            aria-label="Copy Link"
                          >
                            {copiedId === img.id ? (
                              <Check className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Semantic Figcaption & Visible Action Bar */}
                    <figcaption className="p-3.5 flex flex-col justify-between flex-1 gap-2.5 border-t border-white/[0.06] bg-white/[0.01]">
                      <div>
                        <h3
                          itemProp="name"
                          className="font-bold text-sm text-white group-hover:text-fuchsia-300 transition-colors line-clamp-1"
                        >
                          {img.label}
                        </h3>
                        <p
                          itemProp="description"
                          className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5"
                        >
                          {img.keyword}
                        </p>
                      </div>

                      {/* Always Visible 1-Tap Action Buttons (Desktop & Mobile) */}
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() => handleDownload(img)}
                          className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-fuchsia-600/90 to-purple-600/90 hover:from-fuchsia-500 hover:to-purple-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-95"
                          aria-label={`Download ${img.label} in HD`}
                        >
                          <Download className="w-3.5 h-3.5 shrink-0" />
                          <span>Download HD</span>
                        </button>

                        <button
                          onClick={(e) => handlePinterestPin(img, e)}
                          className="py-2 px-2.5 rounded-xl bg-[#E60023]/90 hover:bg-[#E60023] text-white font-semibold text-xs flex items-center justify-center gap-1 transition-all shadow-sm active:scale-95"
                          title="Save to Pinterest"
                          aria-label="Save to Pinterest"
                        >
                          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                            <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.357-.053.225-.177.271-.407.165-1.52-.709-2.469-2.933-2.469-4.721 0-3.847 2.795-7.382 8.06-7.382 4.282 0 7.61 3.052 7.61 7.13 0 4.255-2.683 7.679-6.408 7.679-1.251 0-2.428-.65-2.83-1.417l-.77 2.937c-.279 1.074-1.032 2.42-1.537 3.242C10.28 23.844 11.127 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                          </svg>
                          <span className="hidden xs:inline">Pin</span>
                        </button>

                        <button
                          onClick={() => setPreviewImage(img)}
                          className="py-2 px-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 hover:text-white font-medium text-xs flex items-center justify-center gap-1 transition-all"
                          title="Simulate Instagram Profile Preview"
                          aria-label="Preview in Instagram Profile"
                        >
                          <Eye className="w-3.5 h-3.5 text-fuchsia-400" />
                          <span className="hidden xs:inline sm:hidden md:inline">Preview</span>
                        </button>
                      </div>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          )}
        </section>

        {/* ── SEO INTRO CONTENT (FOR GOOGLE RANKING) ── */}
        {data.seoIntro && (
          <section className="mb-20 max-w-4xl mx-auto rounded-3xl bg-white/[0.02] border border-white/[0.08] p-6 sm:p-10 backdrop-blur-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-4">
              {data.seoIntro.title}
            </h2>
            <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
              {data.seoIntro.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* ── DP TIPS & PROFILE OPTIMIZATION GUIDE ── */}
        {data.tips && data.tips.length > 0 && (
          <section id="tips" className="mb-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-400 mb-2 block">
                Expert Advice
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
                How to Pick the Perfect Instagram DP
              </h2>
              <p className="text-sm text-zinc-400">
                Essential profile picture tips to maximize your engagement, follower growth, and
                personal brand.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.tips.map((tip, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-md hover:border-white/20 transition-all"
                >
                  <span className="text-3xl mb-4 block" aria-hidden="true">
                    {tip.icon}
                  </span>
                  <h3 className="font-bold text-lg text-white mb-2">{tip.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{tip.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── FAQ SECTION (SCHEMA SYNC) ── */}
        {data.faqs && data.faqs.length > 0 && (
          <section className="mb-20">
            <FaqSection faqs={data.faqs} accent={accent} />
          </section>
        )}

        {/* ── RELATED DP & BIO PAGES GRID ── */}
        {data.relatedPages && data.relatedPages.length > 0 && (
          <section className="mb-16">
            <RelatedPagesGrid relatedPages={data.relatedPages} accent={accent} />
          </section>
        )}
      </div>

      {/* ── INSTAGRAM PROFILE SIMULATOR MODAL (HIGH USER ENGAGEMENT) ── */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative w-full max-w-sm rounded-3xl bg-[#121216] border border-white/[0.12] p-6 shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white transition-all"
              aria-label="Close preview"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header Mockup */}
            <div className="flex items-center gap-2 mb-6">
              <svg className="w-5 h-5 text-fuchsia-400 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              <span className="font-bold text-sm tracking-wide">Instagram Profile Preview</span>
            </div>

            {/* Simulated Profile Card */}
            <div className="flex flex-col items-center text-center mb-6">
              {/* Circular Avatar with Story Gradient Ring */}
              <div className="relative p-[3px] rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 shadow-xl mb-3">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-black bg-zinc-900">
                  <Image
                    src={previewImage.url}
                    alt={previewImage.alt}
                    fill
                    sizes="(max-width: 640px) 96px, 112px"
                    className="object-cover"
                  />
                </div>
              </div>

              <h4 className="font-bold text-base text-white flex items-center gap-1">
                <span>your_username</span>
                <span className="w-3.5 h-3.5 rounded-full bg-blue-500 text-[9px] flex items-center justify-center font-black">
                  ✓
                </span>
              </h4>
              <p className="text-xs text-zinc-400 mt-0.5">{previewImage.label}</p>
              <p className="text-xs text-zinc-300 mt-2 max-w-[240px] leading-relaxed">
                ✨ Living my story · 📸 Aesthetics & Vibe · 🌸 Click link below
              </p>
            </div>

            {/* Simulated Stats */}
            <div className="flex justify-around py-3 border-y border-white/10 text-center mb-6">
              <div>
                <p className="font-bold text-sm text-white">42</p>
                <p className="text-[11px] text-zinc-400">Posts</p>
              </div>
              <div>
                <p className="font-bold text-sm text-white">18.4K</p>
                <p className="text-[11px] text-zinc-400">Followers</p>
              </div>
              <div>
                <p className="font-bold text-sm text-white">320</p>
                <p className="text-[11px] text-zinc-400">Following</p>
              </div>
            </div>

            {/* Download and Share CTAs */}
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => handleDownload(previewImage)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:from-fuchsia-600 hover:to-purple-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-fuchsia-500/25 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download This HD DP</span>
              </button>

              <button
                onClick={() => handlePinterestPin(previewImage)}
                className="w-full py-2.5 rounded-xl bg-[#E60023] hover:bg-[#c9001f] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-red-900/30 transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.357-.053.225-.177.271-.407.165-1.52-.709-2.469-2.933-2.469-4.721 0-3.847 2.795-7.382 8.06-7.382 4.282 0 7.61 3.052 7.61 7.13 0 4.255-2.683 7.679-6.408 7.679-1.251 0-2.428-.65-2.83-1.417l-.77 2.937c-.279 1.074-1.032 2.42-1.537 3.242C10.28 23.844 11.127 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
                <span>Save to Pinterest</span>
              </button>

              <button
                onClick={() => handleCopyLink(previewImage)}
                className="w-full py-2.5 rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Copy Image Direct Link</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── FULLSCREEN LIGHTBOX ── */}
      {lightboxIndex !== null && filteredImages[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-between p-4 sm:p-8 animate-in fade-in"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="w-full flex items-center justify-between z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-white text-sm font-semibold">
              <span>{lightboxIndex + 1}</span> / <span>{filteredImages.length}</span> —{" "}
              <span className="text-zinc-400">{filteredImages[lightboxIndex].label}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePinterestPin(filteredImages[lightboxIndex])}
                className="px-3 py-1.5 rounded-lg bg-[#E60023] hover:bg-[#c9001f] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-red-900/30"
                title="Save to Pinterest"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.357-.053.225-.177.271-.407.165-1.52-.709-2.469-2.933-2.469-4.721 0-3.847 2.795-7.382 8.06-7.382 4.282 0 7.61 3.052 7.61 7.13 0 4.255-2.683 7.679-6.408 7.679-1.251 0-2.428-.65-2.83-1.417l-.77 2.937c-.279 1.074-1.032 2.42-1.537 3.242C10.28 23.844 11.127 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
                <span>Pin</span>
              </button>

              <button
                onClick={() => handleDownload(filteredImages[lightboxIndex])}
                className="px-3 py-1.5 rounded-lg bg-fuchsia-600 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-fuchsia-500"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save</span>
              </button>
              <button
                onClick={closeLightbox}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Image */}
          <div
            className="relative flex-1 w-full max-w-4xl my-4 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filteredImages[lightboxIndex].url}
              alt={filteredImages[lightboxIndex].alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 85vw, 1024px"
              className="object-contain"
            />
          </div>

          {/* Previous / Next Arrows */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevLightbox();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextLightbox();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </main>
  );
};
