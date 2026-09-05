"use client";

import React, { useState } from "react";
import {
  Download,
  Copy,
  Check,
  RotateCcw,
  ExternalLink,
  Music,
  Video as VideoIcon,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
} from "lucide-react";
import type { DownloadResultData, MediaItem } from "./InstagramDownloaderForm";

interface DownloadResultCardProps {
  data: DownloadResultData;
  onReset: () => void;
  toolType?: string;
}

export const DownloadResultCard: React.FC<DownloadResultCardProps> = ({ data, onReset }) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const isCarousel = data.mediaType === "carousel" && (data.items?.length || 0) > 1;
  const isVideo = data.mediaType === "video" || (!isCarousel && !!data.videoUrl);

  const primaryDownloadUrl =
    data.proxyDownloadUrl || data.videoUrl || data.posterUrl || data.items?.[0]?.url;

  const handleCopyCaption = async () => {
    if (!data.caption) return;
    try {
      await navigator.clipboard.writeText(data.caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const triggerDownload = (url: string, filename: string, id: string = "primary") => {
    setDownloadingId(id);
    setTimeout(() => setDownloadingId(null), 3000);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const getHeaderBadge = () => {
    if (isCarousel) {
      return {
        icon: <Layers className="w-3.5 h-3.5 text-cyan-400" />,
        text: `Carousel Album (${data.items?.length || 0} items)`,
        color: "bg-cyan-500/10 border-cyan-500/30 text-cyan-400",
      };
    }
    if (isVideo) {
      return {
        icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />,
        text: "Ready for 1080p HD Video Download",
        color: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
      };
    }
    return {
      icon: <ImageIcon className="w-3.5 h-3.5 text-fuchsia-400" />,
      text: "Ready for HD Photo Download",
      color: "bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-400",
    };
  };

  const badge = getHeaderBadge();

  return (
    <div className="rounded-3xl border border-white/[0.15] bg-gradient-to-b from-white/[0.08] to-white/[0.03] p-5 sm:p-7 backdrop-blur-2xl shadow-2xl shadow-purple-950/40">
      {/* Header Badge & Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`rounded-full border px-3 py-1 text-xs font-bold flex items-center gap-1.5 ${badge.color}`}
          >
            {badge.icon}
            <span>{badge.text}</span>
          </div>
          {data.quality && !isCarousel && (
            <span className="rounded-full bg-white/[0.06] border border-white/15 px-3 py-1 text-xs font-semibold text-zinc-300">
              {data.quality}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Download Another</span>
        </button>
      </div>

      {/* Creator & Caption Meta (Common Header) */}
      {(data.author?.username || data.caption) && (
        <div className="mb-6 space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
          {data.author?.username && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-fuchsia-500 to-amber-500 flex items-center justify-center font-bold text-white text-xs uppercase shadow-sm">
                  {data.author.username.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">@{data.author.username}</div>
                  <div className="text-[11px] text-zinc-400">Instagram Creator</div>
                </div>
              </div>

              {data.canonicalUrl && (
                <a
                  href={data.canonicalUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-xs text-zinc-400 hover:text-fuchsia-300 inline-flex items-center gap-1 transition-colors"
                >
                  <span>View on Instagram</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}

          {data.caption && (
            <div className="pt-2 text-xs text-zinc-300 leading-relaxed border-t border-white/[0.06]">
              <p className="line-clamp-3">{data.caption}</p>
              <button
                type="button"
                onClick={handleCopyCaption}
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-zinc-300 hover:text-white hover:bg-white/15 transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Caption Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-fuchsia-400" />
                    <span>Copy Caption</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {/* RENDER MODE 1: CAROUSEL (Multiple Items) */}
      {isCarousel && data.items && data.items.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-zinc-400 pb-1">
            <span className="font-semibold text-zinc-200">
              Select media to download ({data.items.length} items available)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {data.items.map((item: MediaItem, index: number) => {
              const itemIsVideo = item.mediaType === "video";
              const itemDownloadUrl = item.proxyDownloadUrl || item.url;
              const itemFilename =
                item.filename ||
                `instagram_${data.shortcode}_${index + 1}.${itemIsVideo ? "mp4" : "jpg"}`;
              const isThisDownloading = downloadingId === (item.id || `item_${index}`);

              return (
                <div
                  key={item.id || index}
                  className="rounded-2xl border border-white/[0.1] bg-black/40 p-3 flex flex-col justify-between space-y-3 hover:border-white/20 transition-all"
                >
                  {/* Media Thumbnail Container */}
                  <div className="relative rounded-xl overflow-hidden aspect-square bg-zinc-900 border border-white/[0.06] flex items-center justify-center">
                    {itemIsVideo && item.url ? (
                      <video
                        src={item.url}
                        poster={item.posterUrl}
                        controls
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : item.posterUrl || item.url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.posterUrl || item.url}
                        alt={`Slide ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-zinc-500 text-xs">
                        <ImageIcon className="w-8 h-8 mb-1 opacity-50" />
                        <span>Media {index + 1}</span>
                      </div>
                    )}

                    {/* Media Type Badge */}
                    <div className="absolute top-2 left-2 rounded-lg bg-black/70 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-white flex items-center gap-1 border border-white/10">
                      {itemIsVideo ? (
                        <>
                          <VideoIcon className="w-3 h-3 text-cyan-400" />
                          <span>Video #{index + 1}</span>
                        </>
                      ) : (
                        <>
                          <ImageIcon className="w-3 h-3 text-fuchsia-400" />
                          <span>Photo #{index + 1}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Individual Download Button */}
                  <button
                    type="button"
                    onClick={() =>
                      triggerDownload(itemDownloadUrl, itemFilename, item.id || `item_${index}`)
                    }
                    disabled={isThisDownloading}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs font-bold text-white shadow-md transition-all active:scale-95 ${
                      itemIsVideo
                        ? "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-cyan-950/40"
                        : "bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 shadow-fuchsia-950/40"
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {isThisDownloading
                        ? "Downloading..."
                        : itemIsVideo
                          ? `Download Video #${index + 1}`
                          : `Download Photo #${index + 1}`}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* RENDER MODE 2: SINGLE VIDEO OR SINGLE PHOTO */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Media Preview Box (5 cols) */}
          <div className="md:col-span-5 rounded-2xl overflow-hidden border border-white/[0.1] bg-black/60 relative group aspect-[9/16] max-h-[420px] mx-auto w-full flex items-center justify-center">
            {isVideo && (data.videoUrl || data.items?.[0]?.url) ? (
              <video
                src={data.videoUrl || data.items?.[0]?.url}
                poster={data.posterUrl}
                controls
                playsInline
                className="w-full h-full object-cover"
              />
            ) : data.posterUrl || data.items?.[0]?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={data.posterUrl || data.items?.[0]?.url}
                alt="Instagram Photo Preview"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-zinc-500 p-6 text-center">
                {isVideo ? (
                  <VideoIcon className="w-12 h-12 mb-2 stroke-1" />
                ) : (
                  <ImageIcon className="w-12 h-12 mb-2 stroke-1" />
                )}
                <span className="text-xs">Preview unavailable</span>
              </div>
            )}
          </div>

          {/* Details & Actions (7 cols) */}
          <div className="md:col-span-7 flex flex-col justify-between h-full space-y-5">
            <div className="space-y-3">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 text-xs space-y-2">
                <div className="flex items-center justify-between text-zinc-300">
                  <span className="text-zinc-400">Media Format</span>
                  <span className="font-semibold text-white">
                    {isVideo ? "MP4 Video (HD)" : "JPEG Photo (High Quality)"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-zinc-300">
                  <span className="text-zinc-400">Resolution</span>
                  <span className="font-semibold text-emerald-400">
                    {data.quality || (isVideo ? "1080p Full HD" : "Original Quality")}
                  </span>
                </div>
                <div className="flex items-center justify-between text-zinc-300">
                  <span className="text-zinc-400">Watermark</span>
                  <span className="font-semibold text-emerald-400">None (Clean Output)</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              {/* Primary Download Button */}
              <button
                type="button"
                onClick={() =>
                  primaryDownloadUrl &&
                  triggerDownload(
                    primaryDownloadUrl,
                    `instagram_${data.shortcode || "media"}.${isVideo ? "mp4" : "jpg"}`,
                    "primary"
                  )
                }
                disabled={downloadingId === "primary" || !primaryDownloadUrl}
                className={`w-full flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-bold text-white shadow-xl transition-all hover:scale-[1.02] active:scale-98 ${
                  isVideo
                    ? "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 shadow-emerald-950/40"
                    : "bg-gradient-to-r from-fuchsia-500 via-purple-500 to-pink-500 shadow-fuchsia-950/40"
                }`}
              >
                <Download className="w-5 h-5 animate-bounce" />
                <span>
                  {downloadingId === "primary"
                    ? "Starting Download..."
                    : isVideo
                      ? "Download Video (1080p HD MP4)"
                      : "Download HD Photo (JPG)"}
                </span>
              </button>

              {/* Direct fallback link */}
              {primaryDownloadUrl && (
                <div className="text-center">
                  <a
                    href={primaryDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-zinc-400 hover:text-white underline underline-offset-2 transition-colors"
                  >
                    Direct link (if download doesn&apos;t start automatically)
                  </a>
                </div>
              )}

              {/* Audio & Secondary Options */}
              <div className={`grid gap-2 pt-1 ${isVideo ? "grid-cols-2" : "grid-cols-1"}`}>
                {isVideo && (
                  <button
                    type="button"
                    onClick={() =>
                      primaryDownloadUrl &&
                      triggerDownload(
                        primaryDownloadUrl,
                        `instagram_${data.shortcode || "audio"}.mp3`,
                        "audio"
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <Music className="w-3.5 h-3.5 text-purple-400" />
                    <span>Extract MP3 Audio</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-fuchsia-400" />
                  <span>New Download</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
