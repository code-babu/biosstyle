import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Lock, Eye, FileText, CheckCircle2 } from "lucide-react";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Privacy Policy — BiosStyle | How We Protect Your Data",
  description:
    "BiosStyle Privacy Policy. Learn what information we collect, how we protect user privacy, cookie usage, and our commitment to transparency.",
  keywords: ["biosstyle privacy policy", "instagram bio privacy", "terms and privacy biosstyle"],
  alternates: { canonical: "https://www.biosstyle.com/privacy-policy" },
  openGraph: {
    title: "Privacy Policy — BiosStyle",
    description: "Clear and transparent privacy practices at BiosStyle.",
    url: "https://www.biosstyle.com/privacy-policy",
    type: "website",
    siteName: "BiosStyle",
  },
};

const SECTIONS = [
  {
    id: "overview",
    title: "1. Overview & Platform Purpose",
    content: (
      <>
        <p className="mb-3">
          BiosStyle (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is a free creative resource
          operating at <strong className="text-white">biosstyle.com</strong>. We provide curated
          Instagram bios, aesthetic captions, stylish usernames, and HD profile picture inspiration.
        </p>
        <p>
          We do <strong className="text-white">not</strong> require user registration, we do not ask
          for passwords or Instagram account credentials, and we do not interact with private
          Instagram account data.
        </p>
      </>
    ),
  },
  {
    id: "data-collection",
    title: "2. Information We Collect",
    content: (
      <>
        <p className="mb-3">
          Because BiosStyle is completely free and requires no account creation, we do not collect
          personal identifiers like your legal name, home address, or credit card details.
        </p>
        <p className="mb-3">
          Like most modern websites, we automatically collect basic non-personally identifiable
          technical logs when you visit our website, including:
        </p>
        <ul className="list-disc list-inside space-y-1.5 text-zinc-400 mb-3">
          <li>Browser type and operating system</li>
          <li>Pages viewed, referring URLs, and time spent per page</li>
          <li>General country-level location for analytics &amp; performance routing</li>
        </ul>
        <p>
          This data is aggregated anonymously to optimize page speeds and improve site navigation.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "3. Cookies & Local Storage",
    content: (
      <>
        <p className="mb-3">
          We use browser local storage and essential cookies strictly to enhance your browsing
          experience (for example, remembering your recently copied bios or active category filter
          tabs).
        </p>
        <p>
          You can disable cookies at any time through your browser settings without affecting your
          ability to browse, copy bios, or download profile picture DP files.
        </p>
      </>
    ),
  },
  {
    id: "google-adsense",
    title: "4. Google AdSense & Third-Party Advertising Cookies",
    content: (
      <>
        <p className="mb-3">
          We partner with Google AdSense to serve advertisements when you visit our website.
        </p>
        <p className="mb-3">
          Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to
          serve ads based on a user&apos;s prior visits to BiosStyle or other websites across the
          Internet.
        </p>
        <p className="mb-3">
          Google&apos;s use of advertising cookies enables it and its partners to serve relevant
          advertisements to our visitors based on their visit to our site and other destinations
          across the web.
        </p>
        <p className="mb-3">
          Users may opt out of personalized advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-400 hover:underline"
          >
            Google Ads Settings
          </a>
          . Alternatively, you can opt out of third-party advertising vendors&apos; use of cookies
          for personalized advertising by visiting{" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-400 hover:underline"
          >
            aboutads.info
          </a>
          .
        </p>
        <p>
          For more information on how Google manages data in its advertising products, please visit
          Google&apos;s{" "}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-400 hover:underline"
          >
            Advertising &amp; Privacy Policy
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    title: "5. Third-Party Services & Analytics",
    content: (
      <>
        <p className="mb-3">
          We may use industry-standard web analytics tools (such as Google Analytics) and
          content-delivery networks (such as Cloudflare or Vercel Edge) to ensure fast, reliable,
          and secure website access worldwide.
        </p>
        <p>
          These third-party providers adhere to strict international data privacy standards (such as
          GDPR and CCPA) and process anonymous traffic metrics on our behalf.
        </p>
      </>
    ),
  },
  {
    id: "copyright",
    title: "6. Content Ownership & Personal Use",
    content: (
      <>
        <p className="mb-3">
          All bios, captions, and text snippets provided on BiosStyle are curated for free personal
          use on social media platforms including Instagram, WhatsApp, TikTok, and Facebook.
        </p>
        <p>
          Automated web scraping, bulk extraction, or republishing of our proprietary curated
          databases without written consent is strictly prohibited.
        </p>
      </>
    ),
  },
  {
    id: "updates",
    title: "7. Changes to This Privacy Policy",
    content: (
      <>
        <p className="mb-3">
          We may update this Privacy Policy periodically to reflect enhancements in our services or
          legal requirements. Any updates will be published immediately on this page with a revised
          effective date.
        </p>
        <p>
          If you have questions regarding this policy, please contact us at{" "}
          <Link href="/contact" className="text-pink-400 hover:underline">
            contact@biosstyle.com
          </Link>
          .
        </p>
      </>
    ),
  },
];

const privacyJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Privacy Policy — BiosStyle",
  description: "BiosStyle Privacy Policy and data protection standards.",
  url: "https://www.biosstyle.com/privacy-policy",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <JsonLdScript data={privacyJsonLd} />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-br from-purple-600/15 via-pink-500/15 to-transparent blur-[130px] rounded-full"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <section className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-6">
            <Shield className="w-3.5 h-3.5" />
            <span>Privacy &amp; Data Transparency</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white mb-4">
            Privacy Policy
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Your privacy matters to us. Learn how BiosStyle handles technical data, respects your
            anonymity, and keeps our platform safe.
          </p>

          <div className="inline-flex items-center gap-2 mt-4 px-3 py-1 rounded-full bg-white/5 text-zinc-400 text-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Last Updated: 2026 Edition</span>
          </div>
        </section>

        {/* Highlights Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center">
            <Lock className="w-5 h-5 text-pink-400 mx-auto mb-1.5" />
            <div className="font-semibold text-sm text-white">No Account Required</div>
            <div className="text-xs text-zinc-400">100% anonymous browsing</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center">
            <Eye className="w-5 h-5 text-purple-400 mx-auto mb-1.5" />
            <div className="font-semibold text-sm text-white">No Password Storage</div>
            <div className="text-xs text-zinc-400">Zero social credentials saved</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center">
            <FileText className="w-5 h-5 text-cyan-400 mx-auto mb-1.5" />
            <div className="font-semibold text-sm text-white">Plain Language</div>
            <div className="text-xs text-zinc-400">Clear, transparent terms</div>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-6 mb-16">
          {SECTIONS.map((sec) => (
            <article
              key={sec.id}
              id={sec.id}
              className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-sm transition-colors hover:border-white/15"
            >
              <h2 className="font-display text-lg sm:text-xl font-bold text-white mb-4">
                {sec.title}
              </h2>
              <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{sec.content}</div>
            </article>
          ))}
        </div>

        {/* Related Policies Navigation */}
        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 mb-12">
          <h3 className="font-display text-base font-bold text-white mb-3 text-center sm:text-left">
            Related Legal &amp; Policy Resources
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <Link
              href="/terms-and-conditions"
              className="px-4 py-3 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/15 text-xs font-medium text-zinc-300 hover:text-white transition-all"
            >
              📜 Terms &amp; Conditions
            </Link>
            <Link
              href="/disclaimer"
              className="px-4 py-3 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/15 text-xs font-medium text-zinc-300 hover:text-white transition-all"
            >
              ⚠️ Disclaimer &amp; Notice
            </Link>
            <Link
              href="/about"
              className="px-4 py-3 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/15 text-xs font-medium text-zinc-300 hover:text-white transition-all"
            >
              ✨ About BiosStyle
            </Link>
          </div>
        </section>

        {/* Footer Support Prompt */}
        <section className="text-center rounded-3xl border border-white/10 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-transparent p-8 backdrop-blur-sm">
          <h3 className="font-display text-lg font-bold text-white mb-2">
            Questions About Our Privacy Practices?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mb-4">
            We are always happy to clarify any data policy questions.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-semibold transition-all"
          >
            Contact Support Team
          </Link>
        </section>
      </div>
    </main>
  );
}
