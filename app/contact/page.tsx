import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageSquare, HelpCircle, Sparkles, Send, CheckCircle2 } from "lucide-react";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Contact Us — Feedback, Suggestions & Support | BiosStyle",
  description:
    "Get in touch with the BiosStyle team. Have a bio suggestion, caption request, or technical feedback? Reach out to us.",
  keywords: [
    "contact BiosStyle",
    "instagram bio support",
    "suggest instagram bio",
    "biosstyle feedback",
  ],
  alternates: { canonical: "https://www.biosstyle.com/contact" },
  openGraph: {
    title: "Contact Us — BiosStyle Support & Feedback",
    description: "Get in touch with the BiosStyle team for requests, feedback, and collaborations.",
    url: "https://www.biosstyle.com/contact",
    type: "website",
    siteName: "BiosStyle",
  },
};

const CONTACT_TOPICS = [
  {
    icon: Sparkles,
    title: "Suggest New Content",
    desc: "Have a cool bio theme, shayari style, or caption category you want us to add? We love user ideas.",
  },
  {
    icon: HelpCircle,
    title: "Help & Inquiries",
    desc: "Questions about copying text, downloading HD DPs, or using Unicode fonts on Instagram.",
  },
  {
    icon: MessageSquare,
    title: "Report an Issue",
    desc: "Found a broken link, typo, or display bug? Let us know so our team can fix it right away.",
  },
];

const FAQS = [
  {
    q: "How do I copy bios and captions to my profile?",
    a: "Every card on BiosStyle features a one-tap 'Copy' button. Once clicked, the text is instantly placed on your clipboard. Open the Instagram app, tap 'Edit Profile', paste into your Bio or Caption field, and save.",
  },
  {
    q: "Are the bios, captions, and DP photos free to use?",
    a: "Yes, 100% free! All of our content and images are free for personal social media use without any account creation or payment required.",
  },
  {
    q: "How often do you add new trending bios?",
    a: "Our editorial team adds fresh viral bios, aesthetic usernames, and trending caption ideas every week to keep up with current Instagram & TikTok trends.",
  },
  {
    q: "Can I use these for other platforms like WhatsApp or TikTok?",
    a: "Absolutely. All bios, fonts, and captions work seamlessly across WhatsApp About statuses, TikTok bios, Twitter/X profiles, and Facebook bios.",
  },
];

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact BiosStyle",
  description: "Contact the BiosStyle team for feedback, content requests, or support.",
  url: "https://www.biosstyle.com/contact",
  mainEntity: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
    email: "contact@biosstyle.com",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <JsonLdScript data={contactJsonLd} />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-br from-cyan-500/15 via-purple-600/15 to-pink-500/10 blur-[130px] rounded-full"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <section className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-6">
            <Mail className="w-3.5 h-3.5" />
            <span>We&apos;re Here to Help</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white mb-4">
            Get in Touch with <span className="text-gradient-neon">BiosStyle</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Have a content request, a creative suggestion, or feedback on our tools? Reach out to us
            and our team will be delighted to connect.
          </p>
        </section>

        {/* Contact Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {CONTACT_TOPICS.map((topic, i) => {
            const Icon = topic.icon;
            return (
              <div
                key={i}
                className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 transition-all hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-base font-bold text-white mb-2">{topic.title}</h2>
                <p className="text-xs text-zinc-400 leading-relaxed">{topic.desc}</p>
              </div>
            );
          })}
        </section>

        {/* Direct Email Card */}
        <section className="rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-8 sm:p-10 mb-14 text-center backdrop-blur-md">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center mx-auto mb-4 text-white shadow-[0_0_25px_rgba(255,79,216,0.35)]">
            <Send className="w-7 h-7" />
          </div>

          <h2 className="font-display text-2xl font-bold text-white mb-2">Send Us an Email</h2>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-md mx-auto mb-6">
            For all editorial suggestions, partnerships, and bug reports, drop us a direct message:
          </p>

          <a
            href="mailto:contact@biosstyle.com"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-mono text-sm sm:text-base font-medium transition-all hover:scale-[1.02]"
          >
            <Mail className="w-4 h-4 text-pink-400" />
            <span>contact@biosstyle.com</span>
          </a>

          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-zinc-500">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Typical response time: within 24–48 hours</span>
          </div>
        </section>

        {/* Quick FAQ Section */}
        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 sm:p-10 mb-12">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl font-bold text-white mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Quick answers to common questions about BiosStyle.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-colors hover:border-white/10"
              >
                <h3 className="font-display text-sm font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Link Navigation */}
        <section className="text-center text-xs text-zinc-500 space-y-3">
          <p>
            Looking for something specific? Browse our{" "}
            <Link href="/bios" className="text-pink-400 hover:underline">
              Instagram Bios
            </Link>
            ,{" "}
            <Link href="/captions" className="text-cyan-400 hover:underline">
              Viral Captions
            </Link>
            ,{" "}
            <Link href="/usernames" className="text-purple-400 hover:underline">
              Stylish Usernames
            </Link>
            , or{" "}
            <Link href="/dp" className="text-pink-400 hover:underline">
              Profile Pictures
            </Link>
            .
          </p>
          <p className="text-[11px] text-zinc-600">
            Legal &amp; Transparency:{" "}
            <Link href="/privacy-policy" className="text-zinc-400 hover:underline">
              Privacy Policy
            </Link>{" "}
            ·{" "}
            <Link href="/terms-and-conditions" className="text-zinc-400 hover:underline">
              Terms &amp; Conditions
            </Link>{" "}
            ·{" "}
            <Link href="/disclaimer" className="text-zinc-400 hover:underline">
              Disclaimer
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
