import type { Metadata } from "next";
import Link from "next/link";
import { Film, Video, Music, UserCheck, Sparkles, ArrowRight, BookOpen, Smile } from "lucide-react";

import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Free Instagram Tools – Downloaders & Bio Generators",
  description:
    "Explore our free collection of online Instagram tools. Download videos and reels in 1080p HD, save stories, extract MP3 audio, and generate aesthetic bios and captions.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
  alternates: {
    canonical: "https://www.biosstyle.com/tools",
  },
  openGraph: {
    title: "Free Instagram Tools – Downloaders & Bio Generators",
    description:
      "All-in-one suite of free Instagram creator tools. Download 1080p reels, convert videos to MP3, and save photos with zero watermark.",
    url: "https://www.biosstyle.com/tools",
    type: "website",
    siteName: "BiosStyle",
  },
};

const toolsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.biosstyle.com/tools#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.biosstyle.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Instagram Tools",
          item: "https://www.biosstyle.com/tools",
        },
      ],
    },
    {
      "@type": "CollectionPage",
      "@id": "https://www.biosstyle.com/tools#webpage",
      name: "Free Instagram Tools Hub",
      url: "https://www.biosstyle.com/tools",
      description:
        "All-in-one suite of free Instagram creator tools including video downloaders, reel savers, photo downloaders, and audio extractors.",
      mainEntity: {
        "@type": "ItemList",
        name: "Free Instagram Downloader Tools",
        numberOfItems: 5,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Instagram Video Downloader",
            url: "https://www.biosstyle.com/tools/instagram-video-downloader",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Instagram Reel Downloader",
            url: "https://www.biosstyle.com/tools/instagram-reel-downloader",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Instagram Photo Downloader",
            url: "https://www.biosstyle.com/tools/instagram-photo-downloader",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Instagram Story Saver",
            url: "https://www.biosstyle.com/tools/instagram-story-saver",
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Instagram Audio Downloader",
            url: "https://www.biosstyle.com/tools/instagram-audio-downloader",
          },
        ],
      },
    },
  ],
};

export default function ToolsIndexPage() {
  const tools = [
    {
      title: "Instagram Video Downloader",
      desc: "Download any Instagram video in original 1080p Full HD MP4 format with no watermark.",
      href: "/tools/instagram-video-downloader",
      icon: Video,
      badge: "Popular HD",
      accent: "from-fuchsia-500 to-pink-500",
    },
    {
      title: "Instagram Reel Downloader",
      desc: "Save viral Instagram Reels with crystal-clear audio to your camera roll or PC.",
      href: "/tools/instagram-reel-downloader",
      icon: Film,
      badge: "Trending",
      accent: "from-pink-500 to-rose-500",
    },
    {
      title: "Instagram Photo Downloader",
      desc: "Download full-resolution photos, carousels, and profile pictures in high-quality JPG.",
      href: "/tools/instagram-photo-downloader",
      icon: Sparkles,
      badge: "High Res",
      accent: "from-violet-500 to-purple-500",
    },
    {
      title: "Instagram Story Saver",
      desc: "Download and archive public Instagram stories and profile highlights anonymously.",
      href: "/tools/instagram-story-saver",
      icon: UserCheck,
      badge: "Anonymous",
      accent: "from-purple-500 to-indigo-500",
    },
    {
      title: "Instagram Audio Extractor",
      desc: "Convert and download background music and trending sounds from Reels to high-quality MP3.",
      href: "/tools/instagram-audio-downloader",
      icon: Music,
      badge: "Audio MP3",
      accent: "from-cyan-500 to-blue-500",
    },
    {
      title: "Instagram Bio Quotes & Styler",
      desc: "10,000+ curated attitude, VIP, love, stylish, and Hindi bio quotes for your profile.",
      href: "/bios",
      icon: BookOpen,
      badge: "10K+ Quotes",
      accent: "from-amber-500 to-orange-500",
    },
    {
      title: "Aesthetic Captions Generator",
      desc: "Find trending, funny, self-love, and attitude captions for selfies, reels, and photo posts.",
      href: "/captions",
      icon: Smile,
      badge: "Captions",
      accent: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <>
      <JsonLdScript data={toolsJsonLd} id="tools-hub-jsonld" />
      <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground pt-12 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-1.5 backdrop-blur-md mb-6">
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
            <span className="text-xs font-bold tracking-wide uppercase text-fuchsia-300">
              Free Creator Tools Suite
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
              Free Instagram Tools
            </span>
            <br />
            <span className="text-white">Downloaders, Savers & Generators</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed">
            High-performance online utilities built for Instagram creators, influencers, and users.
            100% free, no app required, and unlimited use.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.title}
                href={tool.href}
                className="group relative rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-fuchsia-950/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`inline-flex rounded-2xl bg-gradient-to-tr ${tool.accent} p-3.5 text-white shadow-lg`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    {tool.badge && (
                      <span className="rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-bold text-zinc-300">
                        {tool.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-lg font-bold text-white group-hover:text-fuchsia-300 transition-colors mb-2.5">
                    {tool.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{tool.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-bold text-zinc-300 group-hover:text-white transition-colors">
                  <span>Launch Tool</span>
                  <ArrowRight className="w-4 h-4 text-fuchsia-400 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </>
  );
}
