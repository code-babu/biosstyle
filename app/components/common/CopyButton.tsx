"use client";

import React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AccentColor } from "@/types/content";

interface CopyButtonProps {
  isCopied: boolean;
  onCopy: () => void;
  accent?: AccentColor;
  className?: string;
  size?: "sm" | "md";
  showLabel?: boolean;
}

const accentCopiedStyles: Record<AccentColor, string> = {
  pink: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40 shadow-[0_0_15px_rgba(255,79,216,0.3)]",
  purple:
    "bg-purple-500/20 text-purple-300 border-purple-500/40 shadow-[0_0_15px_rgba(139,92,246,0.3)]",
  cyan: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.3)]",
  mixed:
    "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40 shadow-[0_0_15px_rgba(255,79,216,0.3)]",
  amber:
    "bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.3)]",
  emerald:
    "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.3)]",
};

export const CopyButton: React.FC<CopyButtonProps> = ({
  isCopied,
  onCopy,
  accent = "pink",
  className,
  size = "sm",
  showLabel = true,
}) => {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onCopy();
      }}
      aria-label={isCopied ? "Copied to clipboard" : "Copy to clipboard"}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 font-semibold transition-all duration-200 cursor-pointer select-none rounded-xl border",
        size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
        isCopied
          ? accentCopiedStyles[accent]
          : "bg-white/[0.04] text-white/70 border-white/10 hover:bg-white/[0.10] hover:text-white hover:border-white/20 active:scale-95",
        className
      )}
    >
      {isCopied ? (
        <Check
          className={cn(
            size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4",
            "text-current animate-in zoom-in-50 duration-150"
          )}
        />
      ) : (
        <Copy className={cn(size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4", "text-current")} />
      )}
      {showLabel && <span>{isCopied ? "Copied" : "Copy"}</span>}
    </button>
  );
};
