import React from "react";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import type { RelatedPage, AccentColor } from "@/types/content";
import { cn } from "@/lib/utils";

interface RelatedPagesGridProps {
  relatedPages: RelatedPage[];
  title?: string;
  subtitle?: string;
  accent?: AccentColor;
  className?: string;
}

export const RelatedPagesGrid: React.FC<RelatedPagesGridProps> = ({
  relatedPages,
  title = "Explore Related Collections",
  subtitle = "Discover more stylish bios, trending captions, and aesthetic profile ideas.",
  className,
}) => {
  if (!relatedPages || relatedPages.length === 0) return null;

  return (
    <section
      aria-labelledby="related-heading"
      className={cn("py-12 max-w-5xl mx-auto px-4", className)}
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300 mb-3">
          <Compass className="w-3.5 h-3.5" />
          <span>More Collections</span>
        </div>
        <h2
          id="related-heading"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2"
        >
          {title}
        </h2>
        {subtitle && <p className="text-sm text-zinc-400 max-w-lg mx-auto">{subtitle}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {relatedPages.map((page, index) => (
          <Link
            key={page.href || index}
            href={page.href}
            className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-500/30 hover:shadow-[0_0_30px_rgba(255,79,216,0.15)]"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl" aria-hidden="true">
                  {page.emoji || "✨"}
                </span>
                {page.badge && (
                  <span className="rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-2 py-0.5 text-[10px] font-bold text-fuchsia-300 uppercase tracking-wider">
                    {page.badge}
                  </span>
                )}
              </div>
              <h3 className="font-display text-base font-bold text-white group-hover:text-fuchsia-300 transition-colors mb-1.5">
                {page.title}
              </h3>
              {page.description && (
                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                  {page.description}
                </p>
              )}
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-fuchsia-400 group-hover:text-fuchsia-300 transition-colors">
              <span>View Collection</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
