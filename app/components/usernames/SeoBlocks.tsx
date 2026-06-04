import { tokens } from "./token";

export interface SeoBlockItem { h2: string; body: string | string[] }
export default function SeoBlocks({ blocks, accent }: { blocks: SeoBlockItem[]; accent: string }) {
    return (
        <div style={{ background: tokens.card, border: `1px solid ${tokens.cardBorder}`, borderRadius: "1.35rem", padding: "2rem 2.25rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {blocks.map((block, i) => (
                <div key={i}>
                    <h2 style={{ fontFamily: tokens.displayFont, fontSize: "1.22rem", fontWeight: 800, margin: "0 0 0.65rem", color: tokens.headText }}>{block.h2}</h2>
                    {Array.isArray(block.body) ? (
                        <ul style={{ color: tokens.mutedText, lineHeight: 1.85, margin: 0, paddingLeft: "1.15rem", fontSize: "0.91rem", fontFamily: tokens.bodyFont }}>
                            {block.body.map((item, j) => <li key={j} dangerouslySetInnerHTML={{ __html: item }} />)}
                        </ul>
                    ) : (
                        <p style={{ color: tokens.mutedText, lineHeight: 1.78, margin: 0, fontSize: "0.91rem", fontFamily: tokens.bodyFont }} dangerouslySetInnerHTML={{ __html: block.body }} />
                    )}
                </div>
            ))}
        </div>
    );
}