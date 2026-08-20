import React from "react";
import Link from "next/link";
import {
  Film,
  Music,
  Image as ImageIcon,
  BookOpen,
  Sparkles,
  ArrowRight,
  UserCheck,
} from "lucide-react";

export const RelatedToolsGrid: React.FC = () => {
  const tools = [
    {
      title: "Instagram Reel Downloader",
      desc: "Download high-definition 1080p Instagram Reels without watermark in 1-click.",
      href: "/tools/instagram-reel-downloader",
      icon: Film,
      badge: "Popular",
      color: "from-pink-500 to-rose-500",
    },
    {
      title: "Instagram Story Saver",
      desc: "Save and download public Instagram stories and highlights before they expire.",
      href: "/tools/instagram-story-saver",
      icon: UserCheck,
      badge: "Trending",
      color: "from-purple-500 to-indigo-500",
    },
    {
      title: "Instagram Audio Downloader",
      desc: "Extract and convert Instagram reel background audio & music directly to MP3.",
      href: "/tools/instagram-audio-downloader",
      icon: Music,
      badge: "Audio HD",
      color: "from-cyan-500 to-teal-500",
    },
    {
      title: "Instagram Photo Downloader",
      desc: "Download full-resolution Instagram post photos, carousels, and gallery slides.",
      href: "/tools/instagram-photo-downloader",
      icon: ImageIcon,
      badge: "Full Res",
      color: "from-amber-500 to-orange-500",
    },
    {
      title: "Instagram Bio Quotes & Ideas",
      desc: "Discover 10,000+ attitude, stylish, love, and VIP bio quotes for Instagram profiles.",
      href: "/bios",
      icon: BookOpen,
      badge: "500K+ Views",
      color: "from-fuchsia-500 to-purple-500",
    },
    {
      title: "Aesthetic Instagram Captions",
      desc: "Browse trending captions for selfies, couples, friends, and viral Reels.",
      href: "/captions",
      icon: Sparkles,
      badge: "Trending",
      color: "from-emerald-500 to-cyan-500",
    },
  ];

  return (
    <section aria-labelledby="related-tools-heading" className="my-16 sm:my-20">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-bold text-fuchsia-300 mb-3">
          <span>More Free Tools</span>
        </div>
        <h2
          id="related-tools-heading"
          className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3"
        >
          Explore All Free Instagram Tools
        </h2>
        <p className="text-sm sm:text-base text-zinc-400">
          Supercharge your Instagram presence with our complete suite of creators tools.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.title}
              href={tool.href}
              className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-xl hover:shadow-fuchsia-950/20"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`inline-flex rounded-xl bg-gradient-to-tr ${tool.color} p-3 text-white shadow-md`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                {tool.badge && (
                  <span className="rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-300">
                    {tool.badge}
                  </span>
                )}
              </div>

              <h3 className="font-display text-base font-bold text-white group-hover:text-fuchsia-300 transition-colors mb-2 flex items-center justify-between">
                <span>{tool.title}</span>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-fuchsia-400 group-hover:translate-x-1 transition-all" />
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{tool.desc}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
