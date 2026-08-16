import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  Heart,
  ShieldCheck,
  Zap,
  Users,
  Compass,
  Quote,
  Image as ImageIcon,
  ArrowRight,
} from "lucide-react";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "About Us — 50,000+ Instagram Bios, Captions, Usernames & DP | BiosStyle",
  description:
    "Learn about BiosStyle — the world's leading free resource for trending Instagram bios, aesthetic captions, stylish usernames, and HD profile picture DPs. Updated for 2026.",
  keywords: [
    "about BiosStyle",
    "instagram bio for girls",
    "instagram bio for boys",
    "instagram captions",
    "instagram dp",
    "instagram usernames",
  ],
  alternates: { canonical: "https://www.biosstyle.com/about" },
  openGraph: {
    title: "About BiosStyle — Free Instagram Bios, Captions & DPs",
    description:
      "BiosStyle provides over 50,000+ curated Instagram bios, viral captions, aesthetic usernames, and HD profile pictures.",
    url: "https://www.biosstyle.com/about",
    type: "website",
    siteName: "BiosStyle",
  },
};

const STATS = [
  { value: "50,000+", label: "Curated Lines", icon: Sparkles },
  { value: "4 Pillars", label: "Bios, Captions, Names, DP", icon: Compass },
  { value: "100%", label: "Free & No Sign-up", icon: Heart },
  { value: "Instant", label: "1-Click Copy", icon: Zap },
];

const PILLARS = [
  {
    title: "Instagram Bios",
    desc: "From attitude and VIP styles to soft girl aesthetics and Hindi shayari — discover 10,000+ bios crafted to make your profile unmissable.",
    icon: Sparkles,
    href: "/bios",
    gradient: "from-pink-500/20 via-purple-500/10 to-transparent",
    border: "border-pink-500/30",
    badge: "10 Sub-Categories",
  },
  {
    title: "Instagram Captions",
    desc: "Pair your reels and photo dumps with savage one-liners, self-love affirmations, romantic couple lines, and nature poetry.",
    icon: Quote,
    href: "/captions",
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    border: "border-cyan-500/30",
    badge: "10 Curated Themes",
  },
  {
    title: "Stylish Usernames",
    desc: "Stand out on the Explore feed with aesthetic, cool, attitude-rich, and rare Instagram handles before someone else takes them.",
    icon: Users,
    href: "/usernames",
    gradient: "from-purple-500/20 via-violet-500/10 to-transparent",
    border: "border-purple-500/30",
    badge: "7 Style Guides",
  },
  {
    title: "HD Profile Pictures (DP)",
    desc: "Browse and download aesthetic, hidden-face, cute, couple, and sad HD profile pictures with built-in Instagram profile simulator.",
    icon: ImageIcon,
    href: "/dp",
    gradient: "from-fuchsia-500/20 via-rose-500/10 to-transparent",
    border: "border-fuchsia-500/30",
    badge: "8 HD Galleries",
  },
];

const VALUES = [
  {
    icon: Zap,
    title: "Effortless Experience",
    desc: "No registrations, no intrusive paywalls, and no complicated steps. Every bio and caption is ready to copy with a single tap.",
  },
  {
    icon: ShieldCheck,
    title: "Trend Accuracy",
    desc: "Our creative team continuously tracks viral Instagram and TikTok micro-trends to keep every collection fresh for 2026.",
  },
  {
    icon: Sparkles,
    title: "Aesthetic Excellence",
    desc: "Every line is formatted with balanced spacing, curated Unicode symbols, and emojis that render perfectly across iOS and Android.",
  },
];

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About BiosStyle",
  description:
    "BiosStyle is the ultimate free creator hub for Instagram bios, captions, usernames, and profile picture DP galleries.",
  url: "https://www.biosstyle.com/about",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
    logo: "https://www.biosstyle.com/logo/biosstyle-logo.webp",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <JsonLdScript data={aboutJsonLd} />

      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-br from-pink-500/15 via-purple-600/15 to-cyan-500/10 blur-[130px] rounded-full"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Hero Section */}
        <section className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Empowering Instagram Creators</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white mb-6 leading-tight">
            Crafting the Perfect First Impression on{" "}
            <span className="text-gradient-neon">Instagram</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            BiosStyle is the free creative platform built to help you express your identity, elevate
            your aesthetic, and find the perfect words for your bio, captions, and profile photos.
          </p>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-5 text-center transition-all hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <Icon className="w-5 h-5 text-pink-400 mx-auto mb-2" />
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-zinc-400 font-medium mt-1">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Mission Section */}
        <section className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-8 sm:p-12 mb-16 backdrop-blur-sm">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
            Our Mission: Words That Match Your Vibe
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-4">
            Your Instagram profile is your digital storefront. Within three seconds of landing on
            your page, visitors make an impression based on your username, display picture, and bio.
          </p>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            We started BiosStyle with a simple belief: finding unique, viral, and authentic lines
            should not take hours of scrolling. We organize, format, and continuously update
            thousands of ideas across every mood, language, and aesthetic vibe so you can copy and
            shine instantly.
          </p>
        </section>

        {/* What We Offer Grid */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              Explore Our 4 Content Pillars
            </h2>
            <p className="text-zinc-400 text-sm max-w-lg mx-auto">
              Everything you need to style your entire social media presence in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={i}
                  href={pillar.href}
                  className={`group rounded-3xl border ${pillar.border} bg-gradient-to-br ${pillar.gradient} p-7 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-pink-300 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-6">{pillar.desc}</p>
                  </div>

                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-pink-400 group-hover:text-pink-300">
                    <span>Browse Collection</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Our Values */}
        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 sm:p-12 mb-16">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Why Creators Choose BiosStyle
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((val, i) => {
              const Icon = val.icon;
              return (
                <div key={i} className="text-center sm:text-left">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center mb-4 mx-auto sm:mx-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">{val.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="text-center rounded-3xl border border-pink-500/30 bg-gradient-to-r from-pink-500/10 via-purple-600/10 to-cyan-500/10 p-8 sm:p-12 backdrop-blur-md">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to Upgrade Your Profile?
          </h2>
          <p className="text-zinc-400 text-sm max-w-md mx-auto mb-6">
            Find your next attitude bio, aesthetic caption, or cute DP right now in one click.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/bios"
              className="px-6 py-3 rounded-full bg-neon-gradient text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(255,79,216,0.35)] hover:scale-[1.03] transition-transform"
            >
              Browse Bios
            </Link>
            <Link
              href="/captions"
              className="px-6 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold backdrop-blur-md transition-all"
            >
              Explore Captions
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
