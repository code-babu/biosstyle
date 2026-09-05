import React from "react";
import { Table, Sparkles } from "lucide-react";
import type { ComparisonTableData, AccentColor } from "@/types/content";
import { cn } from "@/lib/utils";

interface ComparisonTableProps {
  data: ComparisonTableData;
  accent?: AccentColor;
  className?: string;
}

const accentHeaderMap: Record<AccentColor, string> = {
  pink: "bg-pink-500/10 text-pink-300 border-pink-500/20",
  purple: "bg-purple-500/10 text-purple-300 border-purple-500/20",
  cyan: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
  mixed: "bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/20",
  amber: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  emerald: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
};

export const ComparisonTable: React.FC<ComparisonTableProps> = ({
  data,
  accent = "mixed",
  className,
}) => {
  if (!data || !data.rows || data.rows.length === 0) return null;

  return (
    <section
      aria-labelledby="comparison-table-heading"
      className={cn("my-12 max-w-5xl mx-auto px-4", className)}
    >
      <div className="text-center mb-6">
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold mb-3",
            accentHeaderMap[accent]
          )}
        >
          <Table className="w-3.5 h-3.5" />
          <span>{data.badge || "Quick Reference & Comparison"}</span>
        </div>
        <h2
          id="comparison-table-heading"
          className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white mb-2"
        >
          {data.title}
        </h2>
        {data.subtitle && (
          <p className="text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">{data.subtitle}</p>
        )}
      </div>

      <div className="relative rounded-2xl border border-white/[0.08] bg-zinc-950/60 backdrop-blur-xl overflow-hidden shadow-2xl shadow-black/40">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-zinc-900">
          <table className="w-full text-left text-sm border-collapse min-w-[580px]">
            <caption className="sr-only">{data.title}</caption>
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.04]">
                {data.columns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className={cn(
                      "px-4 py-3.5 font-semibold text-xs uppercase tracking-wider text-zinc-300",
                      col.align === "center" && "text-center",
                      col.align === "right" && "text-right"
                    )}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {data.rows.map((row, idx) => (
                <tr key={idx} className="transition-colors hover:bg-white/[0.03] group">
                  {data.columns.map((col, cIdx) => (
                    <td
                      key={col.key}
                      className={cn(
                        "px-4 py-3.5 text-zinc-300 leading-normal",
                        cIdx === 0 &&
                          "font-medium text-white group-hover:text-fuchsia-300 transition-colors",
                        col.align === "center" && "text-center",
                        col.align === "right" && "text-right"
                      )}
                    >
                      {row[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-2 bg-white/[0.02] border-t border-white/[0.05] text-[11px] text-zinc-500 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-fuchsia-400" />
            <span>Updated for 2026 profile standards</span>
          </span>
          <span className="hidden sm:inline">Swipe horizontally on mobile to view full table</span>
        </div>
      </div>
    </section>
  );
};
