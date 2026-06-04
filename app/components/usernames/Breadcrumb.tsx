import { tokens } from "./token";
export interface BreadcrumbItem { label: string; href?: string }
export default function Breadcrumb({ items, accent }: { items: BreadcrumbItem[]; accent: string }) {
    return (
        <nav style={{ maxWidth: "980px", margin: "0 auto", padding: "1.25rem 1.25rem 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.77rem", color: tokens.dimText, fontFamily: tokens.bodyFont }}>
                {items.map((item, i) => (
                    <span key={i} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        {i > 0 && <span>›</span>}
                        {item.href ? (
                            <a href={item.href} style={{ color: tokens.dimText, textDecoration: "none" }}>{item.label}</a>
                        ) : (
                            <span style={{ color: accent }}>{item.label}</span>
                        )}
                    </span>
                ))}
            </div>
        </nav>
    );
}
