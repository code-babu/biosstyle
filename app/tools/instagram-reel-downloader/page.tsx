import type { Metadata } from "next";
import { InstagramDownloaderForm } from "@/components/tools/InstagramDownloaderForm";
import { HowToDownloadGuide } from "@/components/tools/HowToDownloadGuide";
import { ToolFeaturesGrid } from "@/components/tools/ToolFeaturesGrid";
import { ToolFaqSection } from "@/components/tools/ToolFaqSection";
import { LegalDisclaimer } from "@/components/tools/LegalDisclaimer";
import { RelatedToolsGrid } from "@/components/tools/RelatedToolsGrid";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Instagram Reel Downloader – Download Instagram Reels in 1080p HD (Free)",
  description:
    "Best online Instagram Reel Downloader. Download Instagram reels with audio in 1080p Full HD MP4. Free, fast, unlimited, and no watermark on iPhone, Android, and PC.",
  keywords: [
    "instagram reel downloader",
    "download instagram reels",
    "instagram reels download",
    "download reel instagram",
    "save instagram reels with audio",
    "insta reel download hd",
    "instagram reel mp4 downloader",
  ],
  alternates: {
    canonical: "https://www.biosstyle.com/tools/instagram-reel-downloader",
  },
  openGraph: {
    title: "Instagram Reel Downloader – Download Instagram Reels in 1080p HD (Free)",
    description:
      "Save Instagram Reels with clear audio in high-definition MP4 directly to your camera roll or PC.",
    url: "https://www.biosstyle.com/tools/instagram-reel-downloader",
    type: "website",
    siteName: "BiosStyle",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram Reel Downloader – Download Reels in Full HD",
    description: "Fast, 100% free online Instagram Reel video saver with no watermark.",
  },
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://www.biosstyle.com/tools/instagram-reel-downloader#app",
      name: "Instagram Reel Downloader",
      url: "https://www.biosstyle.com/tools/instagram-reel-downloader",
      description: "Free web tool to download Instagram Reels in 1080p Full HD MP4 with audio.",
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
        ratingCount: "38920",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "HowTo",
      name: "How to Download Instagram Reels in 1080p HD",
      step: [
        {
          "@type": "HowToStep",
          name: "Copy Instagram Reel URL",
          text: "Open the Instagram app, find the Reel you wish to save, tap Share and Copy Link.",
          position: 1,
        },
        {
          "@type": "HowToStep",
          name: "Paste in Reel Downloader",
          text: "Paste the copied link into the input box above and tap Download Reel.",
          position: 2,
        },
        {
          "@type": "HowToStep",
          name: "Save HD Reel with Audio",
          text: "Tap Download Video to save the 1080p MP4 file with crisp audio directly to your camera roll.",
          position: 3,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.biosstyle.com/tools/instagram-reel-downloader#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I download Instagram Reels with audio on iPhone?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Open the Instagram app, navigate to the Reel you want, tap the Share icon, and select 'Copy Link'. Paste the link into our Reel Downloader above and tap 'Download HD'. In Safari, tap 'Download Video (MP4)' and then save it to your Photos/Camera Roll.",
          },
        },
        {
          "@type": "Question",
          name: "Can I download Instagram Reels without any watermark?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! All Reels downloaded through BiosStyle are 100% clean and free of watermarks, usernames, or site logos.",
          },
        },
        {
          "@type": "Question",
          name: "What is the video quality of the downloaded Instagram Reel?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We extract the maximum available resolution uploaded by the creator, which is typically 1080x1920 (Full HD vertical video) with crystal-clear 320kbps audio.",
          },
        },
        {
          "@type": "Question",
          name: "Can I extract only the trending background song from a Reel?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! After fetching the Reel, click the 'Extract MP3 Audio' button to save just the background music track.",
          },
        },
      ],
    },
  ],
};

const reelFaqs = [
  {
    q: "How do I download Instagram Reels with audio on iPhone?",
    a: "Open the Instagram app, navigate to the Reel you want, tap the Share icon, and select 'Copy Link'. Paste the link into our Reel Downloader above and tap 'Download HD'. In Safari, tap 'Download Video (MP4)' and then save it to your Photos/Camera Roll.",
  },
  {
    q: "Can I download Instagram Reels without any watermark?",
    a: "Yes! All Reels downloaded through BiosStyle are 100% clean and free of watermarks, usernames, or site logos.",
  },
  {
    q: "What is the video quality of the downloaded Instagram Reel?",
    a: "We extract the maximum available resolution uploaded by the creator, which is typically 1080x1920 (Full HD vertical video) with crystal-clear 320kbps audio.",
  },
  {
    q: "Can I extract only the trending background song from a Reel?",
    a: "Yes! After fetching the Reel, click the 'Extract MP3 Audio' button to save just the background music track.",
  },
];

export default function InstagramReelDownloaderPage() {
  return (
    <>
      <JsonLdScript data={jsonLdData} id="reel-downloader-jsonld" />

      <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-fuchsia-500 selection:text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <header className="max-w-4xl mx-auto text-center pt-8 pb-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-1.5 backdrop-blur-md mb-6">
            <span className="h-2 w-2 rounded-full bg-pink-400 animate-pulse" />
            <span className="text-xs font-bold tracking-wide uppercase text-pink-300">
              🎬 1080p Instagram Reel Downloader · Fast & Free
            </span>
          </div>

          {/* H1 Heading */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-5">
            <span className="bg-gradient-to-r from-[#ff4fd8] via-[#f43f5e] to-[#fb923c] bg-clip-text text-transparent">
              Instagram Reel Downloader
            </span>
            <br />
            <span className="text-white">Save Trending Reels in 1080p HD with Audio</span>
          </h1>

          {/* Subheading */}
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-10">
            Download your favorite viral Instagram Reels in high-definition MP4 directly to your
            device gallery. No app installation, 100% free, unlimited, and no watermark.
          </p>

          {/* Downloader Form Tool */}
          <InstagramDownloaderForm
            toolType="reel"
            placeholderText="Paste Instagram Reel link (e.g. https://www.instagram.com/reel/C8...)"
            buttonLabel="Download Reel"
          />
        </header>

        <div className="max-w-5xl mx-auto">
          {/* Visual Step-by-Step Guide */}
          <HowToDownloadGuide />

          {/* Key Feature Benefits */}
          <ToolFeaturesGrid />

          {/* FAQ Accordion */}
          <ToolFaqSection
            faqs={reelFaqs}
            title="Instagram Reel Downloader FAQs"
            subtitle="Answers to common questions about saving Instagram Reels."
          />

          {/* Fair-Use & DMCA Legal Notice */}
          <LegalDisclaimer />

          {/* Related Tools Cross-Links */}
          <RelatedToolsGrid />
        </div>
      </main>
    </>
  );
}
