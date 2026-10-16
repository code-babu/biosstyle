import React from "react";
import Link from "next/link";
import { BookOpen, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolPromoBannerProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  className?: string;
}

export const ToolPromoBanner: React.FC<ToolPromoBannerProps> = ({
  title = "✨ Master Your Instagram Aesthetic with Expert Guides",
  subtitle = "Learn how to craft high-converting bios, master Instagram character limits, format line breaks, and combine aesthetic symbols effortlessly.",
  ctaText = "Explore Creator Guides",
  ctaHref = "/blog",
  className,
}) => {
  return (
    <div
      className={cn(
        "relative my-12 overflow-hidden rounded-3xl border border-fuchsia-500/30 bg-gradient-to-r from-fuchsia-950/40 via-purple-950/30 to-black p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-fuchsia-950/20",
        className
      )}
    >
      {/* Ambient background glow */}
      <div
        className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gradient-to-br from-fuchsia-500/20 via-pink-500/20 to-cyan-500/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-bold text-fuchsia-300 mb-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Profile Strategy & Guides</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed">{subtitle}</p>
        </div>

        <Link
          href={ctaHref}
          className="shrink-0 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-500/25 transition-all hover:scale-105 active:scale-95"
        >
          <BookOpen className="w-4 h-4" />
          <span>{ctaText}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
