import type { Metadata } from "next";
import { InstagramDownloaderForm } from "@/components/tools/InstagramDownloaderForm";
import { HowToDownloadGuide } from "@/components/tools/HowToDownloadGuide";
import { ToolFeaturesGrid } from "@/components/tools/ToolFeaturesGrid";
import { ToolFaqSection } from "@/components/tools/ToolFaqSection";
import { LegalDisclaimer } from "@/components/tools/LegalDisclaimer";
import { RelatedToolsGrid } from "@/components/tools/RelatedToolsGrid";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Instagram Story Saver – Download Instagram Stories & Highlights Online",
  description:
    "Free online Instagram Story Saver. Download and save public Instagram stories and highlights anonymously in full HD MP4/JPG before they expire. Fast & 100% free.",
  keywords: [
    "instagram story saver",
    "download instagram story",
    "save instagram stories",
    "instagram story downloader",
    "download insta story hd",
    "instagram highlight downloader",
  ],
  alternates: {
    canonical: "https://www.biosstyle.com/tools/instagram-story-saver",
  },
  openGraph: {
    title: "Instagram Story Saver – Download Instagram Stories & Highlights Online",
    description:
      "Save public Instagram stories and highlights in high-definition video or photo format before 24 hours expire.",
    url: "https://www.biosstyle.com/tools/instagram-story-saver",
    type: "website",
    siteName: "BiosStyle",
  },
};

const storyFaqs = [
  {
    q: "Can I download Instagram Stories anonymously?",
    a: "Yes! Using our web downloader does not notify the story author, allowing you to view and save public stories privately.",
  },
  {
    q: "Can I save Instagram Highlights using this tool?",
    a: "Yes! Simply copy the link to any public Highlight or Story slide, paste it into the downloader, and save the video or image directly.",
  },
  {
    q: "Do I need to login to Instagram to download stories?",
    a: "No login or password is required. You only need the public link to the story or reel.",
  },
];

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://www.biosstyle.com/tools/instagram-story-saver#app",
      name: "Instagram Story Saver",
      url: "https://www.biosstyle.com/tools/instagram-story-saver",
      description:
        "Free online tool to download and archive public Instagram stories and highlights in HD.",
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
        ratingCount: "19340",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "HowTo",
      name: "How to Save Instagram Stories Online",
      step: [
        {
          "@type": "HowToStep",
          name: "Copy Instagram Story Link",
          text: "Open Instagram, navigate to the public story or highlight, tap Share and Copy Link.",
          position: 1,
        },
        {
          "@type": "HowToStep",
          name: "Paste in Story Saver",
          text: "Paste the copied story URL into the input field above and tap Save Story.",
          position: 2,
        },
        {
          "@type": "HowToStep",
          name: "Download HD Media",
          text: "Click Download to save the original high-resolution photo or MP4 video directly to your gallery.",
          position: 3,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.biosstyle.com/tools/instagram-story-saver#faq",
      mainEntity: storyFaqs.map((faq) => ({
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

export default function InstagramStorySaverPage() {
  return (
    <>
      <JsonLdScript data={jsonLdData} id="story-saver-jsonld" />

      <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-fuchsia-500 selection:text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8">
        <header className="max-w-4xl mx-auto text-center pt-8 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 backdrop-blur-md mb-6">
            <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-xs font-bold tracking-wide uppercase text-purple-300">
              📸 Instagram Story & Highlight Saver
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-5">
            <span className="bg-gradient-to-r from-[#c084fc] via-[#a855f7] to-[#06b6d4] bg-clip-text text-transparent">
              Instagram Story Saver
            </span>
            <br />
            <span className="text-white">Save Stories & Highlights in Full HD</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-10">
            Never miss an expiring story. Paste any public Instagram story, reel, or highlight link
            to save high-resolution photos and videos to your device.
          </p>

          <InstagramDownloaderForm
            toolType="story"
            placeholderText="Paste Instagram story link (e.g. https://www.instagram.com/stories/...)"
            buttonLabel="Save Story"
          />
        </header>

        <div className="max-w-5xl mx-auto">
          <HowToDownloadGuide />
          <ToolFeaturesGrid />
          <ToolFaqSection
            faqs={storyFaqs}
            title="Instagram Story Saver FAQs"
            subtitle="Common questions about saving Instagram stories."
          />
          <LegalDisclaimer />
          <RelatedToolsGrid />
        </div>
      </main>
    </>
  );
}
