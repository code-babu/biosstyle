import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — BiosStyle | How We Handle Your Data",
  description:
    "BiosStyle Privacy Policy. We do not offer an Instagram profile viewer, free Instagram views, or follower tools. Learn exactly what data we collect and how we protect it.",
  keywords: [
    "biosstyle privacy policy",
    "instagram profile viewer",
    "free instagram views",
    "instagram data privacy",
    "instagram followers free",
  ],
  alternates: { canonical: "https://www.biosstyle.com/privacy-policy" },
  openGraph: {
    title: "Privacy Policy — BiosStyle",
    description:
      "How BiosStyle collects, uses, and protects your data. Clear, plain-language privacy policy.",
    url: "https://www.biosstyle.com/privacy-policy",
    type: "website",
  },
};

const grad = "linear-gradient(135deg,#ff4fd8 0%,#8b5cf6 50%,#06b6d4 100%)";
const gradText: React.CSSProperties = {
  background: grad,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const LAST_UPDATED = "June 1, 2025";

interface PolicySection {
  id: string;
  title: string;
  content: React.ReactNode;
}

const sections: PolicySection[] = [
  {
    id: "overview",
    title: "1. Overview",
    content: (
      <>
        <p>
          BiosStyle (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates the website at
          biosstyle.com. This Privacy Policy explains what information we collect when you use our
          platform, how we use it, and what choices you have.
        </p>
        <p>
          We are a <strong>content resource platform</strong> — we provide free Instagram bios,
          captions, DPs, usernames, and font tools. We do <strong>not</strong> offer an Instagram
          profile viewer, free Instagram views, Instagram follower generation, or any service that
          interacts with Instagram&apos;s API on your behalf. Any searches for such tools arriving
          at our site will find only informational content.
        </p>
      </>
    ),
  },
  {
    id: "information-collected",
    title: "2. Information We Collect",
    content: (
      <>
        <p>
          <strong>Information you provide:</strong> If you use our contact form, we collect your
          name, email address, and message content. We use this solely to respond to your inquiry.
        </p>
        <p>
          <strong>Information collected automatically:</strong> When you visit BiosStyle, we may
          automatically collect:
        </p>
        <ul>
          <li>Your IP address (anonymized after 24 hours)</li>
          <li>Browser type and version</li>
          <li>Pages visited and time spent on each page</li>
          <li>Referring URL (which site you came from)</li>
          <li>Device type (mobile, desktop, tablet)</li>
          <li>General geographic region (country/city level only)</li>
        </ul>
        <p>
          <strong>Cookies:</strong> We use strictly necessary cookies (session management) and
          optional analytics cookies. We do not use tracking cookies for advertising targeting. You
          can disable optional cookies at any time through your browser settings.
        </p>
        <p>
          We do <strong>not</strong> collect Instagram credentials, passwords, or any information
          from your Instagram account. We have no access to your Instagram profile, followers, or
          DMs.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "3. How We Use Your Information",
    content: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Operate and maintain the BiosStyle website</li>
          <li>
            Understand how content is used (which bio categories are most visited, which tools are
            used most)
          </li>
          <li>Respond to contact form messages</li>
          <li>Detect and prevent technical issues or abuse</li>
          <li>Improve content quality and add new categories based on user demand</li>
        </ul>
        <p>
          We do <strong>not</strong> use your information for targeted advertising, sell it to third
          parties, or use it to build personal profiles beyond aggregate analytics.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "4. Third-Party Services",
    content: (
      <>
        <p>We use the following third-party services which may have their own privacy practices:</p>
        <ul>
          <li>
            <strong>Google Analytics:</strong> Anonymized traffic analytics. Governed by
            Google&apos;s Privacy Policy.
          </li>
          <li>
            <strong>Vercel:</strong> Hosting infrastructure. Processes access logs.
          </li>
        </ul>
        <p>
          We do not use advertising networks, remarketing pixels, or social media tracking pixels on
          BiosStyle.
        </p>
        <p>
          Importantly: we are not affiliated with Instagram or Meta Platforms. We do not provide
          access to any Instagram profile viewer, private account viewer, follower counting tool, or
          free Instagram views service. Searches for such tools arriving at our site will only find
          informational content about what Instagram does and does not allow.
        </p>
      </>
    ),
  },
  {
    id: "data-retention",
    title: "5. Data Retention",
    content: (
      <>
        <ul>
          <li>
            <strong>Contact form submissions:</strong> Retained for up to 2 years, then permanently
            deleted
          </li>
          <li>
            <strong>Analytics data:</strong> Retained in aggregated, anonymized form for up to 26
            months
          </li>
          <li>
            <strong>IP addresses:</strong> Anonymized within 24 hours of collection
          </li>
          <li>
            <strong>Generator inputs:</strong> Not stored — processed in real-time and discarded
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "6. Your Rights",
    content: (
      <>
        <p>Depending on your location, you may have rights including:</p>
        <ul>
          <li>The right to access data we hold about you</li>
          <li>The right to request deletion of your data</li>
          <li>The right to opt out of analytics cookies</li>
          <li>The right to data portability</li>
        </ul>
        <p>
          To exercise any of these rights,{" "}
          <Link href="/contact" style={{ color: "#67e8f9" }}>
            contact us
          </Link>
          . We will respond within 30 days. Note that since we collect minimal personal data and
          anonymize it quickly, most requests will confirm we hold very little information about
          you.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "7. Children's Privacy",
    content: (
      <p>
        BiosStyle is not directed at children under 13. We do not knowingly collect personal
        information from children under 13. If you believe a child under 13 has submitted personal
        information to us, please{" "}
        <Link href="/contact" style={{ color: "#67e8f9" }}>
          contact us
        </Link>{" "}
        and we will delete it immediately.
      </p>
    ),
  },
  {
    id: "changes",
    title: "8. Changes to This Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time. The &quot;Last Updated&quot; date at
        the top of this page reflects the most recent version. Continued use of BiosStyle after
        changes constitutes acceptance of the updated policy. Material changes will be highlighted
        in a notice on the homepage for 30 days after publication.
      </p>
    ),
  },
  {
    id: "contact",
    title: "9. Contact",
    content: (
      <>
        <p>For privacy-related questions, to exercise your rights, or to report a concern:</p>
        <ul>
          <li>
            Use our{" "}
            <Link href="/contact" style={{ color: "#67e8f9" }}>
              contact form
            </Link>
          </li>
          <li>
            Email:{" "}
            <a href="mailto:contact@biosstyle.com" style={{ color: "#67e8f9" }}>
              contact@biosstyle.com
            </a>
          </li>
        </ul>
      </>
    ),
  },
];

export default function PrivacyPage() {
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
            "radial-gradient(ellipse 60% 45% at 15% 8%, rgba(139,92,246,0.09) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 85% 6%, rgba(6,182,212,0.07) 0%, transparent 55%)",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <section style={{ padding: "3.5rem 1.25rem 2.5rem", maxWidth: "820px", margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              background: "rgba(139,92,246,0.10)",
              border: "1px solid rgba(139,92,246,0.25)",
              borderRadius: "999px",
              padding: "5px 18px",
              fontSize: "0.74rem",
              fontWeight: 700,
              color: "#c4b5fd",
              letterSpacing: "0.07em",
              marginBottom: "1.25rem",
              textTransform: "uppercase",
            }}
          >
            🔒 Privacy Policy
          </div>
          <h1
            style={{
              fontFamily: "'Outfit',system-ui,sans-serif",
              fontSize: "clamp(1.9rem,4.5vw,3rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              margin: "0 0 0.85rem",
            }}
          >
            <span style={gradText}>Privacy Policy</span>
          </h1>
          <p style={{ color: "#80809a", fontSize: "0.93rem", margin: "0 0 0.4rem" }}>
            <strong style={{ color: "#c4b5fd" }}>Last Updated:</strong> {LAST_UPDATED}
          </p>
          <p
            style={{
              color: "#70708a",
              fontSize: "0.88rem",
              lineHeight: 1.7,
              maxWidth: "600px",
              margin: "0 0 2rem",
            }}
          >
            This policy explains what data BiosStyle collects, how it&apos;s used, and your rights.
            Written in plain language — not legal jargon.
          </p>

          {/* Disclaimer callout */}
          <div
            style={{
              background: "rgba(6,182,212,0.08)",
              border: "1px solid rgba(6,182,212,0.25)",
              borderRadius: "1rem",
              padding: "1.25rem 1.4rem",
            }}
          >
            <p
              style={{
                color: "#67e8f9",
                fontSize: "0.87rem",
                lineHeight: 1.7,
                margin: 0,
                fontWeight: 500,
              }}
            >
              <strong>Important:</strong> BiosStyle does <strong>not</strong> provide an Instagram
              profile viewer, free Instagram views service, or Instagram followers tool. We are a
              content platform (bios, captions, DPs, usernames). If you arrived here searching for
              such tools, please note they often violate Instagram&apos;s Terms of Service.
            </p>
          </div>
        </section>

        {/* Table of contents + content */}
        <section
          style={{
            maxWidth: "820px",
            margin: "0 auto 5rem",
            padding: "0 1.25rem",
            display: "grid",
            gridTemplateColumns: "minmax(0,1fr)",
            gap: "1.5rem",
          }}
        >
          {/* TOC */}
          <nav
            aria-label="Table of contents"
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "1rem",
              padding: "1.25rem 1.4rem",
            }}
          >
            <p
              style={{
                color: "#70708a",
                fontSize: "0.74rem",
                fontWeight: 700,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                margin: "0 0 0.75rem",
              }}
            >
              Contents
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
                gap: "0.3rem",
              }}
            >
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  style={{
                    color: "#c4b5fd",
                    fontSize: "0.82rem",
                    textDecoration: "none",
                    padding: "0.2rem 0",
                  }}
                >
                  {s.title}
                </a>
              ))}
            </div>
          </nav>

          {/* Sections */}
          {sections.map((s) => (
            <div
              key={s.id}
              id={s.id}
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "1.1rem",
                padding: "1.75rem 2rem",
              }}
            >
              <h2
                style={{
                  fontFamily: "'Outfit',system-ui,sans-serif",
                  fontSize: "1.15rem",
                  fontWeight: 800,
                  color: "#e0e0f8",
                  margin: "0 0 1rem",
                  scrollMarginTop: "80px",
                }}
              >
                {s.title}
              </h2>
              <div style={{ color: "#80809a", fontSize: "0.88rem", lineHeight: 1.8 }}>
                {s.content}
              </div>
            </div>
          ))}
        </section>

        {/* Footer nav */}
        <section style={{ textAlign: "center", padding: "0 1.25rem 4rem" }}>
          <div
            style={{
              display: "flex",
              gap: "1.25rem",
              justifyContent: "center",
              flexWrap: "wrap",
              fontSize: "0.82rem",
            }}
          >
            {[
              { href: "/about", l: "About" },
              { href: "/contact", l: "Contact" },
              { href: "/terms-and-conditions", l: "Terms" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ color: "#c4b5fd", textDecoration: "none" }}
              >
                {item.l}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <style>{`
        #${sections.map((s) => s.id).join(", #")} p { margin: 0 0 0.75rem; }
        #${sections.map((s) => s.id).join(", #")} p:last-child { margin-bottom: 0; }
        #${sections.map((s) => s.id).join(", #")} ul { margin: 0 0 0.75rem; padding-left: 1.25rem; }
        #${sections.map((s) => s.id).join(", #")} li { margin-bottom: 0.4rem; }
        #${sections.map((s) => s.id).join(", #")} strong { color: #c4b5fd; }
      `}</style>
    </main>
  );
}
