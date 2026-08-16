import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us — BiosStyle | Instagram Bio Generator & Help",
  description:
    "Get in touch with BiosStyle. Questions about our Instagram bio generator, how to write a bio for Instagram, bio copy paste tools, or anything else — we're here.",
  keywords: [
    "instagram bio generator",
    "how to write a bio for instagram",
    "instagram bio copy and paste",
    "instagram bio copy paste",
    "contact BiosStyle",
  ],
  alternates: { canonical: "https://www.biosstyle.com/contact" },
  openGraph: {
    title: "Contact BiosStyle — Instagram Bio Generator Help",
    description:
      "Reach out to the BiosStyle team. We help with bio generators, copy-paste tools, and any Instagram content question.",
    url: "https://www.biosstyle.com/contact",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact BiosStyle",
    description: "Questions about our Instagram bio generator or copy-paste tools? Reach out.",
  },
};

const grad = "linear-gradient(135deg,#ff4fd8 0%,#8b5cf6 50%,#06b6d4 100%)";
const gradText: React.CSSProperties = {
  background: grad,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const faqs = [
  {
    q: "How do I copy and paste an Instagram bio?",
    a: "Every bio on BiosStyle has a Copy button. Click it — the text goes to your clipboard. Open Instagram → tap your profile → Edit Profile → Bio field → long-press and paste. That's it. Our Instagram bio copy and paste feature works on both mobile and desktop.",
  },
  {
    q: "How do I write a bio for Instagram?",
    a: "A great Instagram bio has 3–4 short lines: (1) a hook or attitude statement, (2) your identity or niche, (3) a call to action or link. Keep it under 150 characters. Use our bio collections as inspiration and our font generator to stylize your name. See our full guide: how to write a bio for Instagram.",
  },
  {
    q: "Are all the bios and captions really free?",
    a: "Yes — completely free, forever. No account, no paywall, no credit card. BiosStyle is ad-supported on the page level (not inside content), so all content resources remain free.",
  },
  {
    q: "Can I suggest a bio category or caption type?",
    a: "Absolutely. Use the contact form below with the subject 'Content Request' and describe what you're looking for. We review every message and add high-demand categories to our roadmap.",
  },
  {
    q: "I found incorrect or outdated content — how do I report it?",
    a: "We appreciate reports. Use the form below with subject 'Content Issue' and include the page URL and specific bio/caption that needs updating. We aim to fix reported issues within 7 days.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "0.95rem",
        padding: "1.25rem 1.4rem",
      }}
    >
      <h3
        style={{
          fontFamily: "'Outfit',system-ui,sans-serif",
          fontSize: "0.95rem",
          fontWeight: 700,
          color: "#e0e0f8",
          margin: "0 0 0.55rem",
        }}
      >
        {q}
      </h3>
      <p style={{ color: "#80809a", fontSize: "0.85rem", lineHeight: 1.72, margin: 0 }}>{a}</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "#fff",
        fontFamily: "'Manrope',system-ui,sans-serif",
        overflowX: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(ellipse 65% 50% at 10% 5%, rgba(6,182,212,0.10) 0%, transparent 60%), radial-gradient(ellipse 55% 45% at 90% 8%, rgba(139,92,246,0.08) 0%, transparent 55%)",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Hero */}
        <section
          style={{
            textAlign: "center",
            padding: "3.5rem 1.25rem 2.75rem",
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          <h1
            style={{
              fontFamily: "'Outfit',system-ui,sans-serif",
              fontSize: "clamp(2rem,5vw,3.2rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              margin: "0 0 1rem",
            }}
          >
            <span style={gradText}>Get in touch</span>
            <br />
            <span style={{ color: "#f0f0f8" }}>We actually read these.</span>
          </h1>
          <p
            style={{
              color: "#8888a8",
              fontSize: "clamp(0.92rem,2.3vw,1.05rem)",
              lineHeight: 1.72,
              maxWidth: "520px",
              margin: "0 auto",
            }}
          >
            Questions about our{" "}
            <strong style={{ color: "#67e8f9" }}>Instagram bio generator</strong>,{" "}
            <strong style={{ color: "#67e8f9" }}>how to write a bio for Instagram</strong>, bio
            copy-paste issues, content requests, or anything else — send us a message.
          </p>
        </section>

        <section
          style={{
            maxWidth: "900px",
            margin: "0 auto 4rem",
            padding: "0 1.25rem",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "1.1rem",
                padding: "1.4rem 1.5rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Outfit',system-ui,sans-serif",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#e0e0f8",
                  margin: "0 0 0.6rem",
                }}
              >
                📬 Response time
              </h3>
              <p style={{ color: "#80809a", fontSize: "0.84rem", lineHeight: 1.7, margin: 0 }}>
                We respond to all messages within{" "}
                <strong style={{ color: "#c4b5fd" }}>2–3 business days</strong>. Content issues are
                prioritized and usually addressed within 7 days.
              </p>
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "1.1rem",
                padding: "1.4rem 1.5rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Outfit',system-ui,sans-serif",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#e0e0f8",
                  margin: "0 0 0.6rem",
                }}
              >
                ✉️ Email us directly
              </h3>
              <p
                style={{
                  color: "#80809a",
                  fontSize: "0.84rem",
                  lineHeight: 1.7,
                  margin: "0 0 0.4rem",
                }}
              >
                Prefer email? Reach us at:
              </p>
              <a
                href="mailto:contact@biosstyle.com"
                style={{
                  color: "#67e8f9",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                contact@biosstyle.com
              </a>
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "1.1rem",
                padding: "1.4rem 1.5rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Outfit',system-ui,sans-serif",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#e0e0f8",
                  margin: "0 0 0.6rem",
                }}
              >
                🔗 Quick links
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                {[
                  { href: "/bios/instagram-bio-for-girls", l: "Instagram Bio for Girls" },
                  { href: "/bios/instagram-bio-for-boys", l: "Instagram Bio for Boys" },
                  { href: "/usernames/instagram-username-for-girls", l: "Username for Girls" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{
                      color: "#c4b5fd",
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    {item.l} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ maxWidth: "820px", margin: "0 auto 5rem", padding: "0 1.25rem" }}>
          <h2
            style={{
              fontFamily: "'Outfit',system-ui,sans-serif",
              fontSize: "clamp(1.4rem,3vw,2rem)",
              fontWeight: 800,
              margin: "0 0 1.5rem",
              textAlign: "center",
              letterSpacing: "-0.01em",
            }}
          >
            Common questions
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {faqs.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
