"use client";

import Link from "next/link";

interface RelatedLink {
  href: string;
  label: string;
  emoji: string;
}

interface RelatedLinksProps {
  title: string;
  links: RelatedLink[];
  accentColor?: string;
}

export function RelatedLinks({
  title,
  links,
  accentColor = "#8b5cf6",
}: RelatedLinksProps) {
  if (links.length === 0) return null;

  return (
    <section style={{
      maxWidth: "820px",
      margin: "0 auto 3rem",
      padding: "0 1.25rem",
    }}>
      <h2 style={{
        fontFamily: "'Outfit', system-ui, sans-serif",
        fontSize: "1.3rem",
        fontWeight: 800,
        color: "#e0e0f8",
        margin: "0 0 1.2rem",
      }}>
        {title}
      </h2>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0.65rem",
      }}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.6rem 1rem",
              borderRadius: "999px",
              background: `${accentColor}15`,
              border: `1px solid ${accentColor}3d`,
              color: "#f0f0f8",
              fontSize: "0.85rem",
              fontWeight: 600,
              textDecoration: "none",
              transition: "all 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = `${accentColor}25`;
              el.style.borderColor = `${accentColor}5d`;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = `${accentColor}15`;
              el.style.borderColor = `${accentColor}3d`;
            }}
          >
            <span>{link.emoji}</span>
            <span>{link.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
