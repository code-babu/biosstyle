"use client";

import { CaptionCard } from "@/components/captions/CaptionCard";

interface CaptionLibraryProps {
  title: string;
  subtitle?: string;
  captions: string[];
  accentColor?: string;
  badgeText?: string;
  onCopyCallback?: () => void;
}

export function CaptionLibrary({
  title,
  subtitle,
  captions,
  accentColor = "#8b5cf6",
  badgeText = "Caption Library",
  onCopyCallback,
}: CaptionLibraryProps) {
  return (
    <section
      id="caption-library"
      style={{
        maxWidth: "980px",
        margin: "0 auto 4.5rem",
        padding: "0 1.25rem",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
        <span
          style={{
            display: "inline-block",
            background: `${accentColor}1f`,
            border: `1px solid ${accentColor}47`,
            borderRadius: "999px",
            padding: "4px 16px",
            fontSize: "0.73rem",
            fontWeight: 700,
            color: accentColor,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "0.65rem",
          }}
        >
          {badgeText}
        </span>
        <h2
          style={{
            fontFamily: "'Outfit', system-ui, sans-serif",
            fontSize: "clamp(1.5rem, 3.5vw, 2.3rem)",
            fontWeight: 800,
            margin: "0 0 0.45rem",
            letterSpacing: "-0.015em",
            color: "#f0f0f8",
          }}
        >
          {title}
        </h2>
        {subtitle && (
          <p style={{ color: "#60608a", fontSize: "0.88rem", margin: 0 }}>
            {subtitle}
          </p>
        )}
      </div>

      {/* Captions Grid */}
      <div
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "1.35rem",
          padding: "1.6rem",
        }}
      >
        <div style={{ display: "grid", gap: "0.8rem" }}>
          {captions.map((caption, i) => (
            <CaptionCard
              key={i}
              caption={caption}
              onCopy={onCopyCallback}
              hoverAccent={accentColor}
            />
          ))}
        </div>

        {captions.length === 0 && (
          <div style={{
            textAlign: "center",
            padding: "2rem",
            color: "#60608a",
          }}>
            No captions found
          </div>
        )}
      </div>
    </section>
  );
}
