import CopyButton from "@/components/usernames/CopyButton";
import { tokens } from "./token";

export interface UsernameCardProps {
    username: string;
    meaning?: string;
    tags?: string[];
    accent: string;
}
export default function UsernameCard({ username, meaning, tags, accent }: UsernameCardProps) {
    return (
        <div
            style={{
                background: tokens.card, border: `1px solid ${tokens.cardBorder}`,
                borderRadius: "0.9rem", padding: "0.85rem 1rem",
                display: "flex", flexDirection: "column", gap: "0.35rem",
                marginBottom: "0.55rem", transition: "border-color 0.2s, background 0.2s",
            }}
            onMouseEnter={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = tokens.cardHoverBorder(accent); el.style.background = tokens.cardHoverBg(accent); }}
            onMouseLeave={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = tokens.cardBorder; el.style.background = tokens.card; }}
        >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
                <span style={{ color: "#fff", fontSize: "0.97rem", fontWeight: 700, fontFamily: tokens.bodyFont, letterSpacing: "0.01em" }}>
                    @{username}
                </span>
                <CopyButton text={`@${username}`} accent={accent} />
            </div>
            {meaning && (
                <p style={{ color: tokens.mutedText, fontSize: "0.79rem", margin: 0, lineHeight: 1.5, fontFamily: tokens.bodyFont }}>{meaning}</p>
            )}
            {tags && tags.length > 0 && (
                <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap", marginTop: "0.1rem" }}>
                    {tags.map((tag) => (
                        <span key={tag} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "999px", color: tokens.dimText, fontSize: "0.63rem", fontWeight: 600, letterSpacing: "0.04em", padding: "2px 8px", fontFamily: tokens.bodyFont }}>
                            {tag}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}
