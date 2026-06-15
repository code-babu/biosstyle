"use client";

import { useState, type CSSProperties } from "react";

interface CopyButtonProps {
  text: string;
  label?: string;
  successLabel?: string;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
  onCopied?: () => void;
}

export function CopyButton({
  text,
  label = "Copy",
  successLabel = "✓ Copied",
  ariaLabel,
  className,
  style,
  onCopied,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onCopied?.();
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.warn("Copy failed", error);
    }
  };

  return (
    <button
      type="button"
      aria-label={ariaLabel ?? `${label} caption`}
      onClick={handleCopy}
      className={className}
      style={{
        borderRadius: 999,
        border: "1px solid rgba(255,255,255,0.12)",
        background: copied ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
        color: copied ? "#fff" : "rgba(255,255,255,0.7)",
        padding: "0.55rem 1rem",
        fontSize: 12,
        fontWeight: 700,
        cursor: "pointer",
        transition: "all 0.2s ease",
        ...style,
      }}
    >
      {copied ? successLabel : label}
    </button>
  );
}
