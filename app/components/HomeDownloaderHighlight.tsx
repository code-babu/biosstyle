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
    buttonText: "Download Reel HD Free",
    placeholder: "Paste Instagram Reel link (e.g. instagram.com/reel/...)",
  },
  {
    id: "video",
    name: "Video Downloader",
    icon: Video,
    href: "/tools/instagram-video-downloader",
    color: "from-purple-500 to-indigo-500",
    buttonText: "Download Video HD Free",
    placeholder: "Paste Instagram Video link (e.g. instagram.com/p/...)",
  },
  {
    id: "photo",
    name: "Photo Downloader",
    icon: ImageIcon,
    href: "/tools/instagram-photo-downloader",
    color: "from-pink-500 to-rose-500",
    buttonText: "Download Photo HD Free",
    placeholder: "Paste Instagram Photo or Carousel link...",
  },
  {
    id: "audio",
    name: "Audio & MP3",
    icon: Music,
    href: "/tools/instagram-audio-downloader",
    color: "from-cyan-500 to-blue-500",
    buttonText: "Extract Audio MP3 Free",
    placeholder: "Paste Instagram Reel link to save MP3 audio...",
  },
];

export const HomeDownloaderHighlight: React.FC = () => {
  const router = useRouter();
  const [inputUrl, setInputUrl] = useState("");
  const [activeTab, setActiveTab] = useState("reel");

  const currentTab = TOOLS_TABS.find((t) => t.id === activeTab) || TOOLS_TABS[0];

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      router.push(`${currentTab.href}?url=${encodeURIComponent(inputUrl.trim())}`);
    } else {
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
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3.5 py-1.5 text-xs font-semibold text-fuchsia-300 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-fuchsia-400 animate-pulse" />
                <span>New Creator Utility</span>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Download Any <span className="text-gradient-neon">Instagram Reel & Video</span> in
                  1080p Full HD
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                  Fast, watermark-free downloads for Instagram Reels, Videos, Photos, Stories, and
                  Audio tracks. 100% free with unlimited saves directly to your device.
                </p>
              </div>

              {/* Quick Feature Badges */}
              <div className="flex flex-wrap items-center justify-start gap-4 pt-1 text-xs text-zinc-300">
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
                {/* Tool Selection Tabs with crawlable links */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-white/[0.04] p-1.5 rounded-xl border border-white/[0.08]">
                  {TOOLS_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <Link
                        key={tab.id}
                        href={tab.href}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveTab(tab.id);
                        }}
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
                      </Link>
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
                      placeholder={currentTab.placeholder}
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
                    <span>{currentTab.buttonText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Direct Crawlable Tool Links for Googlebot */}
                <div className="pt-2 border-t border-white/[0.06] space-y-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-zinc-400">
                    <span className="text-zinc-500 font-medium">Quick Tools:</span>
                    <Link
                      href="/tools/instagram-reel-downloader"
                      className="hover:text-fuchsia-300 transition-colors"
                    >
                      Reel Downloader
                    </Link>
                    <Link
                      href="/tools/instagram-video-downloader"
                      className="hover:text-fuchsia-300 transition-colors"
                    >
                      Video Downloader
                    </Link>
                    <Link
                      href="/tools/instagram-photo-downloader"
                      className="hover:text-fuchsia-300 transition-colors"
                    >
                      Photo Downloader
                    </Link>
                    <Link
                      href="/tools/instagram-story-saver"
                      className="hover:text-fuchsia-300 transition-colors"
                    >
                      Story Saver
                    </Link>
                    <Link
                      href="/tools/instagram-audio-downloader"
                      className="hover:text-fuchsia-300 transition-colors"
                    >
                      Audio Extractor
                    </Link>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1">
                    <span>All creator utilities:</span>
                    <Link
                      href="/tools"
                      className="text-fuchsia-300 hover:text-white inline-flex items-center gap-1 font-semibold transition-colors"
                    >
                      <span>Explore Tools Hub</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
