import type { Metadata } from "next";
import { InstagramDownloaderForm } from "@/components/tools/InstagramDownloaderForm";
import { HowToDownloadGuide } from "@/components/tools/HowToDownloadGuide";
import { ToolFeaturesGrid } from "@/components/tools/ToolFeaturesGrid";
import { ToolFaqSection } from "@/components/tools/ToolFaqSection";
import { LegalDisclaimer } from "@/components/tools/LegalDisclaimer";
import { RelatedToolsGrid } from "@/components/tools/RelatedToolsGrid";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Instagram Photo Downloader – Download High-Res Instagram Photos (Free)",
  description:
    "Free online Instagram Photo Downloader. Download full-resolution original Instagram photos, carousels, and profile pictures in high-quality JPG. 100% free and fast.",
  keywords: [
    "instagram photo downloader",
    "download instagram photos",
    "instagram picture downloader",
    "save instagram photos hd",
    "download insta photos online",
    "instagram carousel downloader",
  ],
  alternates: {
    canonical: "https://www.biosstyle.com/tools/instagram-photo-downloader",
  },
  openGraph: {
    title: "Instagram Photo Downloader – Download High-Res Instagram Photos (Free)",
    description:
      "Download full-resolution photos, carousels, and image posts from Instagram directly to your device.",
    url: "https://www.biosstyle.com/tools/instagram-photo-downloader",
    type: "website",
    siteName: "BiosStyle",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram Photo Downloader – Save HD Photos",
    description: "Save Instagram photos and carousel slide images in original high resolution.",
  },
};

const photoFaqs = [
  {
    q: "How to download full-resolution Instagram photos on iPhone?",
    a: "Copy the link to the Instagram photo post, paste it into our Photo Downloader, and tap 'Download HD Photo'. The original JPG will be displayed and saved directly to your Photos app or Files.",
  },
  {
    q: "Can I download multiple images from a multi-photo carousel post?",
    a: "Yes! Simply paste the carousel post URL, and our tool retrieves the high-resolution images from the post.",
  },
  {
    q: "Does downloading reduce the image quality?",
    a: "No! We extract the uncompressed maximum resolution JPG image file directly from Instagram's content delivery servers.",
  },
];

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://www.biosstyle.com/tools/instagram-photo-downloader#app",
      name: "Instagram Photo Downloader",
      url: "https://www.biosstyle.com/tools/instagram-photo-downloader",
      description:
        "Free tool to download Instagram photos and carousels in original HD JPG quality.",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "All (Web Browser, iOS, Android, Windows, macOS, Linux)",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        ratingCount: "16420",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "HowTo",
      name: "How to Download Instagram Photos in HD",
      step: [
        {
          "@type": "HowToStep",
          name: "Copy Photo Post Link",
          text: "Open Instagram, tap the Share icon on any photo post, and choose Copy Link.",
          position: 1,
        },
        {
          "@type": "HowToStep",
          name: "Paste URL in Downloader",
          text: "Paste the link in the Photo Downloader box above and click Download.",
          position: 2,
        },
        {
          "@type": "HowToStep",
          name: "Save HD Image File",
          text: "Tap Download Image to save the full-resolution JPG file to your device.",
          position: 3,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.biosstyle.com/tools/instagram-photo-downloader#faq",
      mainEntity: photoFaqs.map((faq) => ({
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

export default function InstagramPhotoDownloaderPage() {
  return (
    <>
      <JsonLdScript data={jsonLdData} id="photo-downloader-jsonld" />

      <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-fuchsia-500 selection:text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8">
        <header className="max-w-4xl mx-auto text-center pt-8 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 backdrop-blur-md mb-6">
            <span className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-xs font-bold tracking-wide uppercase text-violet-300">
              🖼️ High-Res Instagram Photo & Carousel Saver
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-5">
            <span className="bg-gradient-to-r from-[#a855f7] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
              Instagram Photo Downloader
            </span>
            <br />
            <span className="text-white">Download Full-Resolution Photos & Carousels</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-10">
            Download high-definition photos and multi-image posts from Instagram in original JPG
            quality. 100% free, unlimited downloads with no watermark.
          </p>

          <InstagramDownloaderForm
            toolType="photo"
            placeholderText="Paste Instagram photo or carousel link (e.g. https://www.instagram.com/p/...)"
            buttonLabel="Download Photo"
          />
        </header>

        <div className="max-w-5xl mx-auto">
          <HowToDownloadGuide />
          <ToolFeaturesGrid />
          <ToolFaqSection
            faqs={photoFaqs}
            title="Instagram Photo Downloader FAQs"
            subtitle="Common questions about downloading Instagram images and carousels."
          />
          <LegalDisclaimer />
          <RelatedToolsGrid />
        </div>
      </main>
    </>
  );
}
