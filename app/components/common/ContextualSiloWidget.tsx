import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Layers } from "lucide-react";
import type { ContextualSiloSection, AccentColor } from "@/types/content";
import { cn } from "@/lib/utils";

interface ContextualSiloWidgetProps {
  data: ContextualSiloSection;
  accent?: AccentColor;
  className?: string;
}

const accentGlowMap: Record<AccentColor, string> = {
  pink: "from-pink-500/15 via-purple-500/5 to-transparent border-pink-500/30 hover:border-pink-500/50 shadow-pink-500/10",
  purple:
    "from-purple-500/15 via-cyan-500/5 to-transparent border-purple-500/30 hover:border-purple-500/50 shadow-purple-500/10",
  cyan: "from-cyan-500/15 via-blue-500/5 to-transparent border-cyan-500/30 hover:border-cyan-500/50 shadow-cyan-500/10",
  mixed:
    "from-fuchsia-500/15 via-indigo-500/5 to-transparent border-fuchsia-500/30 hover:border-fuchsia-500/50 shadow-fuchsia-500/10",
  amber:
    "from-amber-500/15 via-orange-500/5 to-transparent border-amber-500/30 hover:border-amber-500/50 shadow-amber-500/10",
  emerald:
    "from-emerald-500/15 via-teal-500/5 to-transparent border-emerald-500/30 hover:border-emerald-500/50 shadow-emerald-500/10",
};

const accentBadgeMap: Record<AccentColor, string> = {
  pink: "bg-pink-500/10 border-pink-500/20 text-pink-300",
  purple: "bg-purple-500/10 border-purple-500/20 text-purple-300",
  cyan: "bg-cyan-500/10 border-cyan-500/20 text-cyan-300",
  mixed: "bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-300",
  amber: "bg-amber-500/10 border-amber-500/20 text-amber-300",
  emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-300",
};

const accentButtonMap: Record<AccentColor, string> = {
  pink: "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 shadow-pink-500/25",
  purple:
    "bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-purple-500/25",
  cyan: "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-cyan-500/25",
  mixed: "bg-gradient-to-r from-fuchsia-500 to-cyan-500 hover:opacity-90 shadow-fuchsia-500/25",
  amber:
    "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-amber-500/25",
  emerald:
    "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-emerald-500/25",
};

export const ContextualSiloWidget: React.FC<ContextualSiloWidgetProps> = ({
  data,
  accent = "purple",
  className,
}) => {
  if (!data || !data.items || data.items.length === 0) return null;

  return (
    <section
      aria-label={data.title}
      className={cn(
        "my-12 p-6 sm:p-8 rounded-3xl border border-white/[0.12] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl shadow-2xl relative overflow-hidden",
        className
      )}
    >
      {/* Subtle Background Glow */}
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/10 blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider mb-2",
                accentBadgeMap[accent]
              )}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{data.badge || "Complete Your Profile Silo"}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-black text-foreground tracking-tight">
              {data.title}
            </h2>
            {data.description && (
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
                {data.description}
              </p>
            )}
          </div>
        </div>

        {/* Silo Teaser Cards Grid */}
        <div
          className={cn(
            "grid gap-4 sm:gap-5",
            data.items.length === 1
              ? "grid-cols-1"
              : data.items.length === 2
                ? "grid-cols-1 sm:grid-cols-2"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {data.items.map((item, idx) => (
            <Link
              key={item.href || idx}
              href={item.href}
              className={cn(
                "group relative flex flex-col justify-between p-5 rounded-2xl border bg-card/80 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                accentGlowMap[accent]
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-3xl" aria-hidden="true">
                    {item.emoji}
                  </span>
                  {item.badge && (
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider",
                        accentBadgeMap[accent]
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors mb-1.5">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-xs font-semibold text-primary">
                <span>{item.ctaText || "Explore Matching Collection"}</span>
                <span
                  className={cn(
                    "inline-flex items-center justify-center w-7 h-7 rounded-xl text-white shadow-sm transition-transform group-hover:translate-x-1",
                    accentButtonMap[accent]
                  )}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
