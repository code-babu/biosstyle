"use client";

import { useState, type ReactNode } from "react";
import { CopyButton } from "@/components/captions/CopyButton";

interface CaptionCardProps {
  caption: string;
  onCopy?: () => void;
  badge?: string;
  hoverAccent?: string;
  extra?: ReactNode;
}

export function CaptionCard({ caption, onCopy, badge, hoverAccent, extra }: CaptionCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="caption-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: "0.75rem",
        padding: "0.95rem 1rem",
        borderRadius: "1rem",
        border: hovered ? `1px solid ${hoverAccent ?? "rgba(255,255,255,0.12)"}` : "1px solid rgba(255,255,255,0.08)",
        background: hovered ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.025)",
        transition: "all 0.2s ease",
        lineHeight: 1.6,
      }}
    >
      <div style={{ flex: 1 }}>
        <p style={{ margin: 0, color: "rgba(232,232,240,0.92)", fontSize: "0.93rem", lineHeight: 1.7 }}>{caption}</p>
        {badge && (
          <div style={{ marginTop: 8, fontSize: "0.7rem", color: "rgba(255,255,255,0.55)", letterSpacing: "0.06em" }}>
            {badge}
          </div>
        )}
      </div>
      <div style={{ flexShrink: 0 }}>
        <CopyButton text={caption} ariaLabel="Copy caption" />
      </div>
      {extra}
    </div>
  );
}
