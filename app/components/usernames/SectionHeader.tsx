import { tokens } from "./token";
export default function SectionHeader({ badge, badgeColor, h2, sub }: { badge?: string; badgeColor?: string; h2: string; sub?: string }) {
    return (
        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
            {badge && badgeColor && (
                <span style={{ display: "inline-block", background: `${badgeColor}1a`, border: `1px solid ${badgeColor}40`, borderRadius: "999px", padding: "4px 16px", fontSize: "0.72rem", fontWeight: 700, color: badgeColor, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.6rem", fontFamily: tokens.bodyFont }}>
                    {badge}
                </span>
            )}
            <h2 style={{ fontFamily: tokens.displayFont, fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)", fontWeight: 800, margin: "0 0 0.4rem", letterSpacing: "-0.015em", color: "#fff", display: "block" }}>{h2}</h2>
            {sub && <p style={{ color: tokens.dimText, fontSize: "0.87rem", margin: 0, fontFamily: tokens.bodyFont }}>{sub}</p>}
        </div>
    );
}