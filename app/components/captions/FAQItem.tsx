"use client";

import { useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export function FAQItem({ question, answer, defaultOpen = false }: FAQItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, overflow: "hidden" }}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.75rem",
          padding: "1rem 1.1rem",
          background: "transparent",
          border: "none",
          color: "#f4f4ff",
          textAlign: "left",
          cursor: "pointer",
          fontSize: "0.95rem",
          fontWeight: 700,
        }}
      >
        <span>{question}</span>
        <span style={{ transform: open ? "rotate(45deg)" : "rotate(0)", transition: "transform 0.2s" }}>+</span>
      </button>
      {open && (
        <div style={{ padding: "0 1.1rem 1rem" }}>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.62)", fontSize: "0.92rem", lineHeight: 1.7 }}>{answer}</p>
        </div>
      )}
    </div>
  );
}
