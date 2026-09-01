"use client";

import React from "react";
import { CopyButton } from "./CopyButton";
import type { ContentItem, AccentColor } from "@/types/content";
import { cn } from "@/lib/utils";

interface ContentCardProps {
  item: ContentItem;
  contentType?: "bio" | "caption" | "username";
  accent?: AccentColor;
  isCopied: boolean;
  onCopy: () => void;
  className?: string;
}

const cardAccentBorders: Record<AccentColor, string> = {
  pink: "hover:border-fuchsia-500/40 hover:shadow-[0_0_30px_rgba(255,79,216,0.18)]",
  purple: "hover:border-purple-500/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.18)]",
  cyan: "hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.18)]",
  mixed: "hover:border-fuchsia-500/40 hover:shadow-[0_0_30px_rgba(255,79,216,0.18)]",
  amber: "hover:border-amber-500/40 hover:shadow-[0_0_30px_rgba(245,158,11,0.18)]",
  emerald: "hover:border-emerald-500/40 hover:shadow-[0_0_30px_rgba(16,185,129,0.18)]",
};

export const ContentCard: React.FC<ContentCardProps> = ({
  item,
  contentType = "bio",
  accent = "pink",
  isCopied,
  onCopy,
  className,
}) => {
  return (
    <article
      onClick={onCopy}
      className={cn(
        "group relative flex flex-col justify-between rounded-2xl border p-5 backdrop-blur-md transition-all duration-300 cursor-pointer select-none",
        isCopied
          ? "border-emerald-400/80 bg-emerald-500/[0.08] shadow-[0_0_35px_rgba(52,211,153,0.3)] ring-1 ring-emerald-400/60 scale-[0.99]"
          : cn(
              "border-white/[0.08] bg-white/[0.03] active:scale-[0.99]",
              cardAccentBorders[accent]
            ),
        item.isOneWord ? "text-center items-center py-7" : "",
        className
      )}
      aria-label={`Copy: ${item.text}`}
    >
      {/* Top Meta: Tags / Category / Vibe / Language */}
      <div
        className={cn(
          "flex flex-wrap items-center gap-1.5 mb-3 w-full",
          item.isOneWord ? "justify-center" : "justify-between"
        )}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {item.vibe && (
            <span className="rounded-full bg-white/[0.06] border border-white/[0.08] px-2.5 py-0.5 text-[10px] font-semibold text-zinc-300 uppercase tracking-wider">
              {item.vibe}
            </span>
          )}
          {item.language && item.language !== "English" && (
            <span className="rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 px-2 py-0.5 text-[10px] font-bold text-fuchsia-300">
              {item.language}
            </span>
          )}
          {item.isOneWord && (
            <span className="rounded-full bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300 uppercase tracking-wider">
              One Word
            </span>
          )}
        </div>

        {/* Desktop Quick Copy Trigger */}
        <div className="hidden sm:block">
          <CopyButton isCopied={isCopied} onCopy={onCopy} accent={accent} size="sm" />
        </div>
      </div>

      {/* Main Content Body */}
      <div className="my-auto py-1 w-full">
        <p
          className={cn(
            "leading-relaxed transition-colors group-hover:text-white select-text",
            item.isOneWord
              ? "font-display text-2xl sm:text-3xl font-extrabold text-gradient-neon my-2"
              : contentType === "username"
                ? "font-mono text-base sm:text-lg font-bold text-zinc-100"
                : "font-sans text-sm sm:text-base text-zinc-200 whitespace-pre-line"
          )}
        >
          {item.text}
        </p>

        {/* Meaning or Translation if available */}
        {(item.meaning || item.translation) && (
          <p className="mt-2 text-xs text-zinc-400 italic">
            {contentType === "username"
              ? item.meaning || item.translation
              : `— ${item.translation}`}
          </p>
        )}
      </div>

      {/* Footer / Mobile Copy Button & Tags */}
      <div
        className={cn(
          "mt-4 pt-3 border-t border-white/[0.05] flex items-center justify-between gap-2 w-full",
          item.isOneWord ? "justify-center" : ""
        )}
      >
        <div className="flex flex-wrap items-center gap-1">
          {item.tags?.slice(0, 3).map((tag, i) => (
            <span key={i} className="text-[11px] text-zinc-400">
              #{tag.replace(/^#/, "")}
            </span>
          ))}
        </div>

        {/* Mobile / Fallback Copy Button */}
        <div className="sm:hidden">
          <CopyButton isCopied={isCopied} onCopy={onCopy} accent={accent} size="sm" />
        </div>
      </div>
    </article>
  );
};
