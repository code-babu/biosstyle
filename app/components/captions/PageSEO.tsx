"use client";

import { ReactNode } from "react";

interface SEOSection {
  title: string;
  content: string | ReactNode;
}

interface PageSEOProps {
  sections: SEOSection[];
  backgroundColor?: string;
}

export function PageSEO({
  sections,
  backgroundColor = "rgba(255,255,255,0.025)",
}: PageSEOProps) {
  if (sections.length === 0) return null;

  return (
    <section
      style={{
        maxWidth: "820px",
        margin: "0 auto 4.5rem",
        padding: "0 1.25rem",
      }}
    >
      <div
        style={{
          background: backgroundColor,
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "1.35rem",
          padding: "2rem 2.25rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        {sections.map((section, i) => (
          <div key={i}>
            <h2
              style={{
                fontFamily: "'Outfit', system-ui, sans-serif",
                fontSize: "1.15rem",
                fontWeight: 800,
                margin: "0 0 0.65rem",
                color: "#e0e0f8",
              }}
            >
              {section.title}
            </h2>
            {typeof section.content === "string" ? (
              <p
                style={{
                  color: "#80809a",
                  lineHeight: 1.78,
                  margin: 0,
                  fontSize: "0.91rem",
                }}
              >
                {section.content}
              </p>
            ) : (
              <div style={{ color: "#80809a", lineHeight: 1.78, fontSize: "0.91rem" }}>
                {section.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
