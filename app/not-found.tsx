"use client";

import { useEffect, useRef, useState, useCallback, type CSSProperties, type RefObject } from "react";

/* ─── Types ─── */
interface CountdownState {
    days: string;
    hours: string;
    mins: string;
    secs: string;
}

interface Star {
    x: number;
    y: number;
    r: number;
    a: number;
    speed: number;
    phase: number;
}

interface FeatureCard {
    icon: string;
    name: string;
    sub: string;
    glow: string;
}

/* ─── Constants ─── */
const LAUNCH_DAYS_FROM_NOW = 14;

const FEATURES: FeatureCard[] = [
    { icon: "💎", name: "1000+ Bios", sub: "Trending & stylish", glow: "rgba(255,79,216,0.18)" },
    { icon: "🔮", name: "AI Tools", sub: "Bio generator", glow: "rgba(139,92,246,0.18)" },
    { icon: "🌊", name: "Fonts & DP", sub: "Copy-paste ready", glow: "rgba(6,182,212,0.18)" },
];

const pad = (n: number): string => String(n).padStart(2, "0");

/* ─── Hooks ─── */
function useCountdown(targetDate: Date): CountdownState {
    const calc = useCallback((): CountdownState => {
        const diff = targetDate.getTime() - Date.now();
        if (diff <= 0) return { days: "00", hours: "00", mins: "00", secs: "00" };
        return {
            days: pad(Math.floor(diff / 86_400_000)),
            hours: pad(Math.floor((diff % 86_400_000) / 3_600_000)),
            mins: pad(Math.floor((diff % 3_600_000) / 60_000)),
            secs: pad(Math.floor((diff % 60_000) / 1_000)),
        };
    }, [targetDate]);

    const [state, setState] = useState<CountdownState>(calc);
    useEffect(() => {
        setState(calc());
        const id = setInterval(() => setState(calc()), 1_000);
        return () => clearInterval(id);
    }, [calc]);

    return state;
}

function useStarfield(canvasRef: RefObject<HTMLCanvasElement | null>) {
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animId: number;
        let stars: Star[] = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initStars();
        };

        const initStars = () => {
            stars = Array.from({ length: 200 }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 0.9 + 0.2,
                a: Math.random(),
                speed: Math.random() * 0.4 + 0.1,
                phase: Math.random() * Math.PI * 2,
            }));
        };

        const draw = (t: number) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            stars.forEach((s) => {
                s.a = 0.25 + 0.6 * Math.sin(t * s.speed * 0.001 + s.phase);
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${s.a.toFixed(2)})`;
                ctx.fill();
            });
            animId = requestAnimationFrame(draw);
        };

        window.addEventListener("resize", resize);
        resize();
        animId = requestAnimationFrame(draw);
        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animId);
        };
    }, [canvasRef]);
}

/* ─── Sub-components ─── */
function CountUnit({ value, label }: { value: string; label: string }) {
    const [prev, setPrev] = useState(value);
    const [ticking, setTicking] = useState(false);

    useEffect(() => {
        if (value !== prev) {
            setTicking(true);
            setPrev(value);
            const t = setTimeout(() => setTicking(false), 300);
            return () => clearTimeout(t);
        }
    }, [value, prev]);

    return (
        <div style={styles.countUnit}>
            <span
                style={{
                    ...styles.countNum,
                    animation: ticking ? "numTick 0.3s ease" : "none",
                }}
            >
                {value}
            </span>
            <span style={styles.countLabel}>{label}</span>
        </div>
    );
}

function FeatureCardEl({ card }: { card: FeatureCard }) {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            style={{
                ...styles.featCard,
                ...(hovered
                    ? { ...styles.featCardHover, boxShadow: `0 16px 40px ${card.glow}`, borderColor: card.glow }
                    : {}),
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <span style={styles.featIcon}>{card.icon}</span>
            <div style={styles.featName}>{card.name}</div>
            <div style={styles.featSub}>{card.sub}</div>
        </div>
    );
}

/* ─── Main Component ─── */
export default function NotFound() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [submitted, setSubmitted] = useState(false);
    const [oneSignalReady, setOneSignalReady] = useState(false);
    const [subscribing, setSubscribing] = useState(false);

    const launchDateRef = useRef<Date | null>(null);
    if (launchDateRef.current === null) {
        const d = new Date();
        d.setDate(d.getDate() + LAUNCH_DAYS_FROM_NOW);
        d.setHours(0, 0, 0, 0);
        launchDateRef.current = d;
    }
    const launchDate = launchDateRef.current!;

    useEffect(() => {
        if (typeof window === "undefined") return;

        const initOneSignal = () => {
            const OneSignal = (window as any).OneSignal || [];
            (window as any).OneSignal = OneSignal;
            OneSignal.push(() => {
                OneSignal.init({
                    appId: "8a8cc25e-829b-4e8c-b928-b45d3f833b19",
                    safari_web_id: "web.onesignal.auto.379e9ba9-232a-4433-a939-20e3e6310530",
                    notifyButton: {
                        enable: true,
                    },
                });
                setOneSignalReady(true);
            });
        };

        const win = window as any;
        win.OneSignal = win.OneSignal || [];

        if (!(win.OneSignal instanceof Array)) {
            initOneSignal();
            return;
        }

        const script = document.createElement("script");
        script.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";
        script.defer = true;
        script.onload = initOneSignal;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    useStarfield(canvasRef);
    const { days, hours, mins, secs } = useCountdown(launchDate);

    const handleSubscribe = () => {
        const OneSignal = (window as any).OneSignal;
        if (!OneSignal) return;

        setSubscribing(true);
        OneSignal.push(() => {
            if (typeof OneSignal.showSlidedownPrompt === "function") {
                OneSignal.showSlidedownPrompt();
            } else if (typeof OneSignal.registerForPushNotifications === "function") {
                OneSignal.registerForPushNotifications();
            }
            setSubmitted(true);
            setSubscribing(false);
        });
    };

    return (
        <>
            {/* Inject keyframes */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        .notfound-page, .notfound-page *, .notfound-page *::before, .notfound-page *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        @keyframes orbFloat {
          0%,100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(32px,-44px) scale(1.06); }
          66%      { transform: translate(-22px,28px) scale(0.96); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0%,100% { background-position: 0% center; }
          50%      { background-position: 100% center; }
        }
        @keyframes pulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:0.45; transform:scale(0.75); }
        }
        @keyframes scanMove {
          0%   { top: -2px; }
          100% { top: 100vh; }
        }
        @keyframes numTick {
          from { transform: translateY(-10px); opacity: 0.3; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes shakeX {
          0%,100% { transform: translateX(0); }
          20%      { transform: translateX(-6px); }
          40%      { transform: translateX(6px); }
          60%      { transform: translateX(-4px); }
          80%      { transform: translateX(4px); }
        }
        @keyframes successFade {
          from { opacity:0; transform:translateY(8px); }
          to   { opacity:1; transform:translateY(0); }
        }

        .notfound-page { min-height: 100vh; }

        .notfound-page input::placeholder { color: #55556a; }
        .notfound-page input:focus {
          border-color: rgba(139,92,246,0.55) !important;
          box-shadow: 0 0 0 3px rgba(139,92,246,0.12) !important;
          background: rgba(255,255,255,0.09) !important;
          outline: none;
        }

        .notfound-page .home-link:hover {
          color: #fff !important;
          border-color: rgba(255,255,255,0.1) !important;
        }
        .notfound-page .home-link:hover .home-arrow {
          transform: translateX(4px);
        }
        .notfound-page .home-arrow { transition: transform 0.3s; }

        .notfound-page .social-btn:hover {
          transform: translateY(-4px) !important;
          border-color: rgba(255,79,216,0.35) !important;
          box-shadow: 0 0 24px rgba(255,79,216,0.3) !important;
          color: #fff !important;
        }
        .notfound-page .notify-btn:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 0 44px rgba(255,79,216,0.5) !important;
        }
        .notfound-page .notify-btn:active { transform: translateY(0) !important; }

        .notfound-page .glass-card:hover {
          border-color: rgba(139,92,246,0.22) !important;
          box-shadow: 0 0 70px rgba(139,92,246,0.1), 0 0 130px rgba(255,79,216,0.05) !important;
        }

        @media (max-width: 520px) {
          .notfound-page .feat-row { gap: 8px !important; }
          .notfound-page .feat-card-el { padding: 14px 8px !important; }
          .notfound-page .notify-row-el { flex-direction: column !important; }
          .notfound-page .notify-btn-el { width: 100% !important; padding: 14px !important; }
          .notfound-page .glass-card-el { padding: 26px 18px !important; border-radius: 20px !important; }
          .notfound-page .hero-h1 { font-size: clamp(2.6rem, 12vw, 6rem) !important; }
        }
      `}</style>

            <div className="notfound-page" style={styles.notroot}>

                {/* ── Background layers ── */}
                <canvas ref={canvasRef} style={styles.canvas} />

                <div style={{ ...styles.orb, ...styles.orb1 }} />
                <div style={{ ...styles.orb, ...styles.orb2 }} />
                <div style={{ ...styles.orb, ...styles.orb3 }} />
                <div style={styles.gridOverlay} />
                <div style={styles.scanLine} />

                {/* ── Main content ── */}
                <main style={styles.page}>


                    {/* Hero */}
                    <h1
                        className="hero-h1"
                        style={{ ...styles.heroHeadline, animation: "fadeUp 0.8s 0.35s ease both" }}
                    >
                        <span style={styles.gradientText}>Coming</span>
                        <br />
                        <span style={{ color: "#fff" }}>Soon.</span>
                    </h1>

                    {/* Subtext */}
                    <p style={{ ...styles.subtext, animation: "fadeUp 0.8s 0.5s ease both" }}>
                        This page is{" "}
                        <em style={{ fontStyle: "normal", color: "#fff", fontWeight: 400 }}>
                            getting a glow-up
                        </em>{" "}
                        — our team is crafting something aesthetic for you. Drop your email
                        and be the first to know when it drops. ✨
                    </p>

                    {/* Glass card */}
                    <div
                        className="glass-card glass-card-el"
                        style={{ ...styles.glassCard, animation: "fadeUp 0.8s 0.65s ease both" }}
                    >
                        {/* Countdown */}
                        <p style={styles.sectionLabel}>Launching in</p>
                        <div style={styles.countdownGrid}>
                            <CountUnit value={days} label="Days" />
                            <CountUnit value={hours} label="Hours" />
                            <CountUnit value={mins} label="Mins" />
                            <CountUnit value={secs} label="Secs" />
                        </div>

                        <div style={styles.divider} />

                        {/* Notify */}
                        <p style={styles.sectionLabel}>Get notified when we launch</p>

                        {submitted ? (
                            <p style={styles.successMsg}>
                                🎉 You're subscribed! We'll notify you when we launch.
                            </p>
                        ) : (
                            <div className="notify-row-el" style={styles.notifyRow}>
                                <button
                                    className="notify-btn notify-btn-el"
                                    onClick={handleSubscribe}
                                    style={styles.notifyBtn}
                                    disabled={!oneSignalReady || subscribing}
                                >
                                    {subscribing ? "Subscribing..." : "Subscribe"}
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Feature cards */}
                    <div
                        className="feat-row"
                        style={{ ...styles.featRow, animation: "fadeUp 0.8s 0.82s ease both" }}
                    >
                        {FEATURES.map((c) => (
                            <FeatureCardEl key={c.name} card={c} />
                        ))}
                    </div>

                    {/* Back link */}
                    <div style={{ animation: "fadeUp 0.8s 0.98s ease both" }}>
                        <a href="https://www.biosstyle.com/" className="home-link" style={styles.homeLink}>
                            <span>← Back to BiosStyle</span>
                            <svg
                                className="home-arrow"
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                            >
                                <path
                                    d="M2.5 7h9M7.5 3l4 4-4 4"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </a>
                    </div>

                    {/* Social row */}
                    <div style={{ ...styles.socialRow, animation: "fadeUp 0.8s 1.1s ease both" }}>
                        {[
                            { label: "📸", title: "Instagram" },
                            { label: "𝕏", title: "Twitter/X" },
                            { label: "📌", title: "Pinterest" },
                        ].map(({ label, title }) => (
                            <a
                                key={title}
                                href="#"
                                className="social-btn"
                                title={title}
                                style={styles.socialBtn}
                            >
                                {label}
                            </a>
                        ))}
                    </div>

                </main>
            </div>
        </>
    );
}

/* ─── Styles ─── */
const styles: Record<string, CSSProperties> = {
    notroot: {
        fontFamily: "'DM Sans', sans-serif",
        background: "#0a0a0c",
        color: "#ffffff",
        minHeight: "100vh",
        overflowX: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },

    /* Background */
    canvas: {
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
    },
    orb: {
        position: "fixed",
        borderRadius: "50%",
        filter: "blur(110px)",
        opacity: 0.2,
        pointerEvents: "none",
        zIndex: 0,
        animationName: "orbFloat",
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
    },
    orb1: {
        width: 540, height: 540,
        background: "#8b5cf6",
        top: -130, left: -170,
        animationDuration: "20s",
    },
    orb2: {
        width: 420, height: 420,
        background: "#ff4fd8",
        bottom: -90, right: -110,
        animationDuration: "17s",
        animationDirection: "reverse",
    },
    orb3: {
        width: 300, height: 300,
        background: "#06b6d4",
        top: "40%", left: "55%",
        animationDuration: "24s",
    },
    gridOverlay: {
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        backgroundImage: `
      linear-gradient(rgba(139,92,246,0.045) 1px, transparent 1px),
      linear-gradient(90deg, rgba(139,92,246,0.045) 1px, transparent 1px)
    `,
        backgroundSize: "60px 60px",
        WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
    },
    scanLine: {
        position: "fixed",
        left: 0, right: 0,
        height: 2,
        background: "linear-gradient(90deg, transparent, #8b5cf6, #ff4fd8, #06b6d4, transparent)",
        opacity: 0.45,
        animationName: "scanMove",
        animationDuration: "8s",
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
        zIndex: 0,
        pointerEvents: "none",
    },

    /* Page layout */
    page: {
        position: "relative",
        zIndex: 10,
        width: "100%",
        maxWidth: 780,
        padding: "40px 24px 64px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },

    /* Logo */
    logoWrap: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 52,
    },
    logoIcon: {
        width: 40, height: 40,
        borderRadius: 11,
        background: "linear-gradient(135deg,#8b5cf6,#ff4fd8)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18,
        boxShadow: "0 0 22px rgba(139,92,246,0.45)",
    },
    logoName: {
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        fontSize: "1.15rem",
        letterSpacing: "-0.02em",
        background: "linear-gradient(90deg,#fff 40%,#a1a1b0)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
    },

    /* 404 chip */
    chip: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 16px",
        borderRadius: 100,
        background: "rgba(255,255,255,0.035)",
        border: "1px solid rgba(255,255,255,0.08)",
        fontSize: "0.7rem",
        fontWeight: 500,
        letterSpacing: "0.12em",
        color: "#a1a1b0",
        textTransform: "uppercase",
        marginBottom: 28,
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
    },
    chipDot: {
        display: "inline-block",
        width: 7, height: 7,
        borderRadius: "50%",
        background: "linear-gradient(135deg,#ff4fd8,#8b5cf6)",
        boxShadow: "0 0 8px rgba(255,79,216,0.6)",
        animationName: "pulse",
        animationDuration: "2s",
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",
    },

    /* Headline */
    heroHeadline: {
        marginTop: 20,
        fontFamily: "'Syne', sans-serif",
        fontSize: "clamp(3rem,9vw,6.2rem)",
        fontWeight: 800,
        lineHeight: 0.95,
        letterSpacing: "-0.04em",
        textAlign: "center",
        marginBottom: 28,
    },
    gradientText: {
        background: "linear-gradient(135deg,#ff4fd8 0%,#8b5cf6 45%,#06b6d4 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        backgroundSize: "200% auto",
        filter: "drop-shadow(0 0 32px rgba(139,92,246,0.45))",
        animationName: "shimmer",
        animationDuration: "4s",
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",
        display: "inline-block",
    },

    /* Subtext */
    subtext: {
        fontSize: "clamp(0.92rem,2.4vw,1.08rem)",
        fontWeight: 300,
        color: "#a1a1b0",
        textAlign: "center",
        maxWidth: 480,
        lineHeight: 1.68,
        marginBottom: 52,
    },

    /* Glass card */
    glassCard: {
        width: "100%",
        background: "rgba(255,255,255,0.035)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 28,
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        padding: "38px 34px",
        marginBottom: 20,
        position: "relative",
        overflow: "hidden",
        transition: "border-color 0.4s, box-shadow 0.4s",
    },
    sectionLabel: {
        fontSize: "0.68rem",
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: "#55556a",
        textAlign: "center",
        marginBottom: 22,
        fontWeight: 500,
    },

    /* Countdown */
    countdownGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: 14,
    },
    countUnit: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
    },
    countNum: {
        fontFamily: "'Syne', sans-serif",
        fontSize: "clamp(1.7rem,5vw,2.8rem)",
        fontWeight: 800,
        lineHeight: 1,
        background: "linear-gradient(135deg,#fff 30%,#a1a1b0)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        letterSpacing: "-0.03em",
    },
    countLabel: {
        fontSize: "0.6rem",
        fontWeight: 500,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#55556a",
    },

    divider: {
        height: 1,
        background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.08) 30%,rgba(255,255,255,0.08) 70%,transparent)",
        margin: "30px 0",
    },

    /* Notify */
    notifyRow: {
        display: "flex",
        gap: 10,
        width: "100%",
    },
    notifyInput: {
        flex: 1,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 14,
        padding: "14px 18px",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.9rem",
        color: "#fff",
        transition: "border-color 0.3s, box-shadow 0.3s, background 0.3s",
        outline: "none",
    },
    notifyBtn: {
        padding: "14px 24px",
        borderRadius: 14,
        border: "none",
        background: "linear-gradient(135deg,#ff4fd8,#8b5cf6)",
        color: "#fff",
        fontFamily: "'Syne', sans-serif",
        fontWeight: 700,
        fontSize: "0.88rem",
        letterSpacing: "0.02em",
        cursor: "pointer",
        whiteSpace: "nowrap",
        boxShadow: "0 0 26px rgba(139,92,246,0.4)",
        transition: "transform 0.2s, box-shadow 0.3s",
    },
    successMsg: {
        textAlign: "center",
        fontSize: "0.88rem",
        color: "#06b6d4",
        animationName: "successFade",
        animationDuration: "0.5s",
        animationTimingFunction: "ease",
        padding: "6px 0",
    },

    /* Feature cards */
    featRow: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 12,
        width: "100%",
        marginBottom: 24,
    },
    featCard: {
        background: "rgba(255,255,255,0.035)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 18,
        padding: "20px 14px",
        textAlign: "center",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
        cursor: "default",
    },
    featCardHover: {
        transform: "translateY(-5px)",
    },
    featIcon: {
        fontSize: "1.5rem",
        marginBottom: 8,
        display: "block",
    },
    featName: {
        fontFamily: "'Syne', sans-serif",
        fontSize: "0.78rem",
        fontWeight: 700,
        color: "#fff",
        marginBottom: 3,
        letterSpacing: "0.01em",
    },
    featSub: {
        fontSize: "0.66rem",
        color: "#55556a",
        fontWeight: 300,
    },

    /* Home link */
    homeLink: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        textDecoration: "none",
        color: "#a1a1b0",
        fontSize: "0.85rem",
        fontWeight: 400,
        transition: "color 0.3s, border-color 0.3s",
        padding: "10px 20px",
        borderRadius: 100,
        border: "1px solid transparent",
    },

    /* Social */
    socialRow: {
        display: "flex",
        gap: 12,
        marginTop: 28,
    },
    socialBtn: {
        width: 42, height: 42,
        borderRadius: 13,
        background: "rgba(255,255,255,0.035)",
        border: "1px solid rgba(255,255,255,0.08)",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer",
        fontSize: "1.05rem",
        textDecoration: "none",
        color: "#a1a1b0",
        transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s, color 0.3s",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
    },
};