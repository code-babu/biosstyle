import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ShieldCheck,
  Scale,
  Copyright,
  Mail,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Disclaimer — BiosStyle | Non-Affiliation & Content Policy",
  description:
    "Official BiosStyle Disclaimer. Learn about our non-affiliation with Instagram / Meta Platforms, fair use content policy, copyright guidelines, and advertising disclosures.",
  keywords: [
    "biosstyle disclaimer",
    "instagram bio disclaimer",
    "meta non affiliation disclaimer",
    "fair use social media captions",
    "biosstyle dmca copyright",
  ],
  alternates: { canonical: "https://www.biosstyle.com/disclaimer" },
  openGraph: {
    title: "Disclaimer — BiosStyle Non-Affiliation & Content Notice",
    description:
      "Important legal notice, Meta Platforms non-affiliation disclaimer, and fair use guidelines for BiosStyle.",
    url: "https://www.biosstyle.com/disclaimer",
    type: "website",
    siteName: "BiosStyle",
  },
};

const SECTIONS = [
  {
    id: "meta-affiliation",
    title: "1. Non-Affiliation Disclaimer (Instagram & Meta Platforms, Inc.)",
    content: (
      <>
        <p className="mb-3">
          <strong className="text-white">BiosStyle (biosstyle.com)</strong> is an independent,
          community-focused creative resource and publication. We are{" "}
          <strong className="text-white">
            NOT affiliated, associated, authorized, endorsed by, or in any way officially connected
          </strong>{" "}
          with <strong className="text-white">Instagram</strong>,{" "}
          <strong className="text-white">Meta Platforms, Inc.</strong>, or any of their
          subsidiaries, parent companies, or corporate affiliates.
        </p>
        <p className="mb-3">
          The official Instagram service is accessible exclusively at{" "}
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-400 hover:underline inline-flex items-center gap-1"
          >
            <span>instagram.com</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          .
        </p>
        <p>
          The names &ldquo;Instagram&rdquo;, &ldquo;Meta&rdquo;, &ldquo;Reels&rdquo;, as well as
          related logos, badges, product names, and registered trademarks belong exclusively to Meta
          Platforms, Inc. Their reference on this website is purely for descriptive, nominative, and
          educational purposes to describe social media formatting compatibility.
        </p>
      </>
    ),
  },
  {
    id: "general-content",
    title: "2. Creative, Educational & Personal Use Only",
    content: (
      <>
        <p className="mb-3">
          All materials published on BiosStyle — including Instagram bios, aesthetic captions,
          stylish usernames, shayari, and profile picture (DP) galleries — are curated solely for
          general inspiration, entertainment, and personal social media customization.
        </p>
        <p className="mb-3">
          We provide these collections to help creators, students, and everyday social media users
          express their personal identity online. Nothing published on this website constitutes
          legal, financial, relationship, or professional counseling advice.
        </p>
        <p>
          Motivational quotes, fitness captions, and self-love affirmations represent artistic and
          cultural expression and should never replace qualified professional advice.
        </p>
      </>
    ),
  },
  {
    id: "copyright-dmca",
    title: "3. Copyright, Fair Use & DMCA Takedown Notice",
    content: (
      <>
        <p className="mb-3">
          BiosStyle deeply respects the intellectual property rights of poets, writers,
          photographers, and content creators worldwide.
        </p>
        <p className="mb-3">
          Quotes, shayari couplets, suvichar, and popular slogans published on this site are either
          derived from public domain cultural folklore, historical literature, submitted by our
          creative community, or used under the doctrine of Fair Use for commentary, review, and
          educational purposes. Profile picture (DP) images are curated from royalty-free public
          domains, licensed stock, or generated as digital art for profile preview demonstration.
        </p>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 mb-3">
          <p className="text-white font-semibold mb-1">
            Notice &amp; Takedown Procedure (DMCA Compliance):
          </p>
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-2">
            If you are a copyright owner or an authorized agent and believe that any content, image,
            or text appearing on BiosStyle infringes upon your copyright, please notify our
            editorial team immediately with the following details:
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-zinc-400">
            <li>
              Identification and specific URL of the copyrighted work claimed to be infringed.
            </li>
            <li>Proof of ownership or legal authorization to act on behalf of the owner.</li>
            <li>Your contact information (name, email address, phone number).</li>
          </ul>
        </div>
        <p>
          Send all DMCA and copyright notices to:{" "}
          <a
            href="mailto:contact@biosstyle.com"
            className="text-pink-400 hover:underline font-mono"
          >
            contact@biosstyle.com
          </a>
          . We promptly investigate all verifiable claims and remove or credit infringing materials
          within 24 to 48 business hours.
        </p>
      </>
    ),
  },
  {
    id: "advertising-adsense",
    title: "4. Third-Party Advertising & Google AdSense Disclosure",
    content: (
      <>
        <p className="mb-3">
          To maintain BiosStyle as a 100% free resource for all users without paywalls or paid
          subscriptions, we display advertisements served by third-party advertising partners,
          including <strong className="text-white">Google AdSense</strong>.
        </p>
        <p className="mb-3">
          These third-party ad networks may use cookies, web beacons, and similar tracking
          technologies (including the DoubleClick DART cookie) to serve ads based on your prior
          visits to our website and other sites across the Internet.
        </p>
        <p className="mb-3">
          The presence of an advertisement on BiosStyle does not constitute an endorsement,
          guarantee, or recommendation by BiosStyle of the advertised product, service, company, or
          claims. We do not inspect or certify external commercial offers.
        </p>
        <p>
          For instructions on how to manage or opt out of personalized advertising cookies, please
          review our{" "}
          <Link href="/privacy-policy" className="text-pink-400 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    id: "external-links",
    title: "5. External Links & Third-Party Websites Disclaimer",
    content: (
      <>
        <p className="mb-3">
          BiosStyle may contain links to external websites, social networks, or third-party web
          services that are not provided, monitored, or maintained by BiosStyle.
        </p>
        <p className="mb-3">
          Please note that BiosStyle does not guarantee the accuracy, relevance, timeliness,
          security, or completeness of any information on external websites. Following any external
          link is done at your own discretion and risk.
        </p>
        <p>
          We strongly encourage you to review the privacy policies and terms of any third-party
          platforms you visit.
        </p>
      </>
    ),
  },
  {
    id: "warranty-limitation",
    title: "6. &ldquo;As-Is&rdquo; Information & Limitation of Liability",
    content: (
      <>
        <p className="mb-3">
          All information on this website is provided on an{" "}
          <strong className="text-white">&ldquo;as is&rdquo;</strong> and{" "}
          <strong className="text-white">&ldquo;as available&rdquo;</strong> basis without
          warranties of any kind, either express or implied, including but not limited to implied
          warranties of merchantability, fitness for a particular purpose, or non-infringement.
        </p>
        <p className="mb-3">
          While our editorial team rigorously tests fonts, Unicode text layouts, and character
          counts for Instagram bio compatibility, platform software updates by mobile OS vendors or
          Instagram may occasionally cause unexpected formatting variations.
        </p>
        <p>
          In no event shall BiosStyle, its owners, contributors, or partners be liable for any
          direct, indirect, incidental, special, consequential, or punitive damages arising from the
          use of, or inability to use, any content provided on this website.
        </p>
      </>
    ),
  },
  {
    id: "updates",
    title: "7. Modifications & Inquiries",
    content: (
      <>
        <p className="mb-3">
          We reserve the right to amend, update, or revise this Disclaimer at any time without prior
          notice. Any modifications become effective immediately upon posting to this page. Your
          continued use of the website following any update signifies your acceptance of the revised
          terms.
        </p>
        <p>
          If you have any questions or require further clarification regarding this Disclaimer,
          please visit our{" "}
          <Link href="/contact" className="text-pink-400 hover:underline">
            Contact Page
          </Link>{" "}
          or email us directly at{" "}
          <a
            href="mailto:contact@biosstyle.com"
            className="text-pink-400 hover:underline font-mono"
          >
            contact@biosstyle.com
          </a>
          .
        </p>
      </>
    ),
  },
];

const disclaimerJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Disclaimer — BiosStyle",
  description:
    "Official BiosStyle Disclaimer: Non-affiliation notice with Meta Platforms / Instagram, fair use policy, and advertising guidelines.",
  url: "https://www.biosstyle.com/disclaimer",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
    logo: "https://www.biosstyle.com/logo/transparent-logo.png",
  },
};

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <JsonLdScript data={disclaimerJsonLd} />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-br from-amber-500/15 via-pink-500/15 to-transparent blur-[130px] rounded-full"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <section className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-6">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Legal Notice &amp; Compliance</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white mb-4">
            Website <span className="text-gradient-neon">Disclaimer</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Please read this legal disclaimer carefully before utilizing the content, templates, or
            services provided across BiosStyle.
          </p>

          <div className="inline-flex items-center gap-2 mt-4 px-3 py-1 rounded-full bg-white/5 text-zinc-400 text-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Last Updated: 2026 Edition</span>
          </div>
        </section>

        {/* Highlights Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center">
            <ShieldCheck className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
            <div className="font-semibold text-sm text-white">Independent Platform</div>
            <div className="text-xs text-zinc-400">Not affiliated with Meta or Instagram</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center">
            <Copyright className="w-5 h-5 text-pink-400 mx-auto mb-1.5" />
            <div className="font-semibold text-sm text-white">Fair Use &amp; DMCA</div>
            <div className="text-xs text-zinc-400">Respecting all intellectual property</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center">
            <Scale className="w-5 h-5 text-cyan-400 mx-auto mb-1.5" />
            <div className="font-semibold text-sm text-white">AdSense Compliant</div>
            <div className="text-xs text-zinc-400">Transparent advertising disclosures</div>
          </div>
        </div>

        {/* Disclaimer Sections */}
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
              href="/terms-and-conditions"
              className="px-4 py-3 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/15 text-xs font-medium text-zinc-300 hover:text-white transition-all"
            >
              📜 Terms &amp; Conditions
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
        <section className="text-center rounded-3xl border border-white/10 bg-gradient-to-r from-amber-500/10 via-pink-500/10 to-transparent p-8 backdrop-blur-sm">
          <Mail className="w-8 h-8 text-amber-400 mx-auto mb-3" />
          <h3 className="font-display text-lg font-bold text-white mb-2">
            Have a Legal or Editorial Question?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mb-5">
            Reach out to our compliance and editorial support team directly. We are happy to assist.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-semibold transition-all"
            >
              Contact Support
            </Link>
            <a
              href="mailto:contact@biosstyle.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pink-500/20 hover:bg-pink-500/30 border border-pink-500/30 text-pink-300 text-xs font-semibold transition-all font-mono"
            >
              contact@biosstyle.com
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
