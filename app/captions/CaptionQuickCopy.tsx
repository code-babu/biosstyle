"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CopyItemProps {
  text: string;
  category?: string;
  emoji?: string;
  label?: string;
  desc?: string;
}

export function CaptionQuickCopyItem({ text, category, emoji }: CopyItemProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div className="flex flex-col justify-between p-5 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.18] transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        {category && (
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/[0.05] text-white/60">
            {category}
          </span>
        )}
        {emoji && <span className="text-lg">{emoji}</span>}
      </div>
      <p className="text-sm font-medium text-white/90 leading-relaxed mb-4">{text}</p>
      <div className="pt-2 border-t border-white/[0.05] flex justify-end">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied" : "Copy Caption"}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 ${
            copied
              ? "bg-[#06b6d4]/20 text-[#06b6d4] border-[#06b6d4]/40"
              : "bg-white/[0.04] text-white/70 border-white/10 hover:bg-white/[0.1] hover:text-white"
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    </div>
  );
}

export function EmojiCommentQuickCopyItem({ text, label, desc }: CopyItemProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div className="flex flex-col justify-between p-5 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.18] transition-all duration-200">
      <div>
        {label && <span className="text-xs font-semibold text-[#ff4fd8] mb-1 block">{label}</span>}
        <p className="text-base font-bold text-white mb-1.5 tracking-wide">{text}</p>
        {desc && <p className="text-xs text-white/45 mb-4">{desc}</p>}
      </div>
      <div className="pt-2 border-t border-white/[0.05] flex justify-end">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied" : "Copy Emoji"}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 ${
            copied
              ? "bg-[#ff4fd8]/20 text-[#ff4fd8] border-[#ff4fd8]/40"
              : "bg-white/[0.04] text-white/70 border-white/10 hover:bg-white/[0.1] hover:text-white"
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    </div>
  );
}
