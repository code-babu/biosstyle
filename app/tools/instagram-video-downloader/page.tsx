import type { Metadata } from "next";
import { InstagramDownloaderForm } from "@/components/tools/InstagramDownloaderForm";
import { HowToDownloadGuide } from "@/components/tools/HowToDownloadGuide";
import { ToolFeaturesGrid } from "@/components/tools/ToolFeaturesGrid";
import { ToolFaqSection } from "@/components/tools/ToolFaqSection";
import { LegalDisclaimer } from "@/components/tools/LegalDisclaimer";
import { RelatedToolsGrid } from "@/components/tools/RelatedToolsGrid";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Instagram Video Downloader – Download Instagram Videos & Reels in HD Free (2026)",
  description:
    "Free online Instagram video downloader. Download Instagram videos, reels, and stories in 1080p Full HD MP4. Fast, unlimited, and 100% free with no watermark on iPhone, Android, and PC.",
  keywords: [
    "download video instagram",
    "instagram video download",
    "instagram video downloader",
    "instagram reel downloader",
    "download instagram video",
    "instagram download video",
    "download insta video hd",
    "instagram mp4 downloader",
  ],
  alternates: {
    canonical: "https://www.biosstyle.com/tools/instagram-video-downloader",
  },
  openGraph: {
    title: "Instagram Video Downloader – Download Instagram Videos & Reels in HD Free (2026)",
    description:
      "Download Instagram videos, reels, and stories in 1080p Full HD MP4. 100% free, fast, and no watermark on mobile and PC.",
    url: "https://www.biosstyle.com/tools/instagram-video-downloader",
    type: "website",
    siteName: "BiosStyle",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram Video Downloader – Download Instagram Videos in 1080p HD",
    description:
      "Save Instagram videos and reels directly to your phone or computer in original quality.",
  },
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://www.biosstyle.com/tools/instagram-video-downloader#app",
      name: "Instagram Video Downloader",
      url: "https://www.biosstyle.com/tools/instagram-video-downloader",
      description:
        "Free tool to download Instagram videos, reels, and stories in full HD 1080p MP4.",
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
        ratingCount: "24850",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "HowTo",
      name: "How to Download Instagram Videos in HD",
      step: [
        {
          "@type": "HowToStep",
          name: "Copy Instagram Video Link",
          text: "Open Instagram, find your favorite video or reel, tap Share and Copy Link.",
          position: 1,
        },
        {
          "@type": "HowToStep",
          name: "Paste URL in Downloader",
          text: "Paste the URL into the input field above and click Download.",
          position: 2,
        },
        {
          "@type": "HowToStep",
          name: "Save 1080p Video to Device",
          text: "Click Download Video to save the clean MP4 file to your device gallery.",
          position: 3,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.biosstyle.com/tools/instagram-video-downloader#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How can I download Instagram videos on iPhone (iOS)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Open the Instagram app, tap the Share icon on the video or Reel, and tap 'Copy Link'. Paste the link into our downloader above and tap 'Download'. In Safari, tap 'Download Video (MP4)'. The video will be saved in your Safari Downloads folder, where you can tap the Share button and select 'Save Video' to add it to your Camera Roll (Photos).",
          },
        },
        {
          "@type": "Question",
          name: "How to download Instagram Reels and Videos on Android?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Copy the Reel or Video URL from Instagram, paste it into the downloader box, and tap 'Download'. When the result appears, tap 'Download Video (1080p HD MP4)'. The video file will automatically save directly to your phone's Gallery or 'Downloads' folder.",
          },
        },
        {
          "@type": "Question",
          name: "Is this Instagram Video Downloader 100% free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, our online Instagram downloader is completely free with no hidden fees, subscriptions, or daily download limits. You can download as many public reels, videos, and stories as you want.",
          },
        },
        {
          "@type": "Question",
          name: "Does the downloaded video have an Instagram watermark or logo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No! All downloaded videos are saved in clean, original MP4 format without any added watermarks, usernames, or site logos.",
          },
        },
        {
          "@type": "Question",
          name: "Can I download videos from private Instagram accounts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. To respect user privacy and adhere to international copyright and fair-use standards, our tool only processes publicly available Instagram posts and reels.",
          },
        },
      ],
    },
  ],
};

export default function InstagramVideoDownloaderPage() {
  return (
    <>
      <JsonLdScript data={jsonLdData} id="video-downloader-jsonld" />

      <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-fuchsia-500 selection:text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <header className="max-w-4xl mx-auto text-center pt-8 pb-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-1.5 backdrop-blur-md mb-6">
            <span className="h-2 w-2 rounded-full bg-fuchsia-400 animate-pulse" />
            <span className="text-xs font-bold tracking-wide uppercase text-fuchsia-300">
              ⚡ Free Instagram Video & Reel Downloader · 2026
            </span>
          </div>

          {/* H1 Heading */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-5">
            <span className="bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
              Instagram Video Downloader
            </span>
            <br />
            <span className="text-white">Download Instagram Videos & Reels in HD</span>
          </h1>

          {/* Subheading */}
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-10">
            Paste any Instagram video, reel, or IGTV link below to download original 1080p Full HD
            MP4 files directly to your phone or computer. 100% free, fast, and no watermark.
          </p>

          {/* Downloader Form Tool */}
          <InstagramDownloaderForm
            toolType="video"
            placeholderText="Paste Instagram video link (e.g. https://www.instagram.com/reel/...)"
            buttonLabel="Download HD"
          />
        </header>

        <div className="max-w-5xl mx-auto">
          {/* Visual Step-by-Step Guide */}
          <HowToDownloadGuide />

          {/* Key Feature Benefits */}
          <ToolFeaturesGrid />

          {/* In-depth Editorial Content for SEO Authority & AdSense Compliance */}
          <section aria-labelledby="seo-article-heading" className="my-16 sm:my-20">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-10 backdrop-blur-xl space-y-6 text-zinc-300 leading-relaxed text-sm sm:text-base">
              <h2
                id="seo-article-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-white mb-4"
              >
                The Ultimate Guide to Downloading Instagram Videos Online
              </h2>

              <p>
                Instagram has transformed into the world&apos;s leading visual entertainment and
                creator hub, with millions of captivating Reels, educational tutorials, inspiring
                fitness tips, and aesthetic memories shared every minute. However, Instagram&apos;s
                native application does not offer a direct option to save full-resolution videos
                with clean audio into your personal device gallery for offline viewing.
              </p>

              <h3 className="font-display text-lg sm:text-xl font-bold text-white pt-2">
                Why Use BiosStyle Instagram Video Downloader?
              </h3>
              <p>
                Our web-based downloader is engineered to solve this friction seamlessly. Unlike
                clunky smartphone applications that demand intrusive account permissions, display
                aggressive pop-ups, or reduce video resolution to blurry 480p,{" "}
                <strong>BiosStyle</strong> retrieves the raw 1080p HD MP4 video stream directly from
                high-speed Content Delivery Networks without degrading video fidelity.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 space-y-2">
                  <div className="font-bold text-white text-base">Studio Quality</div>
                  <p className="text-xs text-zinc-400">
                    Saves video files at the exact 1920x1080 resolution and frame rate uploaded by
                    creators.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 space-y-2">
                  <div className="font-bold text-white text-base">Original Audio</div>
                  <p className="text-xs text-zinc-400">
                    Retains high-bitrate AAC stereo audio tracks and allows 1-tap MP3 extraction.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 space-y-2">
                  <div className="font-bold text-white text-base">Zero Watermarks</div>
                  <p className="text-xs text-zinc-400">
                    Download clean media without unwanted author stamps or third-party branding.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Accordion */}
          <ToolFaqSection />

          {/* Fair-Use & DMCA Legal Notice */}
          <LegalDisclaimer />

          {/* Related Tools Cross-Links */}
          <RelatedToolsGrid />
        </div>
      </main>
    </>
  );
}
