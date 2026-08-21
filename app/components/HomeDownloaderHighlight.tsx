"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Download,
  Sparkles,
  Video,
  Film,
  Image as ImageIcon,
  Music,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";

const TOOLS_TABS = [
  {
    id: "reel",
    name: "Reel Downloader",
    icon: Film,
    href: "/tools/instagram-reel-downloader",
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    id: "video",
    name: "Video Downloader",
    icon: Video,
    href: "/tools/instagram-video-downloader",
    color: "from-purple-500 to-indigo-500",
  },
  {
    id: "photo",
    name: "Photo Downloader",
    icon: ImageIcon,
    href: "/tools/instagram-photo-downloader",
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "audio",
    name: "Audio & MP3",
    icon: Music,
    href: "/tools/instagram-audio-downloader",
    color: "from-cyan-500 to-blue-500",
  },
];

export const HomeDownloaderHighlight: React.FC = () => {
  const router = useRouter();
  const [inputUrl, setInputUrl] = useState("");
  const [activeTab, setActiveTab] = useState("reel");

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      // Direct user to reel downloader with pre-filled url parameter if provided
      const currentTab = TOOLS_TABS.find((t) => t.id === activeTab) || TOOLS_TABS[0];
      router.push(`${currentTab.href}?url=${encodeURIComponent(inputUrl.trim())}`);
    } else {
      const currentTab = TOOLS_TABS.find((t) => t.id === activeTab) || TOOLS_TABS[0];
      router.push(currentTab.href);
    }
  };

  return (
    <section className="relative py-12 sm:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-white/[0.15] bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-transparent p-6 sm:p-10 lg:p-12 backdrop-blur-2xl shadow-2xl shadow-fuchsia-950/30 overflow-hidden"
        >
          {/* Ambient luminous glow backgrounds */}
          <div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-fuchsia-500/25 via-purple-500/20 to-cyan-500/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-tr from-cyan-500/20 via-pink-500/15 to-transparent blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content (7 Cols) */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3.5 py-1.5 text-xs font-bold text-fuchsia-300 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-fuchsia-400 animate-pulse" />
                <span>NEW CREATOR UTILITY</span>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Download Any <span className="text-gradient-neon">Instagram Reel & Video</span> in
                  1080p Full HD
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Fast, watermark-free downloads for Instagram Reels, Videos, Photos, Stories, and
                  Audio tracks. 100% free with unlimited saves directly to your device.
                </p>
              </div>

              {/* Quick Feature Badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs text-zinc-300">
                <span className="flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  No Watermark
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Zap className="w-4 h-4 text-amber-400" />
                  Ultra Fast HD Stream
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  Reels, Photos & Audio
                </span>
              </div>
            </div>

            {/* Right Interactive Downloader Launcher (5 Cols) */}
            <div className="lg:col-span-5 w-full">
              <div className="rounded-2xl border border-white/[0.12] bg-black/60 p-5 sm:p-6 backdrop-blur-xl shadow-xl space-y-4">
                {/* Tool Selection Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-white/[0.04] p-1.5 rounded-xl border border-white/[0.08]">
                  {TOOLS_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg text-[11px] font-semibold transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-fuchsia-500/20 to-cyan-500/20 text-white border border-fuchsia-500/40 shadow-sm"
                            : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                        }`}
                      >
                        <Icon
                          className={`w-3.5 h-3.5 mb-1 ${isActive ? "text-fuchsia-400" : ""}`}
                        />
                        <span className="truncate max-w-full">{tab.name.split(" ")[0]}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Link Input Form */}
                <form onSubmit={handleQuickSubmit} className="space-y-3">
                  <div className="relative">
                    <input
                      type="text"
                      value={inputUrl}
                      onChange={(e) => setInputUrl(e.target.value)}
                      placeholder="Paste Instagram Reel or Post link..."
                      className="w-full rounded-xl border border-white/[0.12] bg-zinc-900/90 px-4 py-3.5 text-xs sm:text-sm text-white placeholder:text-zinc-500 outline-none transition-all focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20"
                      spellCheck="false"
                      autoComplete="off"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-500/25 transition-all hover:scale-[1.02] active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Media Free</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Direct Tools Quick Navigation */}
                <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-zinc-400">
                  <span>Explore all tools:</span>
                  <Link
                    href="/tools"
                    className="text-fuchsia-300 hover:text-white inline-flex items-center gap-1 font-semibold transition-colors"
                  >
                    <span>View Tools Hub</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
