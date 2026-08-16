import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use — InstaVibes | Instagram Bio, Fonts & Captions",
  description:
    "Terms of Use for InstaVibes. Rules for using our Instagram bio copy paste tool, Instagram fonts generator, caption collections, and all free content on the platform.",
  keywords: [
    "instagram bio copy paste",
    "instagram bio copy and paste",
    "instagram fonts",
    "instagram bio for girls",
    "instavibes terms of use",
    "instagram captions terms",
  ],
  alternates: { canonical: "https://www.biosstyle.com/terms-and-conditions" },
  openGraph: {
    title: "Terms of Use — InstaVibes",
    description:
      "Rules for using InstaVibes — our Instagram bio copy paste tool, fonts generator, and free content resources.",
    url: "https://www.biosstyle.com/terms-and-conditions",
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

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    body: `By accessing or using InstaVibes (biosstyle.com), you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our platform. These terms apply to all visitors, users, and others who access or use InstaVibes, including those who use our Instagram bio copy paste features, Instagram fonts generator, caption collections, and AI-powered generators.`,
  },
  {
    id: "description",
    title: "2. Description of Service",
    body: `InstaVibes is a free content resource that provides:

• Instagram bio for girls, boys, and all demographics — copy-ready with one click
• Instagram bio copy paste collections across 10+ categories
• Instagram fonts and font style conversion tools (Unicode-based)
• Instagram captions organized by mood, occasion, and style
• Instagram DP (display picture) ideas and composition tips
• Instagram username ideas with meanings and tags
• AI-powered generators for personalized bios and usernames
• Instagram highlight cover templates

All services are provided free of charge. No account registration is required. InstaVibes is not affiliated with, endorsed by, or connected to Instagram or Meta Platforms, Inc.`,
  },
  {
    id: "permitted-use",
    title: "3. Permitted Use",
    body: `You are permitted to:

• Browse, read, and use all free content on InstaVibes for personal use
• Copy and paste bios, captions, and usernames to your personal Instagram profile
• Use our Instagram fonts generator to convert text for use in your Instagram bio
• Share links to InstaVibes pages on social media
• Use generated bio and username suggestions for your own Instagram profiles

Our Instagram bio copy and paste feature, fonts tools, and caption collections are designed for personal Instagram use. The content you copy from InstaVibes becomes yours to use freely.`,
  },
  {
    id: "prohibited-use",
    title: "4. Prohibited Use",
    body: `You may not:

• Scrape, crawl, or automatically download content from InstaVibes in bulk
• Republish InstaVibes content on competing bio/caption websites without permission
• Use our content to create or train AI models
• Attempt to reverse-engineer, decompile, or disassemble any part of InstaVibes
• Use InstaVibes for any illegal purpose or in violation of any regulations
• Introduce malicious code, viruses, or harmful components to the platform
• Impersonate InstaVibes or claim to be affiliated with us
• Attempt to gain unauthorized access to any part of our systems

Note: InstaVibes does not provide any tools that interact with Instagram's API. We do not offer follower growth, engagement automation, view generation, or profile access tools. Using third-party tools that violate Instagram's Terms of Service is prohibited by Instagram — InstaVibes takes no responsibility for any consequences users face from using other platforms.`,
  },
  {
    id: "intellectual-property",
    title: "5. Intellectual Property",
    body: `InstaVibes owns the copyright to the website design, code, original written content, and organizational structure of the platform. This includes the way bios, captions, and usernames are categorized, tagged, and described.

The individual bios and captions you copy from InstaVibes are provided for your personal use and are not copyright-protected at the sentence level — short phrases and creative lines are generally not copyrightable. You are free to copy, modify, and use them as your own Instagram bio.

The Instagram fonts tool converts text to Unicode characters — these characters are part of the public Unicode standard and are freely usable. No intellectual property rights are asserted over font-converted text.

You may not republish our collection pages, category structures, or written explanations on competing platforms without written permission.`,
  },
  {
    id: "ai-content",
    title: "6. AI-Generated Content",
    body: `InstaVibes uses the Anthropic Claude API to power our bio and username generators. Regarding AI-generated content:

• AI-generated bio and username suggestions are provided as-is for your consideration
• We do not guarantee the uniqueness, accuracy, or appropriateness of AI-generated suggestions
• You should review AI output before using it — it may occasionally produce suggestions that don't fit your context
• InstaVibes is not liable for any consequences arising from using AI-generated content on your Instagram profile
• The same prohibited use rules apply to AI-generated content as to all other InstaVibes content`,
  },
  {
    id: "third-party",
    title: "7. Third-Party Links & Content",
    body: `InstaVibes may contain links to external websites. These links are provided for convenience and information only. We do not endorse or control the content of external websites and accept no responsibility for them.

InstaVibes is not affiliated with Instagram, Meta Platforms, Inc., or any other social media company. All Instagram-related terms (bio, DP, highlights, fonts) are used descriptively to indicate compatibility with Instagram's platform, not to imply any official relationship.`,
  },
  {
    id: "disclaimer-liability",
    title: "8. Disclaimer of Liability",
    body: `InstaVibes is provided "as is" without warranties of any kind, express or implied. We do not warrant that:

• The service will be uninterrupted or error-free
• Any specific bio or username will be available on Instagram when you try to use it
• AI-generated content will be suitable for your specific needs
• Using content from InstaVibes will result in any particular Instagram growth or engagement

To the fullest extent permitted by law, InstaVibes will not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the platform.`,
  },
  {
    id: "modifications",
    title: "9. Modifications to Service and Terms",
    body: `InstaVibes reserves the right to:

• Modify, suspend, or discontinue any part of the service at any time
• Update these Terms of Use at any time

Changes to these Terms will be posted on this page with an updated "Last Updated" date. Continued use of InstaVibes after changes constitutes acceptance of the new terms. We will notify users of material changes via a notice on the homepage for 30 days after publication.`,
  },
  {
    id: "governing-law",
    title: "10. Governing Law",
    body: `These Terms of Use are governed by the laws of [Your Jurisdiction]. Any disputes arising from the use of InstaVibes will be resolved in the courts of [Your Jurisdiction]. If any provision of these terms is found unenforceable, the remaining provisions will continue in full force.`,
  },
  {
    id: "contact-terms",
    title: "11. Contact",
    body: `For questions about these Terms of Use, please use our contact form or email legal@biosstyle.com. We aim to respond to all legal inquiries within 5 business days.`,
  },
];

export default function TermsPage() {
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
            "radial-gradient(ellipse 60% 45% at 15% 8%, rgba(255,79,216,0.08) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 85% 6%, rgba(139,92,246,0.07) 0%, transparent 55%)",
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
              background: "rgba(255,79,216,0.10)",
              border: "1px solid rgba(255,79,216,0.25)",
              borderRadius: "999px",
              padding: "5px 18px",
              fontSize: "0.74rem",
              fontWeight: 700,
              color: "#f9a8d4",
              letterSpacing: "0.07em",
              marginBottom: "1.25rem",
              textTransform: "uppercase",
            }}
          >
            📄 Terms of Use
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
            <span style={gradText}>Terms of Use</span>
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
            These terms govern your use of InstaVibes — including our{" "}
            <strong style={{ color: "#c4b5fd" }}>Instagram bio copy paste</strong> tool,{" "}
            <strong style={{ color: "#c4b5fd" }}>Instagram fonts</strong> generator, captions, DPs,
            and all other free content. Plain language, no legal maze.
          </p>

          {/* Quick summary */}
          <div
            style={{
              background: "rgba(139,92,246,0.08)",
              border: "1px solid rgba(139,92,246,0.25)",
              borderRadius: "1rem",
              padding: "1.25rem 1.4rem",
            }}
          >
            <p
              style={{
                color: "#c4b5fd",
                fontSize: "0.87rem",
                fontWeight: 700,
                margin: "0 0 0.5rem",
              }}
            >
              Plain English Summary:
            </p>
            <ul
              style={{
                color: "#9090c0",
                fontSize: "0.84rem",
                lineHeight: 1.75,
                margin: 0,
                paddingLeft: "1.2rem",
              }}
            >
              <li>
                Copy any bio, caption, or username for your personal Instagram — that&apos;s what
                it&apos;s here for
              </li>
              <li>
                Don&apos;t scrape the site or republish our content collections on competing sites
              </li>
              <li>We&apos;re not affiliated with Instagram or Meta</li>
              <li>AI-generated content is provided as-is — review before using</li>
              <li>We can change or discontinue anything at any time</li>
            </ul>
          </div>
        </section>

        {/* TOC */}
        <section style={{ maxWidth: "820px", margin: "0 auto 1.5rem", padding: "0 1.25rem" }}>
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
              Jump to section
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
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
        </section>

        {/* Sections */}
        <section
          style={{
            maxWidth: "820px",
            margin: "0 auto 4rem",
            padding: "0 1.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {sections.map((s) => (
            <div
              key={s.id}
              id={s.id}
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "1.1rem",
                padding: "1.75rem 2rem",
                scrollMarginTop: "80px",
              }}
            >
              <h2
                style={{
                  fontFamily: "'Outfit',system-ui,sans-serif",
                  fontSize: "1.1rem",
                  fontWeight: 800,
                  color: "#e0e0f8",
                  margin: "0 0 0.9rem",
                }}
              >
                {s.title}
              </h2>
              <div
                style={{
                  color: "#80809a",
                  fontSize: "0.88rem",
                  lineHeight: 1.82,
                  whiteSpace: "pre-line",
                }}
              >
                {s.body}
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
              { href: "/privacy-policy", l: "Privacy" },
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
    </main>
  );
}
