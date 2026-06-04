import { tokens } from "./token";
export interface SectionBadgeProps {
    label: string;
    emoji?: string;
    color: string; // hex accent
}
export default function SectionBadge({ label, emoji, color }: SectionBadgeProps) {
    return (
        <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.45rem",
            background: `${color}1a`, border: `1px solid ${color}40`,
            borderRadius: "999px", padding: "5px 18px",
            fontSize: "0.74rem", fontWeight: 700, color, letterSpacing: "0.07em",
            marginBottom: "1.4rem", textTransform: "uppercase",
            fontFamily: tokens.bodyFont,
        }}>
            {emoji && <span>{emoji}</span>}
            {label}
        </div>
    );
}
