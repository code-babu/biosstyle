import React from "react";
import { Sparkles, ArrowDown, CheckCircle } from "lucide-react";
import { cn, formatTextWithLinks } from "@/lib/utils";
import type { StatItem, AccentColor } from "@/types/content";

interface PageHeroProps {
  badge: string;
  titlePrimary: string;
  titleSecondary?: string;
  subheading: string;
  stats?: StatItem[];
  accent?: AccentColor;
  ctaAnchor?: string;
  ctaLabel?: string;
}

const badgeAccentStyles: Record<
  AccentColor,
  { border: string; bg: string; dot: string; text: string; shadow: string }
> = {
  pink: {
    border: "border-fuchsia-500/30",
    bg: "bg-fuchsia-500/10",
    dot: "bg-fuchsia-400",
    text: "text-fuchsia-300",
    shadow: "from-[#ff4fd8] to-[#8b5cf6]",
  },
  purple: {
    border: "border-purple-500/30",
    bg: "bg-purple-500/10",
    dot: "bg-purple-400",
    text: "text-purple-300",
    shadow: "from-[#8b5cf6] to-[#06b6d4]",
  },
  cyan: {
    border: "border-cyan-500/30",
    bg: "bg-cyan-500/10",
    dot: "bg-cyan-400",
    text: "text-cyan-300",
    shadow: "from-[#06b6d4] to-[#8b5cf6]",
  },
  mixed: {
    border: "border-fuchsia-500/30",
    bg: "bg-fuchsia-500/10",
    dot: "bg-fuchsia-400",
    text: "text-fuchsia-300",
    shadow: "from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4]",
  },
  amber: {
    border: "border-amber-500/30",
    bg: "bg-amber-500/10",
    dot: "bg-amber-400",
    text: "text-amber-300",
    shadow: "from-[#f59e0b] to-[#ec4899]",
  },
  emerald: {
    border: "border-emerald-500/30",
    bg: "bg-emerald-500/10",
    dot: "bg-emerald-400",
    text: "text-emerald-300",
    shadow: "from-[#10b981] to-[#06b6d4]",
  },
};

export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  titlePrimary,
  titleSecondary,
  subheading,
  stats = [],
  accent = "pink",
  ctaAnchor = "#collection",
  ctaLabel = "Explore Collection",
}) => {
  const styles = badgeAccentStyles[accent] || badgeAccentStyles.pink;

  return (
    <header className="relative pt-12 pb-10 text-center max-w-4xl mx-auto px-4">
      {/* Background ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-fuchsia-500/10 blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Pill Badge */}
      <div
        className={cn(
          "mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 backdrop-blur-md",
          styles.border,
          styles.bg
        )}
      >
        <span className={cn("h-2 w-2 rounded-full animate-pulse", styles.dot)} />
        <span className={cn("text-xs font-bold tracking-wide uppercase font-sans", styles.text)}>
          {badge}
        </span>
      </div>

      {/* H1 Heading */}
      <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-5">
        <span className="text-gradient-neon">{titlePrimary}</span>
        {titleSecondary && (
          <>
            <br />
            <span className="text-white">{titleSecondary}</span>
          </>
        )}
      </h1>

      {/* Subheading */}
      <p className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-8">
        {formatTextWithLinks(subheading)}
      </p>

      {/* Stats row */}
      {stats.length > 0 && (
        <div className="mx-auto mb-8 flex max-w-md items-center justify-around gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-6 py-4 backdrop-blur-md shadow-lg">
          {stats.map((stat, i) => (
            <div key={stat.label || i} className="text-center">
              <div className="font-display text-xl sm:text-2xl font-black text-white">
                {stat.value}
              </div>
              <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Curation & Last Updated E-E-A-T Signal */}
      <div className="mx-auto mb-6 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-zinc-300 font-medium">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          Updated: October 2026
        </span>
        <span className="hidden sm:inline text-zinc-600">•</span>
        <span>Curated & Tested by BiosStyle Editorial Team</span>
      </div>

      {/* Quick Jump CTA */}
      {ctaAnchor && (
        <div className="flex items-center justify-center">
          <a
            href={ctaAnchor}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl bg-gradient-to-r px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:scale-105 active:scale-95",
              styles.shadow
            )}
          >
            <Sparkles className="w-4 h-4" />
            <span>{ctaLabel}</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      )}
    </header>
  );
};
