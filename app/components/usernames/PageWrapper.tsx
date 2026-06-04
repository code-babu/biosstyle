"use client";

import {  ReactNode } from "react";
import {tokens} from "./token";

// ─── Gradient helpers ─────────────────────────────────────────────────────────
export function makeGrad(a: string, b: string, c: string) {
  return `linear-gradient(135deg,${a} 0%,${b} 50%,${c} 100%)`;
}
export function makeGradText(grad: string): React.CSSProperties {
  return { background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" };
}

// ─── PageWrapper ──────────────────────────────────────────────────────────────
export default function PageWrapper({ children, ambientGlow }: { children: ReactNode; ambientGlow: string }) {
  return (
    <main style={{ minHeight: "100vh", background: tokens.bg, color: "#fff", fontFamily: tokens.bodyFont, overflowX: "hidden" }}>
      <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, background: ambientGlow }} />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </main>
  );
}

