"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import {
  Search,
  Sparkles,
  Quote,
  Users,
  Image as ImageIcon,
  Copy,
  Check,
  Download,
  ArrowRight,
  X,
  ExternalLink,
} from "lucide-react";
import { SEARCH_INDEX, SearchResultItem } from "@/lib/searchIndex";
import { cn } from "@/lib/utils";

const POPULAR_QUERIES = [
  "Attitude Bio",
  "Outfit Ideas",
  "Matching Outfits",
  "Cute Girl DP",
  "Modest Fashion",
  "Aesthetic Username",
  "Couple Love",
  "Nepali Bio",
  "Sad Shayari",
  "VIP Account",
  "Self Love",
];

const pillarIcons = {
  bio: Sparkles,
  caption: Quote,
  username: Users,
  dp: ImageIcon,
};

const pillarColors = {
  bio: "text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20",
  caption: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  username: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  dp: "text-pink-400 bg-pink-500/10 border-pink-500/20",
};

export default function SearchClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [activeTab, setActiveTab] = useState<"all" | "bio" | "caption" | "username" | "dp">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setQuery(urlQuery);
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleQuickTagClick = (tag: string) => {
    setQuery(tag);
    router.push(`/search?q=${encodeURIComponent(tag)}`);
  };

  // Filter items based on query and tab
  const filteredResults = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    return SEARCH_INDEX.filter((item) => {
      const matchesTab = activeTab === "all" || item.type === activeTab;
      const matchesText = item.text.toLowerCase().includes(q);
      const matchesCategory = item.category.toLowerCase().includes(q);
      const matchesTags = item.tags?.some((t) => t.toLowerCase().includes(q));
      const matchesMeaning = item.meaning?.toLowerCase().includes(q);

      return matchesTab && (matchesText || matchesCategory || matchesTags || matchesMeaning);
    });
  }, [query, activeTab]);

  // Counts per pillar for active query
  const counts = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return { all: 0, bio: 0, caption: 0, username: 0, dp: 0 };

    const matching = SEARCH_INDEX.filter((item) => {
      const matchesText = item.text.toLowerCase().includes(q);
      const matchesCategory = item.category.toLowerCase().includes(q);
      const matchesTags = item.tags?.some((t) => t.toLowerCase().includes(q));
      return matchesText || matchesCategory || matchesTags;
    });

    return {
      all: matching.length,
      bio: matching.filter((i) => i.type === "bio").length,
      caption: matching.filter((i) => i.type === "caption").length,
      username: matching.filter((i) => i.type === "username").length,
      dp: matching.filter((i) => i.type === "dp").length,
    };
  }, [query]);

  // Copy handler
  const handleCopy = (item: SearchResultItem) => {
    navigator.clipboard.writeText(item.text);
    setCopiedId(item.id);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Download handler for DP
  const handleDownload = async (item: SearchResultItem) => {
    if (!item.imageUrl) return;
    try {
      toast.loading("Preparing download...", { id: `dl-${item.id}` });
      const res = await fetch(item.imageUrl);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `biosstyle-${item.text.toLowerCase().replace(/\s+/g, "-")}-dp.webp`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
      toast.success("DP downloaded successfully!", { id: `dl-${item.id}` });
    } catch {
      window.open(item.imageUrl, "_blank");
    }
  };

  return (
    <main className="min-h-screen bg-[#070709] text-zinc-100 selection:bg-fuchsia-500 selection:text-white pt-24 sm:pt-32 pb-24">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-[140px] opacity-20 bg-gradient-to-b from-fuchsia-500/30 via-purple-500/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs font-semibold text-zinc-300 mb-4 backdrop-blur-md">
            <Search className="w-3.5 h-3.5 text-fuchsia-400" />
            <span>Universal Instagram Search</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Search Across{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
              All Pillars
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-400">
            Find the perfect bios, viral captions, aesthetic usernames, and HD DP images instantly.
          </p>
        </div>

        {/* Search Input Bar */}
        <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search keywords (e.g., attitude, aesthetic, saree, cute, king, sad)..."
            className="w-full pl-12 pr-28 py-4 rounded-2xl bg-white/[0.05] border border-white/[0.12] text-sm sm:text-base text-white placeholder-zinc-500 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 backdrop-blur-2xl transition-all shadow-xl"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                router.push("/search");
              }}
              className="absolute right-20 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 px-4 py-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:from-fuchsia-600 hover:to-purple-700 text-white font-bold text-xs shadow-md transition-all"
          >
            Search
          </button>
        </form>

        {/* Popular Tags Suggestion */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10 max-w-3xl mx-auto">
          <span className="text-xs text-zinc-400 font-medium">Trending:</span>
          {POPULAR_QUERIES.map((tag) => (
            <button
              key={tag}
              onClick={() => handleQuickTagClick(tag)}
              className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-all"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Filter Tabs (All, Bios, Captions, Usernames, DPs) */}
        {query && (
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {[
              { id: "all", label: "All Results", count: counts.all },
              { id: "bio", label: "Bios", count: counts.bio },
              { id: "caption", label: "Captions", count: counts.caption },
              { id: "username", label: "Usernames", count: counts.username },
              { id: "dp", label: "DP Photos", count: counts.dp },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5",
                  activeTab === tab.id
                    ? "bg-white text-black shadow-lg"
                    : "bg-white/[0.04] text-zinc-400 border border-white/[0.06] hover:bg-white/[0.08] hover:text-white"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.2 rounded-full",
                    activeTab === tab.id
                      ? "bg-black/10 text-black font-bold"
                      : "bg-white/[0.08] text-zinc-400"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Search Results Display */}
        {query ? (
          filteredResults.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-3xl bg-white/[0.02] border border-white/[0.06]">
              <Search className="w-12 h-12 text-zinc-500 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-1">No matching results found</h3>
              <p className="text-sm text-zinc-400 mb-6">
                Try searching for a broader term like &quot;attitude&quot;, &quot;aesthetic&quot;,
                &quot;girl&quot;, or &quot;boy&quot;
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {POPULAR_QUERIES.slice(0, 4).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleQuickTagClick(tag)}
                    className="px-3.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-white transition-all"
                  >
                    Search &quot;{tag}&quot;
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {filteredResults.map((item) => {
                const Icon = pillarIcons[item.type];
                const colorClass = pillarColors[item.type];
                const isCopied = copiedId === item.id;

                if (item.type === "dp" && item.imageUrl) {
                  return (
                    <div
                      key={item.id}
                      className="group relative flex gap-4 p-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md hover:border-pink-500/40 transition-all hover:-translate-y-0.5"
                    >
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-zinc-900">
                        <Image
                          src={item.imageUrl}
                          alt={item.text}
                          fill
                          sizes="112px"
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span
                              className={cn(
                                "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border",
                                colorClass
                              )}
                            >
                              DP Photo
                            </span>
                            <span className="text-xs text-zinc-400">{item.category}</span>
                          </div>
                          <h4 className="font-bold text-sm text-white line-clamp-1">{item.text}</h4>
                        </div>

                        <div className="flex items-center gap-2 pt-2">
                          <button
                            onClick={() => handleDownload(item)}
                            className="px-3 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-pink-500/20"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Save HD</span>
                          </button>
                          <Link
                            href={item.href}
                            className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-zinc-300 hover:text-white text-xs font-semibold flex items-center gap-1 transition-all"
                          >
                            <span>View Gallery</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="group relative flex flex-col justify-between p-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md hover:border-fuchsia-500/40 hover:bg-white/[0.03] transition-all hover:-translate-y-0.5"
                  >
                    <div>
                      {/* Header Badge & Category */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={cn(
                              "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border flex items-center gap-1",
                              colorClass
                            )}
                          >
                            <Icon className="w-3 h-3" />
                            <span>{item.type}</span>
                          </span>
                          <span className="text-xs text-zinc-400 font-medium">{item.category}</span>
                        </div>

                        <Link
                          href={item.href}
                          className="text-zinc-400 hover:text-fuchsia-300 text-xs flex items-center gap-0.5 font-medium transition-colors"
                          title="View Full Collection"
                        >
                          <span>Full Page</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>

                      {/* Main Text Content */}
                      <p
                        className={cn(
                          "leading-relaxed transition-colors text-white select-text mb-2",
                          item.type === "username"
                            ? "font-mono font-bold text-base text-fuchsia-300"
                            : "font-sans text-sm sm:text-base text-zinc-200"
                        )}
                      >
                        {item.text}
                      </p>

                      {/* Meaning / Translation */}
                      {(item.meaning || item.translation) && (
                        <p className="text-xs text-zinc-400 italic mb-2">
                          {item.meaning || `— ${item.translation}`}
                        </p>
                      )}
                    </div>

                    {/* Footer Copy CTA */}
                    <div className="pt-3 border-t border-white/[0.04] flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1">
                        {item.tags?.slice(0, 3).map((t, i) => (
                          <span key={i} className="text-[11px] text-zinc-400">
                            #{t}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => handleCopy(item)}
                        className={cn(
                          "px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md",
                          isCopied
                            ? "bg-emerald-500 text-white"
                            : "bg-white/[0.08] hover:bg-white/20 text-white"
                        )}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : (
          /* Empty Search / Prompt Guide */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              {
                title: "Instagram Bios",
                desc: "Attitude, VIP, Hindi Shayari, Cute & Cool bios",
                icon: Sparkles,
                href: "/bios",
                color: "from-fuchsia-500/20 to-purple-500/5",
              },
              {
                title: "Trending Captions",
                desc: "Aesthetic, Saree, Couple, Nature & Hashtags",
                icon: Quote,
                href: "/captions",
                color: "from-cyan-500/20 to-blue-500/5",
              },
              {
                title: "Aesthetic Usernames",
                desc: "Unique, Attitude, Stylish & Rare handles",
                icon: Users,
                href: "/usernames",
                color: "from-purple-500/20 to-pink-500/5",
              },
              {
                title: "HD DP Gallery",
                desc: "Aesthetic, Cute, Couple, Hijab & Love DPs",
                icon: ImageIcon,
                href: "/dp",
                color: "from-pink-500/20 to-rose-500/5",
              },
            ].map((pillar, i) => {
              const PillarIcon = pillar.icon;
              return (
                <Link
                  key={i}
                  href={pillar.href}
                  className={cn(
                    "p-6 rounded-2xl border border-white/[0.08] bg-gradient-to-b backdrop-blur-md hover:border-white/20 hover:-translate-y-1 transition-all",
                    pillar.color
                  )}
                >
                  <PillarIcon className="w-6 h-6 text-white mb-3" />
                  <h3 className="font-bold text-base text-white mb-1">{pillar.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">{pillar.desc}</p>
                  <span className="text-xs font-semibold text-fuchsia-400 flex items-center gap-1 group-hover:underline">
                    <span>Browse Collection</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
