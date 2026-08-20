import type { Metadata } from "next";
import { InstagramDownloaderForm } from "@/components/tools/InstagramDownloaderForm";
import { HowToDownloadGuide } from "@/components/tools/HowToDownloadGuide";
import { ToolFeaturesGrid } from "@/components/tools/ToolFeaturesGrid";
import { ToolFaqSection } from "@/components/tools/ToolFaqSection";
import { LegalDisclaimer } from "@/components/tools/LegalDisclaimer";
import { RelatedToolsGrid } from "@/components/tools/RelatedToolsGrid";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Instagram Audio Downloader – Extract & Download Reel Music to MP3 (Free)",
  description:
    "Free online Instagram Audio Downloader. Extract and download high-quality MP3 audio tracks and trending background music from any Instagram Reel or Video in 1-click.",
  keywords: [
    "instagram audio downloader",
    "download audio from instagram reel",
    "extract audio from instagram video",
    "instagram reel audio download mp3",
    "save instagram reel music",
  ],
  alternates: {
    canonical: "https://www.biosstyle.com/tools/instagram-audio-downloader",
  },
  openGraph: {
    title: "Instagram Audio Downloader – Extract Reel Music to MP3",
    description:
      "Extract and save trending background audio from any Instagram Reel in high-bitrate MP3.",
    url: "https://www.biosstyle.com/tools/instagram-audio-downloader",
    type: "website",
    siteName: "BiosStyle",
  },
};

export default function InstagramAudioDownloaderPage() {
  return (
    <>
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Instagram Audio Downloader",
          url: "https://www.biosstyle.com/tools/instagram-audio-downloader",
          description:
            "Free tool to extract and download MP3 music from Instagram reels and videos.",
          applicationCategory: "MultimediaApplication",
        }}
        id="audio-downloader-jsonld"
      />

      <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-fuchsia-500 selection:text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8">
        <header className="max-w-4xl mx-auto text-center pt-8 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-md mb-6">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-bold tracking-wide uppercase text-cyan-300">
              🎵 Instagram MP3 Audio & Music Extractor
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-5">
            <span className="bg-gradient-to-r from-[#22d3ee] via-[#38bdf8] to-[#818cf8] bg-clip-text text-transparent">
              Instagram Audio Downloader
            </span>
            <br />
            <span className="text-white">Extract & Save Reel Music to MP3</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-10">
            Found a trending song on Instagram Reels? Paste the link below to convert and download
            the high-quality 320kbps MP3 audio file directly to your device.
          </p>

          <InstagramDownloaderForm
            toolType="audio"
            placeholderText="Paste Instagram Reel or Video URL to extract MP3..."
            buttonLabel="Extract Audio"
          />
        </header>

        <div className="max-w-5xl mx-auto">
          <HowToDownloadGuide />
          <ToolFeaturesGrid />
          <ToolFaqSection />
          <LegalDisclaimer />
          <RelatedToolsGrid />
        </div>
      </main>
    </>
  );
}
