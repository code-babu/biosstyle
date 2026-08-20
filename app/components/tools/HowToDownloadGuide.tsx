import React from "react";
import { Copy, ArrowDownToLine, CheckCircle2, Smartphone, Monitor } from "lucide-react";

export const HowToDownloadGuide: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Copy Instagram Video Link",
      desc: "Open the Instagram app or website, find the Reel or Video you want to download, tap the Share icon (paper airplane), and select 'Copy Link'.",
      icon: Copy,
      badge: "Step 1",
    },
    {
      number: "02",
      title: "Paste URL in Downloader",
      desc: "Paste the copied Instagram URL into the input field above and tap the 'Download' button. Our server quickly fetches the high-definition stream.",
      icon: ArrowDownToLine,
      badge: "Step 2",
    },
    {
      number: "03",
      title: "Save HD Video to Device",
      desc: "Tap 'Download Video (MP4)' to instantly save the 1080p full HD file directly to your phone's gallery (Camera Roll) or computer downloads.",
      icon: CheckCircle2,
      badge: "Step 3",
    },
  ];

  return (
    <section aria-labelledby="how-to-heading" className="my-16 sm:my-20">
      <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.03] to-white/[0.01] p-6 sm:p-10 backdrop-blur-xl">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-bold text-fuchsia-300 mb-3">
            <span>Easy 3-Step Process</span>
          </div>
          <h2
            id="how-to-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3"
          >
            How to Download Instagram Videos & Reels
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Save any public Instagram video or reel in crisp 1080p full HD without installing any
            third-party app.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="font-display text-3xl font-black bg-gradient-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
                    {step.number}
                  </div>
                  <div className="rounded-xl bg-white/[0.06] p-2.5 text-fuchsia-400">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Platform Guidance (iOS & Android) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.06]">
          <div className="flex items-start gap-3 rounded-xl bg-white/[0.02] p-4 border border-white/[0.04]">
            <Smartphone className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
            <div className="text-xs text-zinc-400 space-y-1">
              <span className="font-semibold text-white block">iPhone & Android Mobile</span>
              <p>
                On iOS Safari or Android Chrome, videos save directly to your Files or Downloads
                folder and can be saved to your Camera Roll / Photos with one tap.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl bg-white/[0.02] p-4 border border-white/[0.04]">
            <Monitor className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div className="text-xs text-zinc-400 space-y-1">
              <span className="font-semibold text-white block">PC, Mac & Tablets</span>
              <p>
                Files download automatically to your default &quot;Downloads&quot; folder in full
                MP4 format with original audio tracks preserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
