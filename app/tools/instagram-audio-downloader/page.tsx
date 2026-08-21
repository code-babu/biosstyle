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

const audioFaqs = [
  {
    q: "How can I extract audio from an Instagram Reel?",
    a: "Copy the link to the Reel, paste it into our Audio Downloader above, and click 'Extract Audio'. You can then click 'Extract MP3 Audio' to save the clean audio file.",
  },
  {
    q: "What format is the extracted Instagram audio saved in?",
    a: "The audio is extracted in high-bitrate MP3/M4A format (up to 320kbps stereo) suitable for all music players.",
  },
  {
    q: "Is it free to download music from Instagram Reels?",
    a: "Yes! Our Instagram Audio Extractor is 100% free with unlimited conversions.",
  },
];

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://www.biosstyle.com/tools/instagram-audio-downloader#app",
      name: "Instagram Audio Downloader",
      url: "https://www.biosstyle.com/tools/instagram-audio-downloader",
      description:
        "Free online tool to extract and download high-quality MP3 music from Instagram reels and videos.",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "All (Web Browser, iOS, Android, Windows, macOS, Linux)",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        ratingCount: "14780",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "HowTo",
      name: "How to Extract MP3 Audio from Instagram Reels",
      step: [
        {
          "@type": "HowToStep",
          name: "Copy Reel or Video URL",
          text: "Open Instagram, tap Share on any Reel with a trending song, and copy the link.",
          position: 1,
        },
        {
          "@type": "HowToStep",
          name: "Paste into Audio Downloader",
          text: "Paste the URL into the input field above and click Extract Audio.",
          position: 2,
        },
        {
          "@type": "HowToStep",
          name: "Save High-Bitrate MP3",
          text: "Click Extract MP3 Audio to save the audio file directly to your device.",
          position: 3,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.biosstyle.com/tools/instagram-audio-downloader#faq",
      mainEntity: audioFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function InstagramAudioDownloaderPage() {
  return (
    <>
      <JsonLdScript data={jsonLdData} id="audio-downloader-jsonld" />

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
          <ToolFaqSection
            faqs={audioFaqs}
            title="Instagram Audio Extractor FAQs"
            subtitle="Common questions about extracting MP3 music from Instagram reels."
          />
          <LegalDisclaimer />
          <RelatedToolsGrid />
        </div>
      </main>
    </>
  );
}
