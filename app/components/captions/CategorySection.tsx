"use client";

import { useMemo, useState } from "react";
import { CaptionCard } from "@/components/captions/CaptionCard";

interface CategorySectionProps {
  title: string;
  description: string;
  emoji?: string;
  captions: string[];
  highlight?: string;
  hoverAccent?: string;
}

export function CategorySection({
  title,
  description,
  emoji,
  captions,
  highlight,
  hoverAccent,
}: CategorySectionProps) {
  const [expanded, setExpanded] = useState(false);
  const shown = useMemo(() => (expanded ? captions : captions.slice(0, 8)), [captions, expanded]);

  return (
    <section className="category-section" style={{ marginBottom: "3rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "1rem" }}>
        {emoji && <span style={{ fontSize: "1.5rem" }}>{emoji}</span>}
        <div>
          <h2 style={{ margin: 0, fontSize: "1.35rem", fontWeight: 700, color: "#f4f4ff" }}>{title}</h2>
          <p style={{ margin: "0.35rem 0 0", fontSize: "0.9rem", color: "rgba(255,255,255,0.55)", maxWidth: "720px" }}>
            {description}
          </p>
          {highlight && <p style={{ margin: "0.5rem 0 0", fontSize: "0.8rem", color: "rgba(255,255,255,0.42)" }}>{highlight}</p>}
        </div>
      </div>

      <div style={{ display: "grid", gap: "0.8rem" }}>
        {shown.map((caption) => (
          <CaptionCard key={caption} caption={caption} hoverAccent={hoverAccent} />
        ))}
      </div>

      {captions.length > 8 && (
        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          style={{
            marginTop: "1rem",
            color: "#c4b5fd",
            fontSize: "0.92rem",
            fontWeight: 700,
            background: "transparent",
            border: "none",
            cursor: "pointer",
          }}
        >
          {expanded ? "Show less" : `Show all ${captions.length} captions`}
        </button>
      )}
    </section>
  );
}
