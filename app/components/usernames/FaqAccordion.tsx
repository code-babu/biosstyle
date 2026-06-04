'use client';
import { useState } from "react";
import { tokens } from "./token";


export interface FaqItem { q: string; a: string }

export default function FaqAccordion({ faqs, accent }: { faqs: FaqItem[]; accent: string }) {
    const [open, setOpen] = useState<number | null>(null);
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
            {faqs.map((faq, i) => (
                <div key={i} style={{ background: tokens.card, border: `1px solid ${open === i ? `${accent}44` : tokens.cardBorder}`, borderRadius: "0.95rem", overflow: "hidden", transition: "border-color 0.2s" }}>
                    <button onClick={() => setOpen(open === i ? null : i)}
                        style={{ background: "transparent", border: "none", color: tokens.softText, cursor: "pointer", display: "flex", fontSize: "0.89rem", fontWeight: 700, justifyContent: "space-between", padding: "1.05rem 1.3rem", textAlign: "left", width: "100%", alignItems: "center", gap: "0.75rem", fontFamily: tokens.bodyFont }}>
                        <span>{faq.q}</span>
                        <span style={{ color: accent, fontSize: "1.1rem", flexShrink: 0, transform: open === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                    </button>
                    {open === i && (
                        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", color: tokens.mutedText, fontSize: "0.86rem", lineHeight: 1.78, padding: "0.95rem 1.3rem 1.1rem", fontFamily: tokens.bodyFont }}>{faq.a}</div>
                    )}
                </div>
            ))}
        </div>
    );
}