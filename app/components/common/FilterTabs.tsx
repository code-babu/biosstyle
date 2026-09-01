"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { AccentColor } from "@/types/content";

export interface TabItem {
  id: string;
  label: string;
  emoji?: string;
  count?: number;
}

interface FilterTabsProps {
  tabs: TabItem[];
  activeTab: string;
  onSelectTab: (id: string) => void;
  accent?: AccentColor;
  className?: string;
}

const tabActiveStyles: Record<AccentColor, string> = {
  pink: "bg-gradient-to-r from-[#ff4fd8] to-[#8b5cf6] text-white shadow-[0_0_20px_rgba(255,79,216,0.4)] border-transparent",
  purple:
    "bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] border-transparent",
  cyan: "bg-gradient-to-r from-[#06b6d4] to-[#8b5cf6] text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] border-transparent",
  mixed:
    "bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] text-white shadow-[0_0_20px_rgba(255,79,216,0.4)] border-transparent",
  amber:
    "bg-gradient-to-r from-[#f59e0b] to-[#ec4899] text-white shadow-[0_0_20px_rgba(245,158,11,0.4)] border-transparent",
  emerald:
    "bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] border-transparent",
};

export const FilterTabs: React.FC<FilterTabsProps> = ({
  tabs,
  activeTab,
  onSelectTab,
  accent = "pink",
  className,
}) => {
  return (
    <div className="relative w-full">
      {/* Mobile edge fade indicators for horizontal scroll hint */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-3 w-6 bg-gradient-to-r from-background via-background/60 to-transparent z-10 sm:hidden" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-3 w-6 bg-gradient-to-l from-background via-background/60 to-transparent z-10 sm:hidden" />

      <div
        role="tablist"
        aria-label="Category filters"
        className={cn(
          "flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-hide no-scrollbar -mx-4 px-6 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center scroll-smooth",
          className
        )}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tab.id)}
              className={cn(
                "shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border select-none",
                isActive
                  ? tabActiveStyles[accent]
                  : "bg-white/[0.04] text-zinc-400 border-white/[0.08] hover:bg-white/[0.08] hover:text-white hover:border-white/20 active:scale-95"
              )}
            >
              {tab.emoji && <span className="text-sm">{tab.emoji}</span>}
              <span>{tab.label}</span>
              {typeof tab.count === "number" && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.2 text-[10px] font-bold",
                    isActive ? "bg-black/30 text-white" : "bg-white/10 text-zinc-400"
                  )}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
