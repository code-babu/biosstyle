import { tokens } from "./token";


export interface TipCardProps { icon: string; title: string; desc: string }
export default function TipCard({ icon, title, desc }: TipCardProps) {
    return (
        <div style={{ background: tokens.card, border: `1px solid ${tokens.cardBorder}`, borderRadius: "1rem", padding: "1.3rem 1.4rem" }}>
            <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{icon}</div>
            <h3 style={{ color: tokens.headText, fontSize: "0.94rem", fontWeight: 700, margin: "0 0 0.4rem", fontFamily: tokens.displayFont }}>{title}</h3>
            <p style={{ color: tokens.mutedText, fontSize: "0.83rem", lineHeight: 1.65, margin: 0, fontFamily: tokens.bodyFont }}>{desc}</p>
        </div>
    );
}
