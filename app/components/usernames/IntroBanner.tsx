import { tokens } from "./token";

export default function IntroBanner({ h2, p1, p2, accent }: { h2: string; p1: string; p2: string; accent: string }) {
  return (
    <div style={{ background: tokens.card, border: `1px solid ${tokens.cardBorder}`, borderRadius: "1.25rem", padding: "1.9rem 2.1rem" }}>
      <h2 style={{ fontFamily: tokens.displayFont, fontSize: "1.25rem", fontWeight: 800, margin: "0 0 0.8rem", color: tokens.headText }}>{h2}</h2>
      <p style={{ color: tokens.mutedText, lineHeight: 1.78, fontSize: "0.93rem", margin: "0 0 0.75rem", fontFamily: tokens.bodyFont }} dangerouslySetInnerHTML={{ __html: p1 }} />
      <p style={{ color: tokens.mutedText, lineHeight: 1.78, fontSize: "0.93rem", margin: 0, fontFamily: tokens.bodyFont }} dangerouslySetInnerHTML={{ __html: p2 }} />
    </div>
  );
}
