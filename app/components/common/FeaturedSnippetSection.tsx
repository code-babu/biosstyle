import React from "react";
import { HelpCircle, CheckCircle2 } from "lucide-react";
import type { FeaturedSnippetItem, AccentColor } from "@/types/content";
import { cn } from "@/lib/utils";

interface FeaturedSnippetSectionProps {
  items: FeaturedSnippetItem[];
  accent?: AccentColor;
  className?: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
}

const accentBadgeMap: Record<AccentColor, string> = {
  pink: "bg-pink-500/10 text-pink-300 border-pink-500/20",
  purple: "bg-purple-500/10 text-purple-300 border-purple-500/20",
  cyan: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
  mixed: "bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/20",
  amber: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  emerald: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
};

export const FeaturedSnippetSection: React.FC<FeaturedSnippetSectionProps> = ({
  items,
  accent = "mixed",
  className,
  sectionTitle = "Quick Answers & Profile Guidelines",
  sectionSubtitle = "Direct answers to common questions for instant copy and setup.",
}) => {
  if (!items || items.length === 0) return null;

  return (
    <section
      aria-label="Direct Answers and Profile Guidelines"
      className={cn("my-12 max-w-5xl mx-auto px-4", className)}
    >
      <div className="text-center mb-8">
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold mb-3",
            accentBadgeMap[accent]
          )}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Google Search Direct Answers</span>
        </div>
        <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white mb-2">
          {sectionTitle}
        </h2>
        {sectionSubtitle && (
          <p className="text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            {sectionSubtitle}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, idx) => (
          <article
            key={idx}
            className="rounded-2xl border border-white/[0.08] bg-zinc-950/60 p-6 backdrop-blur-xl transition-all duration-300 hover:border-white/[0.15] shadow-lg shadow-black/30"
          >
            {/* Semantic H2 for Position 0 extraction */}
            <h2 className="font-display text-base sm:text-lg font-bold text-white mb-3 flex items-start gap-2.5">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 text-xs font-bold flex items-center justify-center mt-0.5">
                {idx + 1}
              </span>
              <span>{item.question}</span>
            </h2>

            {/* Direct 40-50 word answer block */}
            <p className="text-sm text-zinc-300 leading-relaxed mb-4">{item.directAnswer}</p>

            {item.keyPoints && item.keyPoints.length > 0 && (
              <ul className="space-y-2 pt-3 border-t border-white/[0.06]">
                {item.keyPoints.map((point, pIdx) => (
                  <li
                    key={pIdx}
                    className="flex items-start gap-2 text-xs text-zinc-400 leading-normal"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};
