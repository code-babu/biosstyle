"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

interface UsernameCopyItemProps {
  handle: string;
  badge?: string;
}

export function UsernameQuickCopyItem({ handle, badge }: UsernameCopyItemProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(handle);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div className="flex items-center justify-between p-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.18] transition-all duration-200">
      <div>
        {badge && (
          <span className="text-[11px] font-medium text-fuchsia-400 block mb-1">{badge}</span>
        )}
        <span className="text-sm font-semibold text-white font-mono">{handle}</span>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Copied" : "Copy Username"}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 ${
          copied
            ? "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40"
            : "bg-white/[0.04] text-white/70 border-white/10 hover:bg-white/[0.1] hover:text-white"
        }`}
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
