import type { Metadata } from "next";
import Link from "next/link";
import { InstagramDownloaderForm } from "@/components/tools/InstagramDownloaderForm";
import { HowToDownloadGuide } from "@/components/tools/HowToDownloadGuide";
import { ToolFeaturesGrid } from "@/components/tools/ToolFeaturesGrid";
import { ToolFaqSection } from "@/components/tools/ToolFaqSection";
import type { ToolFaqItem } from "@/components/tools/ToolFaqSection";
import { LegalDisclaimer } from "@/components/tools/LegalDisclaimer";
import { RelatedToolsGrid } from "@/components/tools/RelatedToolsGrid";
import { JsonLdScript } from "@/components/common/JsonLdScript";

export const metadata: Metadata = {
  title: "Instagram Story Saver – Download Stories & Highlights (2026)",
  description:
    "Free online Instagram Story Saver. Perform instant Instagram story video download and Instagram highlights download in 1080p HD MP4 and JPG before they expire. 100% free with no watermark.",
  keywords: [
    "instagram story video download",
    "instagram highlights download",
    "instagram story saver",
    "download instagram story",
    "save instagram stories",
    "instagram highlight downloader",
    "download instagram highlights",
  ],
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
  alternates: {
    canonical: "https://www.biosstyle.com/tools/instagram-story-saver",
  },
  openGraph: {
    title: "Instagram Story Saver – Download Stories & Highlights (2026)",
    description:
      "Save public Instagram stories and permanent highlights in full HD MP4 video or JPG photo before 24 hours expire.",
    url: "https://www.biosstyle.com/tools/instagram-story-saver",
    type: "website",
    siteName: "BiosStyle",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram Story Saver – Instagram Story Video Download Free",
    description:
      "Save Instagram stories and highlights in 1080p HD MP4 format directly to your phone or computer.",
  },
};

/* ── Story-specific FAQs (10 total) ── */
const storyFaqs: ToolFaqItem[] = [
  {
    q: "How to perform an Instagram story video download on iPhone?",
    a: "Open the Instagram app, view the public story you want to save, tap Share, and select 'Copy Link'. Paste the link into our Instagram story saver above and tap 'Save Story'. In Safari, tap 'Download Video (MP4)' to complete your Instagram story video download directly to your Files or Camera Roll.",
  },
  {
    q: "How does Instagram highlights download work on Android?",
    a: "Copy the link to the Instagram Highlight you wish to save, paste the URL into our downloader box above, and click 'Save Story'. Tap 'Download HD Video' to finish your Instagram highlights download straight to your Android Gallery.",
  },
  {
    q: "Can I download Instagram Stories anonymously?",
    a: "Yes! Using our web downloader does not notify the story author, allowing you to perform an Instagram story video download or photo save privately without your profile appearing in their viewer list.",
  },
  {
    q: "Can I do an Instagram highlights download for entire albums?",
    a: "Yes! Simply copy the URL of any public Highlight collection, paste it into our tool, and you can download the full-resolution video clips and photos with high speed.",
  },
  {
    q: "What format and resolution are downloaded story videos?",
    a: "All story videos are extracted in original 1080x1920 Full HD MP4 format with audio, ensuring your Instagram story video download preserves studio clarity.",
  },
  {
    q: "Do I need to install an app for Instagram highlights download?",
    a: "No app installation is required! BiosStyle runs 100% online in your web browser, allowing fast Instagram highlights download on iPhone, Android, Windows PC, and Mac.",
  },
  {
    q: "Can I download stories from private Instagram accounts?",
    a: "No. To protect user privacy and respect copyright standards, our Instagram story saver only processes publicly accessible Instagram stories and highlights.",
  },
  {
    q: "Is this Instagram story video download service free?",
    a: "Yes! Our Instagram story video download tool is 100% free with unlimited downloads, no watermarks, and no registration required.",
  },
  {
    q: "How long do I have to download an Instagram Story?",
    a: "Regular Instagram stories expire after 24 hours. You can perform an Instagram story video download anytime while the story remains active. For permanent content, use our Instagram highlights download feature.",
  },
  {
    q: "Are downloaded story videos watermarked?",
    a: "No! Every file saved via our Instagram story video download tool is completely clean with zero watermarks, logos, or author tags.",
  },
];

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.biosstyle.com/tools/instagram-story-saver#breadcrumb",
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
        {
          "@type": "ListItem",
          position: 3,
          name: "Instagram Story Saver",
          item: "https://www.biosstyle.com/tools/instagram-story-saver",
        },
      ],
    },
    {
      "@type": "WebApplication",
      "@id": "https://www.biosstyle.com/tools/instagram-story-saver#app",
      name: "Instagram Story Saver",
      url: "https://www.biosstyle.com/tools/instagram-story-saver",
      description:
        "Free online tool to perform Instagram story video download and Instagram highlights download in Full HD 1080p MP4 without watermark.",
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
    {
      "@type": "BreadcrumbList",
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
          name: "Free Instagram Tools",
          item: "https://www.biosstyle.com/tools",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Instagram Story Saver",
          item: "https://www.biosstyle.com/tools/instagram-story-saver",
        },
      ],
    },
  ],
};

export default function InstagramStorySaverPage() {
  return (
    <>
      <JsonLdScript data={jsonLdData} id="story-saver-jsonld" />

      <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground pt-10 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <header className="max-w-4xl mx-auto text-center pt-8 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 backdrop-blur-md mb-6">
            <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-xs font-bold tracking-wide uppercase text-purple-300">
              📸 Instagram Story &amp; Highlight Saver · 2026
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-5">
            <span className="bg-gradient-to-r from-[#c084fc] via-[#a855f7] to-[#06b6d4] bg-clip-text text-transparent">
              Instagram Story Saver
            </span>
            <br />
            <span className="text-white">Save Stories &amp; Highlights in Full HD</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-10">
            Never miss an expiring moment. Use BiosStyle for fast{" "}
            <strong className="text-white">Instagram story video download</strong> and{" "}
            <strong className="text-white">Instagram highlights download</strong> in original 1080p
            MP4 and JPG format — 100% free with no watermark.
          </p>

          <InstagramDownloaderForm
            toolType="story"
            placeholderText="Paste Instagram story or highlight link (e.g. https://www.instagram.com/stories/...)"
            buttonLabel="Save Story"
          />
        </header>

        <div className="max-w-5xl mx-auto">
          {/* Step-by-Step Guide */}
          <HowToDownloadGuide />

          {/* Key Features Grid */}
          <ToolFeaturesGrid />

          {/* ══════════════════════════════════════════════════════════════════
              SEO CONTENT SECTIONS — 5 Rich Sections for Targeted Keywords
              ══════════════════════════════════════════════════════════════════ */}

          {/* Section 1: The Complete Guide to Instagram Story Video Download */}
          <section aria-labelledby="story-guide-heading" className="my-16 sm:my-20">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-10 backdrop-blur-xl space-y-6 text-zinc-300 leading-relaxed text-sm sm:text-base">
              <h2
                id="story-guide-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-white mb-4"
              >
                The Complete Guide to Instagram Story Video Download &amp; Highlights
              </h2>

              <p>
                Instagram stories are where creators and friends share their most authentic,
                behind-the-scenes moments, daily updates, and time-sensitive announcements. Because
                regular stories disappear after exactly 24 hours, having a dependable method for{" "}
                <strong className="text-white">Instagram story video download</strong> is essential
                if you want to preserve precious memories, tutorial clips, or creator insights
                before they vanish forever.
              </p>

              <p>
                In addition to temporary stories, profile highlights serve as permanent curated
                collections. With BiosStyle, performing an{" "}
                <strong className="text-white">Instagram highlights download</strong> is fast,
                intuitive, and completely free. Our cloud service extracts the original 1080p video
                stream and high-resolution photo assets directly from Instagram&apos;s servers
                without compression or watermarking.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 space-y-2">
                  <div className="font-bold text-white text-base">Full HD Video</div>
                  <p className="text-xs text-zinc-400">
                    Saves video stories in original 1080x1920 vertical MP4 format with crystal-clear
                    audio tracks.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 space-y-2">
                  <div className="font-bold text-white text-base">Anonymous Viewing</div>
                  <p className="text-xs text-zinc-400">
                    Download and save stories privately without alerting the author or appearing in
                    story view counts.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 space-y-2">
                  <div className="font-bold text-white text-base">Highlight Albums</div>
                  <p className="text-xs text-zinc-400">
                    Easily extract permanent profile highlight albums in full clarity on any
                    browser.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Instagram Story Video Download in Full HD 1080p */}
          <section aria-labelledby="story-video-hd-heading" className="my-16 sm:my-20">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-10 backdrop-blur-xl space-y-5 text-zinc-300 leading-relaxed text-sm sm:text-base">
              <h2
                id="story-video-hd-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-white mb-2"
              >
                Instagram Story Video Download — Save 1080p MP4 Videos with Audio
              </h2>

              <p>
                When you screen-record an Instagram story on your mobile phone, the resulting video
                often captures system icons, navigation bars, and compressed 720p streams. In
                contrast, our dedicated{" "}
                <strong className="text-white">Instagram story video download</strong> engine
                extracts the unedited source video file from Instagram&apos;s content delivery
                network.
              </p>

              <p>
                Whether you need an{" "}
                <strong className="text-white">Instagram story video download</strong> for an
                inspirational quote clip, an artist announcement, or a friend&apos;s travel video,
                BiosStyle delivers the pristine MP4 file with zero watermarks and original stereo
                sound intact.
              </p>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                <h3 className="font-display text-base font-bold text-white mb-3">
                  Key Advantages of BiosStyle Story Downloader:
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-zinc-400">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-0.5">•</span>
                    <span>Original 1080p (1080×1920) vertical video stream preservation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-0.5">•</span>
                    <span>High-bitrate AAC audio tracks captured without desynchronization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-0.5">•</span>
                    <span>Zero added watermarks, site logos, or author overlays</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3: Instagram Highlights Download */}
          <section aria-labelledby="highlights-download-heading" className="my-16 sm:my-20">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-10 backdrop-blur-xl space-y-5 text-zinc-300 leading-relaxed text-sm sm:text-base">
              <h2
                id="highlights-download-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-white mb-2"
              >
                Instagram Highlights Download — Archive Permanent Profile Highlights
              </h2>

              <p>
                Story highlights allow users to save their favorite stories permanently on their
                profiles. Whether you are archiving your own highlights or saving valuable
                educational tutorials from creators, our{" "}
                <strong className="text-white">Instagram highlights download</strong> feature makes
                the process seamless.
              </p>

              <p>
                Simply copy the URL of the public highlight cover or slide, paste it into the tool,
                and complete your{" "}
                <strong className="text-white">Instagram highlights download</strong> in seconds.
                You can extract individual videos or photo slides at full resolution.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3 rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                  <span className="text-purple-400 font-bold text-base mt-0.5">1</span>
                  <div>
                    <span className="font-bold text-white block text-sm">Copy Highlight Link</span>
                    <p className="text-xs text-zinc-400">
                      Navigate to the creator&apos;s profile, tap on the Highlight circle, tap
                      Share, and select &quot;Copy Link&quot;.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                  <span className="text-purple-400 font-bold text-base mt-0.5">2</span>
                  <div>
                    <span className="font-bold text-white block text-sm">Paste in BiosStyle</span>
                    <p className="text-xs text-zinc-400">
                      Paste the link into our input box above and tap &quot;Save Story&quot; to
                      fetch the high-definition media.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                  <span className="text-purple-400 font-bold text-base mt-0.5">3</span>
                  <div>
                    <span className="font-bold text-white block text-sm">
                      Download HD Video or Photo
                    </span>
                    <p className="text-xs text-zinc-400">
                      Tap Download to save the file directly to your phone gallery or computer
                      storage.
                    </p>
                  </div>
                </div>
              </div>

              <p>
                With BiosStyle, your{" "}
                <strong className="text-white">Instagram highlights download</strong> is always
                fast, secure, and completely free.
              </p>
            </div>
          </section>

          {/* Section 4: Device Guide for Story & Highlight Downloads */}
          <section aria-labelledby="device-story-heading" className="my-16 sm:my-20">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-10 backdrop-blur-xl space-y-5 text-zinc-300 leading-relaxed text-sm sm:text-base">
              <h2
                id="device-story-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-white mb-2"
              >
                How to Save Stories on iPhone, Android &amp; Desktop PC
              </h2>

              <p>
                Our web tool works across all mobile and desktop operating systems. Here is the
                step-by-step workflow:
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                  <h3 className="font-display text-base font-bold text-white mb-2">
                    📱 iPhone &amp; iPad (iOS Safari)
                  </h3>
                  <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-zinc-400">
                    <li>Copy the story or highlight link in the Instagram app</li>
                    <li>Open Safari and visit BiosStyle Instagram Story Saver</li>
                    <li>Paste the link and tap &quot;Save Story&quot;</li>
                    <li>
                      Tap &quot;Download Video (MP4)&quot; &rarr; Share &rarr; &quot;Save
                      Video&quot; to save directly to Photos
                    </li>
                  </ol>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                  <h3 className="font-display text-base font-bold text-white mb-2">
                    🤖 Android (Chrome / Samsung Internet)
                  </h3>
                  <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-zinc-400">
                    <li>Copy the public story or highlight URL from Instagram</li>
                    <li>Open Chrome, visit BiosStyle, and paste the URL</li>
                    <li>
                      Tap &quot;Save Story&quot; &rarr; &quot;Download Video&quot; to save to your
                      phone Gallery
                    </li>
                  </ol>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                  <h3 className="font-display text-base font-bold text-white mb-2">
                    💻 Windows PC &amp; Mac
                  </h3>
                  <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-zinc-400">
                    <li>Copy the story URL from your desktop web browser</li>
                    <li>Paste into BiosStyle and click &quot;Save Story&quot;</li>
                    <li>Save the MP4 video or JPG photo to your Downloads folder</li>
                  </ol>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Why BiosStyle is the #1 Story Saver */}
          <section aria-labelledby="why-story-heading" className="my-16 sm:my-20">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-10 backdrop-blur-xl space-y-5 text-zinc-300 leading-relaxed text-sm sm:text-base">
              <h2
                id="why-story-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-white mb-2"
              >
                Why BiosStyle is the Best Online Story &amp; Highlight Saver
              </h2>

              <p>
                Experience fast, anonymous, and unrestricted media saving. Whether you need an
                instant <strong className="text-white">Instagram story video download</strong> or an
                archival <strong className="text-white">Instagram highlights download</strong>,
                BiosStyle provides:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: "100% Free & Unlimited",
                    desc: "Save as many stories and highlights as you need with no download limits or daily caps.",
                    icon: "♾️",
                  },
                  {
                    title: "Fast 3-Second Processing",
                    desc: "Our high-speed servers fetch story media instantly without annoying delays.",
                    icon: "⚡",
                  },
                  {
                    title: "No App Installation",
                    desc: "Runs directly in your mobile or desktop web browser — zero storage bloat.",
                    icon: "📱",
                  },
                  {
                    title: "Completely Anonymous",
                    desc: "View and save public stories without your username appearing on the viewer list.",
                    icon: "🔒",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{item.icon}</span>
                      <span className="font-bold text-white text-sm">{item.title}</span>
                    </div>
                    <p className="text-xs text-zinc-400">{item.desc}</p>
                  </div>
                ))}
              </div>

              <p>
                Explore our full suite of creator tools:{" "}
                <Link
                  href="/tools/instagram-video-downloader"
                  className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
                >
                  Instagram Video Downloader
                </Link>
                ,{" "}
                <Link
                  href="/tools/instagram-reel-downloader"
                  className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
                >
                  Instagram Reel Downloader
                </Link>
                , and{" "}
                <Link
                  href="/tools/instagram-audio-downloader"
                  className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
                >
                  Instagram Audio Downloader
                </Link>
                .
              </p>
            </div>
          </section>

          {/* FAQ Section */}
          <ToolFaqSection
            faqs={storyFaqs}
            title="Instagram Story Saver FAQs"
            subtitle="Common questions about saving Instagram stories and highlights."
          />

          {/* Disclaimer & DMCA Notice */}
          <LegalDisclaimer />

          {/* Related Tools Grid */}
          <RelatedToolsGrid />
        </div>
      </main>
    </>
  );
}
