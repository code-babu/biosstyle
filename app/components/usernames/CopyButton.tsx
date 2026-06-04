'use client';
import { useState } from "react";
import { tokens } from "./token";
export default function CopyButton({ text, accent }: { text: string; accent: string }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };
    return (
        <button onClick={copy} aria-label="Copy username"
            style={{
                background: copied ? `${accent}cc` : "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: "0.5rem",
                color: copied ? "#fff" : "#9090b0",
                cursor: "pointer", fontSize: "0.7rem", fontWeight: 600,
                letterSpacing: "0.04em", padding: "3px 11px",
                transition: "all 0.2s", whiteSpace: "nowrap", flexShrink: 0,
                fontFamily: tokens.bodyFont,
            }}>
            {copied ? "✓ Copied" : "Copy"}
        </button>
    );
}