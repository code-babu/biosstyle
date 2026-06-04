import { tokens } from "./token";

export interface RelatedPageItem { href: string; title: string; emoji: string; description: string; }



export default function RelatedGrid({ pages, accent }: { pages: RelatedPageItem[]; accent: string }) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.7rem" }}>
            {pages.map((page) => (
                <a key={page.href} href={page.href}
                    style={{ background: tokens.card, border: `1px solid ${tokens.cardBorder}`, borderRadius: "1rem", display: "block", padding: "1.1rem 1.2rem", textDecoration: "none", transition: "border-color 0.2s, background 0.2s" }}
                    onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = tokens.cardHoverBorder(accent); el.style.background = tokens.cardHoverBg(accent); }}
                    onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = tokens.cardBorder; el.style.background = tokens.card; }}>
                    <div style={{ fontSize: "1.4rem", marginBottom: "0.3rem" }}>{page.emoji}</div>
                    <div style={{ color: tokens.softText, fontSize: "0.87rem", fontWeight: 700, marginBottom: "0.2rem", fontFamily: tokens.displayFont }}>{page.title}</div>
                    <div style={{ color: tokens.mutedText, fontSize: "0.76rem", marginBottom: "0.35rem", fontFamily: tokens.bodyFont }}>{page.description}</div>
                </a>
            ))}
        </div>
    );
}