"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ToolFaqItem {
  q: string;
  a: string;
}

interface ToolFaqSectionProps {
  faqs?: ToolFaqItem[];
  title?: string;
  subtitle?: string;
}

export const defaultToolFaqs: ToolFaqItem[] = [
  {
    q: "How can I download Instagram videos on iPhone (iOS)?",
    a: "Open the Instagram app, tap the Share icon on the video or Reel, and tap 'Copy Link'. Paste the link into our downloader above and tap 'Download'. In Safari, tap 'Download Video (MP4)'. The video will be saved in your Safari Downloads folder, where you can tap the Share button and select 'Save Video' to add it to your Camera Roll (Photos).",
  },
  {
    q: "How to download Instagram Reels and Videos on Android?",
    a: "Copy the Reel or Video URL from Instagram, paste it into the downloader box, and tap 'Download'. When the result appears, tap 'Download Video (1080p HD MP4)'. The video file will automatically save directly to your phone's Gallery or 'Downloads' folder.",
  },
  {
    q: "Is this Instagram Video Downloader 100% free to use?",
    a: "Yes, our online Instagram downloader is completely free with no hidden fees, subscriptions, or daily download limits. You can download as many public reels, videos, and stories as you want.",
  },
  {
    q: "Does the downloaded video have an Instagram watermark or logo?",
    a: "No! All downloaded videos are saved in clean, original MP4 format without any added watermarks, usernames, or site logos.",
  },
  {
    q: "Can I download videos from private Instagram accounts?",
    a: "No. To respect user privacy and adhere to international copyright and fair-use standards, our tool only processes publicly available Instagram posts and reels.",
  },
  {
    q: "Do I need to install any software or log in to my Instagram account?",
    a: "No software installation or account login is required. The tool runs 100% in your web browser on mobile, tablet, and desktop without sharing any personal credentials.",
  },
  {
    q: "Can I extract only the audio (MP3) from an Instagram Reel?",
    a: "Yes! Once you paste the Reel link, you can click 'Extract MP3 Audio' to download just the background sound and music track.",
  },
];

export const ToolFaqSection: React.FC<ToolFaqSectionProps> = ({
  faqs = defaultToolFaqs,
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about downloading Instagram videos and reels.",
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section aria-labelledby="faq-heading" className="my-16 sm:my-20">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-bold text-cyan-300 mb-3">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Need Help?</span>
        </div>
        <h2
          id="faq-heading"
          className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3"
        >
          {title}
        </h2>
        <p className="text-sm sm:text-base text-zinc-400">{subtitle}</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3.5">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.q || idx}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left text-sm sm:text-base font-bold text-white hover:text-fuchsia-300 transition-colors"
                aria-expanded={isOpen}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 shrink-0 text-zinc-400 transition-transform duration-200",
                    isOpen && "rotate-180 text-fuchsia-400"
                  )}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/[0.04]">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
