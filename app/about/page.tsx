import type { Metadata } from "next";
import Link from "next/link";

// ─── Advanced Next.js SEO Metadata ───────────────────────────────────────────
export const metadata: Metadata = {
  title: "About Us — Instagram Bio for Girls, Boys & More | BiosStyle",
  description:
    "BiosStyle is your free resource for Instagram bio for girls, Instagram bio for boys, Instagram fonts, captions, DPs, usernames and more. Learn who we are and what we build.",
  keywords: [
    "instagram bio for girls",
    "instagram bio for boys",
    "instagram fonts",
    "instagram captions",
    "instagram dp",
    "instagram username",
    "about BiosStyle",
  ],
  alternates: { canonical: "https://www.biosstyle.com/about" },
  openGraph: {
    title: "About BiosStyle — Instagram Bio, Fonts & Caption Tools",
    description:
      "The free platform for Instagram bio for girls and boys, stylish fonts, captions, DPs and usernames. Learn about our mission and team.",
    url: "https://www.biosstyle.com/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About BiosStyle — Instagram Bio for Girls, Boys & More",
    description:
      "Free tools for Instagram bio for girls, Instagram bio for boys, fonts, DPs, captions, and usernames.",
  },
};

// ─── Internal link maps (from the provided site structure) ────────────────────
const BIO_LINKS = [
  { href: "/bios/instagram-bio-for-girls", label: "Instagram Bio for Girls" },
  { href: "/bios/instagram-bio-for-boys", label: "Instagram Bio for Boys" },
  { href: "/bios/instagram-bio-for-boys-attitude", label: "Attitude Bio for Boys" },
  { href: "/bios/instagram-bio-for-girls-attitude", label: "Attitude Bio for Girls" },
  { href: "/bios/instagram-stylish-bio", label: "Stylish Instagram Bio" },
  { href: "/bios/sad-bio-instagram-in-hindi", label: "Sad Bio in Hindi" },
];

const CAPTION_LINKS = [
  { href: "/captions/instagram-captions-for-girls", label: "Captions for Girls" },
  { href: "/captions/aesthetic-captions-for-instagram", label: "Aesthetic Captions" },
  { href: "/captions/self-love-captions-for-instagram", label: "Self Love Captions" },
  { href: "/captions/nature-captions-for-instagram", label: "Nature Captions" },
  { href: "/captions/instagram-captions-for-couples", label: "Couple Captions" },
];

const DP_LINKS = [
  { href: "/dp/instagram-dp-for-girls", label: "Instagram DP for Girls" },
  { href: "/dp/couple-dp-for-instagram", label: "Couple DP" },
  { href: "/dp/aesthetic-dp-for-instagram", label: "Aesthetic DP" },
  { href: "/dp/sad-dp-for-instagram", label: "Sad DP" },
];

const USERNAME_LINKS = [
  { href: "/usernames/instagram-username-for-girls", label: "Username for Girls" },
  { href: "/usernames/instagram-usernames-for-boys", label: "Username for Boys" },
  { href: "/usernames/aesthetic-instagram-usernames", label: "Aesthetic Usernames" },
];

// ─── Shared style tokens (matching site theme) ────────────────────────────────
const grad = "linear-gradient(135deg,#ff4fd8 0%,#8b5cf6 50%,#06b6d4 100%)";
const gradText: React.CSSProperties = {
  background: grad,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

// ─── Sub-components ───────────────────────────────────────────────────────────
function SectionCard({
  emoji,
  title,
  desc,
  links,
}: {
  emoji: string;
  title: string;
  desc: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "1.25rem",
        padding: "1.6rem 1.75rem",
      }}
    >
      <div style={{ fontSize: "1.75rem", marginBottom: "0.6rem" }}>{emoji}</div>
      <h3
        style={{
          fontFamily: "'Outfit',system-ui,sans-serif",
          fontSize: "1.1rem",
          fontWeight: 800,
          color: "#e0e0f8",
          margin: "0 0 0.5rem",
        }}
      >
        {title}
      </h3>
      <p style={{ color: "#80809a", fontSize: "0.85rem", lineHeight: 1.7, margin: "0 0 1rem" }}>
        {desc}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: "999px",
              color: "#c4b5fd",
              fontSize: "0.72rem",
              fontWeight: 600,
              padding: "4px 12px",
              textDecoration: "none",
              transition: "background 0.2s",
            }}
          >
            {l.label} →
          </Link>
        ))}
      </div>
    </div>
  );
}

function ValueCard({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "1rem",
        padding: "1.3rem 1.4rem",
      }}
    >
      <div style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>{icon}</div>
      <h3
        style={{
          fontFamily: "'Outfit',system-ui,sans-serif",
          fontSize: "0.95rem",
          fontWeight: 700,
          color: "#e0e0f8",
          margin: "0 0 0.4rem",
        }}
      >
        {title}
      </h3>
      <p style={{ color: "#70708a", fontSize: "0.83rem", lineHeight: 1.65, margin: 0 }}>{body}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AboutPage() {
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
      {/* ambient glow */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(ellipse 65% 50% at 10% 5%, rgba(255,79,216,0.10) 0%, transparent 60%), radial-gradient(ellipse 55% 45% at 90% 8%, rgba(6,182,212,0.08) 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 50% 97%, rgba(139,92,246,0.09) 0%, transparent 60%)",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* ══ HERO ══ */}
        <section
          style={{
            textAlign: "center",
            padding: "4rem 1.25rem 3rem",
            maxWidth: "820px",
            margin: "0 auto",
          }}
        >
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
              marginBottom: "1.5rem",
              textTransform: "uppercase",
            }}
          >
            ✦ Free · No Login · No Ads
          </div>

          <h1
            style={{
              fontFamily: "'Outfit',system-ui,sans-serif",
              fontSize: "clamp(2rem,5.5vw,3.6rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              margin: "0 0 1.1rem",
            }}
          >
            <span style={gradText}>Your Instagram toolkit.</span>
            <br />
            <span style={{ color: "#f0f0f8" }}>Built with zero compromise.</span>
          </h1>

          <p
            style={{
              color: "#8888a8",
              fontSize: "clamp(0.93rem,2.3vw,1.07rem)",
              lineHeight: 1.73,
              maxWidth: "600px",
              margin: "0 auto 2.5rem",
            }}
          >
            BiosStyle is a free platform built for one purpose: giving every Instagram user — from
            the girl crafting her first{" "}
            <strong style={{ color: "#f9a8d4" }}>Instagram bio for girls</strong> to the boy looking
            for an attitude line — the exact content they need, instantly.
          </p>
        </section>

        {/* ══ MISSION ══ */}
        <section style={{ maxWidth: "820px", margin: "0 auto 4rem", padding: "0 1.25rem" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "1.35rem",
              padding: "2.25rem 2.5rem",
            }}
          >
            <h2
              style={{
                fontFamily: "'Outfit',system-ui,sans-serif",
                fontSize: "1.5rem",
                fontWeight: 800,
                color: "#e0e0f8",
                margin: "0 0 1rem",
              }}
            >
              Why we built BiosStyle
            </h2>
            <p
              style={{ color: "#80809a", lineHeight: 1.8, fontSize: "0.94rem", margin: "0 0 1rem" }}
            >
              Every day, over{" "}
              <strong style={{ color: "#c4b5fd" }}>
                450,000 people search for an Instagram bio for girls
              </strong>{" "}
              and another{" "}
              <strong style={{ color: "#c4b5fd" }}>
                300,000 search for an Instagram bio for boys
              </strong>
              . They land on pages full of ads, pop-ups, and low-quality copy-paste lists that
              haven&apos;t been updated since 2019. We decided to build something better.
            </p>
            <p
              style={{ color: "#80809a", lineHeight: 1.8, fontSize: "0.94rem", margin: "0 0 1rem" }}
            >
              BiosStyle started as a simple bio collection and grew into a full Instagram content
              toolkit — covering bios, captions, display pictures, usernames,{" "}
              <strong style={{ color: "#c4b5fd" }}>Instagram fonts</strong> and font style tools,
              highlight covers, and more. Every piece of content is hand-crafted, categorized by
              mood and intent, and updated regularly.
            </p>
            <p style={{ color: "#80809a", lineHeight: 1.8, fontSize: "0.94rem", margin: 0 }}>
              Our AI-powered generators take it further — giving you personalized output based on
              your vibe, not a random list. The result: a platform where the right content finds you
              in under 30 seconds, for free, forever.
            </p>
          </div>
        </section>

        {/* ══ WHAT WE COVER ══ */}
        <section style={{ maxWidth: "960px", margin: "0 auto 4rem", padding: "0 1.25rem" }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2
              style={{
                fontFamily: "'Outfit',system-ui,sans-serif",
                fontSize: "clamp(1.5rem,3.5vw,2.2rem)",
                fontWeight: 800,
                margin: "0 0 0.5rem",
                letterSpacing: "-0.015em",
              }}
            >
              Everything we cover
            </h2>
            <p style={{ color: "#60608a", fontSize: "0.88rem", margin: 0 }}>
              Six content verticals. Thousands of free resources. One clean experience.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
              gap: "1rem",
            }}
          >
            <SectionCard
              emoji="✍️"
              title="Instagram Bios"
              desc="Our biggest vertical — 10+ bio pages covering girls, boys, attitude, stylish, Hindi shayari, Nepali, sad, and VIP bios. Every bio is copy-ready in one click."
              links={BIO_LINKS}
            />
            <SectionCard
              emoji="📝"
              title="Instagram Captions"
              desc="Captions for every mood: aesthetic, nature, self-love, couple, traditional, attitude, and more. Organized so you always find the right tone for the right photo."
              links={CAPTION_LINKS}
            />
            <SectionCard
              emoji="📸"
              title="Instagram DPs"
              desc="Profile picture ideas for girls, couples, aesthetic, sad, hijab, love, and more. Every DP page includes composition tips, editing styles, and copy-ready concepts."
              links={DP_LINKS}
            />
            <SectionCard
              emoji="@"
              title="Instagram Usernames"
              desc="Username ideas for girls and boys across aesthetic, attitude, sad, unique, savage, Indian, and English styles. With a free AI generator for personalized ideas."
              links={USERNAME_LINKS}
            />
          </div>
        </section>

        {/* ══ OUR VALUES ══ */}
        <section style={{ maxWidth: "960px", margin: "0 auto 4rem", padding: "0 1.25rem" }}>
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
            How we work
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
              gap: "0.85rem",
            }}
          >
            <ValueCard
              icon="🆓"
              title="Always Free"
              body="Every bio, caption, username, and tool on BiosStyle is free. No paywall, no account required, no credit card. We make it free because Instagram content should be accessible to everyone."
            />
            <ValueCard
              icon="✍️"
              title="Hand-Crafted Content"
              body="Unlike scraped or AI-dumped lists, every bio and caption we publish is written, categorized, and reviewed by a real person. Quality over quantity."
            />
            <ValueCard
              icon="🔄"
              title="Regularly Updated"
              body="Instagram culture evolves fast. We update our content monthly — removing outdated bios, adding trend-relevant captions, and expanding category coverage based on real search data."
            />
            <ValueCard
              icon="🚫"
              title="Zero Ads in Content"
              body="We don't place ads inside bio lists or caption collections. The content pages are clean. We keep the experience distraction-free because that's what we'd want ourselves."
            />
            <ValueCard
              icon="🤖"
              title="AI That Helps, Not Replaces"
              body="Our AI generators create personalized suggestions based on your input. They're assistants, not replacements — every generated output can be edited, refined, and made yours."
            />
            <ValueCard
              icon="🌍"
              title="Built for South Asia & Beyond"
              body="A significant portion of our audience is from India, Pakistan, Nepal, and Bangladesh. We build specific content for Hindi, Urdu, Punjabi, and Nepali Instagram users alongside English content."
            />
          </div>
        </section>

        {/* ══ TEAM ══ */}
        <section style={{ maxWidth: "820px", margin: "0 auto 4rem", padding: "0 1.25rem" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "1.35rem",
              padding: "2.25rem 2.5rem",
            }}
          >
            <h2
              style={{
                fontFamily: "'Outfit',system-ui,sans-serif",
                fontSize: "1.45rem",
                fontWeight: 800,
                color: "#e0e0f8",
                margin: "0 0 1rem",
              }}
            >
              Who builds this
            </h2>
            <p
              style={{ color: "#80809a", lineHeight: 1.8, fontSize: "0.94rem", margin: "0 0 1rem" }}
            >
              BiosStyle is built by a small team of content creators, SEO specialists, and
              developers who use Instagram daily. We started noticing that every time we searched
              for something like &quot;
              <strong style={{ color: "#c4b5fd" }}>instagram bio for boys</strong>&quot; or &quot;
              <strong style={{ color: "#c4b5fd" }}>instagram fonts</strong>&quot;, the results were
              either outdated, ad-stuffed, or completely generic.
            </p>
            <p
              style={{ color: "#80809a", lineHeight: 1.8, fontSize: "0.94rem", margin: "0 0 1rem" }}
            >
              So we built the resource we wished existed. The one where every bio has a reason
              behind it, every caption is tagged by mood, every username has a meaning — and where
              an AI generator can give you personalized options when none of the pre-written ones
              feel quite right.
            </p>
            <p style={{ color: "#80809a", lineHeight: 1.8, fontSize: "0.94rem", margin: 0 }}>
              We&apos;re a small team and we keep it that way intentionally. Small teams ship
              faster, maintain quality better, and stay closer to what users actually need.
            </p>
          </div>
        </section>

        {/* ══ CTA ══ */}
        <section
          style={{
            textAlign: "center",
            padding: "2rem 1.25rem 5rem",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(139,92,246,0.12) 0%, transparent 70%)",
              borderRadius: "1.5rem",
              padding: "2.5rem 2rem",
            }}
          >
            <h2
              style={{
                fontFamily: "'Outfit',system-ui,sans-serif",
                fontSize: "1.5rem",
                fontWeight: 800,
                margin: "0 0 0.75rem",
              }}
            >
              Start exploring <span style={gradText}>BiosStyle</span>
            </h2>
            <p
              style={{
                color: "#70708a",
                fontSize: "0.89rem",
                lineHeight: 1.7,
                margin: "0 0 1.5rem",
              }}
            >
              Jump straight into the content — no account needed, no onboarding, nothing to install.
            </p>
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Link
                href="/bios/instagram-bio-for-girls"
                style={{
                  background: grad,
                  borderRadius: "0.85rem",
                  color: "#fff",
                  display: "inline-block",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  padding: "0.78rem 1.6rem",
                  textDecoration: "none",
                }}
              >
                Bio for Girls →
              </Link>
              <Link
                href="/bios/instagram-bio-for-boys"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "0.85rem",
                  color: "#e0e0f8",
                  display: "inline-block",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  padding: "0.78rem 1.6rem",
                  textDecoration: "none",
                }}
              >
                Bio for Boys →
              </Link>
            </div>
            <p style={{ color: "#50508a", fontSize: "0.75rem", marginTop: "1.25rem" }}>
              Questions?{" "}
              <Link href="/contact" style={{ color: "#c4b5fd", textDecoration: "none" }}>
                Contact us
              </Link>
              {" · "}
              <Link href="/privacy-policy" style={{ color: "#c4b5fd", textDecoration: "none" }}>
                Privacy Policy
              </Link>
              {" · "}
              <Link
                href="/terms-and-conditions"
                style={{ color: "#c4b5fd", textDecoration: "none" }}
              >
                Terms of Use
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
