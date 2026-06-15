"use client";

import { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description: string;
  badge?: {
    emoji: string;
    text: string;
  };
  stats: Array<{
    number: string;
    label: string;
  }>;
  accentColor?: string;
  gradientStart?: string;
  gradientEnd?: string;
}

export function PageHero({
  title,
  subtitle,
  description,
  badge,
  stats,
  accentColor = "#ff4fd8",
  gradientStart = "#ff4fd8",
  gradientEnd = "#06b6d4",
}: PageHeroProps) {
  return (
    <section style={{ textAlign: "center", padding: "4.5rem 1.25rem 3rem", maxWidth: "880px", margin: "0 auto" }}>
      {/* Badge */}
      {badge && (
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.45rem",
          background: `${accentColor}18`,
          border: `1px solid ${accentColor}40`,
          borderRadius: "999px",
          padding: "5px 18px",
          fontSize: "0.75rem",
          fontWeight: 700,
          color: accentColor,
          letterSpacing: "0.07em",
          marginBottom: "1.5rem",
          textTransform: "uppercase",
        }}>
          <span>{badge.emoji}</span>
          {badge.text}
        </div>
      )}

      {/* Title */}
      <h1 style={{
        fontFamily: "'Outfit', system-ui, sans-serif",
        fontSize: "clamp(2.1rem, 5.5vw, 3.8rem)",
        fontWeight: 900,
        lineHeight: 1.1,
        letterSpacing: "-0.025em",
        margin: "0 0 1.1rem",
      }}>
        <span style={{
          background: `linear-gradient(135deg,${gradientStart} 0%,${accentColor} 50%,${gradientEnd} 100%)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          {title}
        </span>
        {subtitle && (
          <>
            <br />
            <span style={{ color: "#f0f0f8" }}>{subtitle}</span>
          </>
        )}
      </h1>

      {/* Description */}
      <p style={{
        color: "#8888a8",
        fontSize: "clamp(0.92rem, 2.3vw, 1.07rem)",
        lineHeight: 1.72,
        maxWidth: "580px",
        margin: "0 auto 2rem",
      }}>
        {description}
      </p>

      {/* Stats */}
      <div style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
        {stats.map(({ number, label }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div style={{
              fontFamily: "'Outfit', system-ui, sans-serif",
              fontSize: "1.55rem",
              fontWeight: 900,
              background: `linear-gradient(135deg,${gradientStart},${accentColor},${gradientEnd})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              {number}
            </div>
            <div style={{
              color: "#60608a",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}>
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
