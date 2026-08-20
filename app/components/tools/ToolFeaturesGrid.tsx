import React from "react";
import { Sparkles, Shield, Zap, Video, CheckCircle, Smartphone } from "lucide-react";

export const ToolFeaturesGrid: React.FC = () => {
  const features = [
    {
      icon: Video,
      title: "1080p Full HD Quality",
      desc: "Download Instagram videos and reels in their original studio upload resolution without compression or quality loss.",
      color: "from-fuchsia-500 to-pink-500",
    },
    {
      icon: Sparkles,
      title: "No Watermark Added",
      desc: "Get clean video files free of any intrusive app logos, author overlays, or watermarks.",
      color: "from-purple-500 to-indigo-500",
    },
    {
      icon: Zap,
      title: "Fast & Unlimited Downloads",
      desc: "No daily limits or throttling. Download as many videos, reels, and stories as you need at maximum speed.",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Shield,
      title: "100% Safe & Private",
      desc: "No Instagram login or password required. We never store or track your personal downloads.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Smartphone,
      title: "Compatible with All Devices",
      desc: "Runs smoothly in your browser on iPhone (iOS Safari), Android (Chrome/Samsung), Windows, Mac, and Linux.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: CheckCircle,
      title: "Original MP3 Audio Included",
      desc: "Extract and download the exact trending background music and audio track from any Instagram reel.",
      color: "from-rose-500 to-fuchsia-500",
    },
  ];

  return (
    <section aria-labelledby="features-heading" className="my-16 sm:my-20">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-xs font-bold text-purple-300 mb-3">
          <span>Key Features</span>
        </div>
        <h2
          id="features-heading"
          className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3"
        >
          Why Use Our Free Instagram Downloader?
        </h2>
        <p className="text-sm sm:text-base text-zinc-400">
          The fastest and most reliable online tool to save Instagram media directly to your device.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title || i}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/15 hover:bg-white/[0.04]"
            >
              <div
                className={`inline-flex rounded-xl bg-gradient-to-tr ${feature.color} p-3 text-white shadow-lg mb-4`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{feature.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
