import type { Metadata } from "next";
import Link from "next/link";
import { FileCheck, Scale, ShieldAlert, CheckCircle2 } from "lucide-react";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Terms and Conditions — BiosStyle | Usage Guidelines",
  description:
    "Terms and Conditions for BiosStyle. Learn the guidelines for using our free Instagram bios, captions, usernames, and profile picture DP galleries.",
  keywords: [
    "biosstyle terms and conditions",
    "instagram bio terms",
    "instagram caption usage",
    "biosstyle rules",
  ],
  alternates: { canonical: "https://www.biosstyle.com/terms-and-conditions" },
  openGraph: {
    title: "Terms and Conditions — BiosStyle",
    description: "Clear guidelines and conditions for using BiosStyle content.",
    url: "https://www.biosstyle.com/terms-and-conditions",
    type: "website",
    siteName: "BiosStyle",
  },
};

const SECTIONS = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: (
      <>
        <p className="mb-3">
          By accessing and using <strong className="text-white">BiosStyle (biosstyle.com)</strong>,
          you acknowledge and agree to comply with these Terms and Conditions. If you do not agree
          with any part of these terms, please discontinue use of the website.
        </p>
        <p>
          These terms govern all visitors browsing or utilizing our Instagram bios, captions,
          stylish usernames, and profile picture DP galleries.
        </p>
      </>
    ),
  },
  {
    id: "services",
    title: "2. Description of Services",
    content: (
      <>
        <p className="mb-3">BiosStyle provides free online resources, including:</p>
        <ul className="list-disc list-inside space-y-1.5 text-zinc-400 mb-3">
          <li>Curated Instagram bio collections with 1-click copy functionality</li>
          <li>Trending and aesthetic Instagram captions categorized by theme and vibe</li>
          <li>Aesthetic, cool, and attitude-based Instagram usernames with meaning guides</li>
          <li>
            High-resolution DP (Display Picture) galleries with live profile preview simulator
          </li>
        </ul>
        <p>
          All content is offered free of charge without mandatory user accounts or subscriptions.
        </p>
      </>
    ),
  },
  {
    id: "disclaimer-meta",
    title: "3. Non-Affiliation with Meta Platforms / Instagram",
    content: (
      <p>
        BiosStyle is an independent creative platform and is{" "}
        <strong className="text-white">
          not affiliated, associated, authorized, endorsed by, or in any way officially connected
          with Instagram or Meta Platforms, Inc.
        </strong>{" "}
        The official Instagram website can be found at instagram.com. All product and company names
        are trademarks or registered trademarks of their respective holders.
      </p>
    ),
  },
  {
    id: "permitted-use",
    title: "4. Permitted Personal Use",
    content: (
      <>
        <p className="mb-3">You are granted a worldwide, revocable license to:</p>
        <ul className="list-disc list-inside space-y-1.5 text-zinc-400 mb-3">
          <li>Copy and paste text bios and captions to your personal social media profiles</li>
          <li>Use suggested usernames for personal or creator accounts</li>
          <li>Download DP images for your own social media profile avatars</li>
        </ul>
        <p>
          You may not scrape, mirror, or repackage our curated database for resale or automated
          re-distribution without prior written permission.
        </p>
      </>
    ),
  },
  {
    id: "disclaimer-liability",
    title: "5. Disclaimer of Warranties & Limitation of Liability",
    content: (
      <p>
        All content and tools on BiosStyle are provided &quot;as is&quot; and &quot;as
        available&quot; without warranties of any kind. BiosStyle does not guarantee uninterrupted
        or error-free operation and shall not be liable for any direct or indirect damages arising
        from the use of our site or content.
      </p>
    ),
  },
  {
    id: "modifications",
    title: "6. Modifications to Terms",
    content: (
      <p>
        BiosStyle reserves the right to revise these Terms and Conditions at any time. Continued use
        of the website following any changes signifies your acceptance of the updated terms. For
        inquiries, please visit our{" "}
        <Link href="/contact" className="text-pink-400 hover:underline">
          Contact Us
        </Link>{" "}
        page.
      </p>
    ),
  },
];

const termsJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Terms and Conditions — BiosStyle",
  description: "Terms and conditions for using BiosStyle services and content.",
  url: "https://www.biosstyle.com/terms-and-conditions",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <JsonLdScript data={termsJsonLd} />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-br from-pink-500/15 via-purple-600/15 to-transparent blur-[130px] rounded-full"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <section className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-6">
            <Scale className="w-3.5 h-3.5" />
            <span>Clear Guidelines &amp; Fair Use</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white mb-4">
            Terms and Conditions
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Please read these terms carefully before using BiosStyle. They govern your use of our
            free bios, captions, usernames, and DP tools.
          </p>

          <div className="inline-flex items-center gap-2 mt-4 px-3 py-1 rounded-full bg-white/5 text-zinc-400 text-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Effective Date: 2026 Edition</span>
          </div>
        </section>

        {/* Highlight disclaimer banner */}
        <div className="rounded-2xl border border-pink-500/20 bg-pink-500/5 p-4 mb-10 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
          <p className="text-xs text-zinc-300 leading-relaxed">
            <strong className="text-white">Important Notice:</strong> BiosStyle is an independent
            content resource and is not affiliated with, endorsed by, or associated with Instagram
            or Meta Platforms, Inc.
          </p>
        </div>

        {/* Terms Sections */}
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
              href="/privacy-policy"
              className="px-4 py-3 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/15 text-xs font-medium text-zinc-300 hover:text-white transition-all"
            >
              🔒 Privacy Policy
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

        {/* Footer Support Card */}
        <section className="text-center rounded-3xl border border-white/10 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-transparent p-8 backdrop-blur-sm">
          <FileCheck className="w-8 h-8 text-pink-400 mx-auto mb-2" />
          <h3 className="font-display text-lg font-bold text-white mb-2">Have a Legal Inquiry?</h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mb-4">
            If you have any questions regarding intellectual property or terms of service, please
            reach out to us directly.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-semibold transition-all"
          >
            Contact Team
          </Link>
        </section>
      </div>
    </main>
  );
}
