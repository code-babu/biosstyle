"use client";

import { ReactNode } from "react";

interface PageBackgroundProps {
    children: ReactNode;
    accentColor1?: string;
    accentColor2?: string;
    accentColor3?: string;
    backgroundExtras?: ReactNode;
    darkMode?: boolean;
}

export function PageBackground({
    children,
    accentColor1 = "rgba(255,79,216,0.11)",
    accentColor2 = "rgba(6,182,212,0.09)",
    accentColor3 = "rgba(139,92,246,0.10)",
    backgroundExtras,
    darkMode = true,
}: PageBackgroundProps) {
    return (
        <div
            style={{
                minHeight: "100vh",
                background: darkMode ? "#0a0a0a" : "#fff",
                color: darkMode ? "#fff" : "#000",
                fontFamily: "'Manrope', system-ui, sans-serif",
                overflowX: "hidden",
            }}
        >
            {/* Ambient background */}
            <div
                aria-hidden
                style={{
                    position: "fixed",
                    inset: 0,
                    pointerEvents: "none",
                    zIndex: 0,
                    background: `radial-gradient(ellipse 70% 50% at 15% 8%, ${accentColor1} 0%, transparent 60%), radial-gradient(ellipse 60% 45% at 85% 5%, ${accentColor2} 0%, transparent 55%), radial-gradient(ellipse 55% 50% at 50% 96%, ${accentColor3} 0%, transparent 60%)`,
                }}
            />

            {/* Background extras */}
            {backgroundExtras && (
                <div style={{ position: "relative", zIndex: 0 }}>
                    {backgroundExtras}
                </div>
            )}

            {/* Content */}
            <div style={{ position: "relative", zIndex: 1 }}>
                {children}
            </div>
        </div>
    );
}
