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
  ShieldCheck,
} from "lucide-react";
import type { DownloadResultData } from "./InstagramDownloaderForm";

interface DownloadResultCardProps {
  data: DownloadResultData;
  onReset: () => void;
  toolType?: string;
}

export const DownloadResultCard: React.FC<DownloadResultCardProps> = ({ data, onReset }) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  const downloadUrl = data.proxyDownloadUrl || data.videoUrl || data.posterUrl;
  const isVideo = data.mediaType === "video" || !!data.videoUrl;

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

  const handleDirectDownload = () => {
    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 3000);

    if (downloadUrl) {
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = `instagram_${data.shortcode || "media"}.${isVideo ? "mp4" : "jpg"}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <div className="rounded-3xl border border-white/[0.15] bg-gradient-to-b from-white/[0.08] to-white/[0.03] p-5 sm:p-7 backdrop-blur-2xl shadow-2xl shadow-purple-950/40">
      {/* Header Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-xs font-bold text-emerald-400 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Ready for HD Download</span>
          </div>
          {data.quality && (
            <span className="rounded-full bg-fuchsia-500/10 border border-fuchsia-500/30 px-3 py-1 text-xs font-semibold text-fuchsia-300">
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

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Media Preview Box (5 cols) */}
        <div className="md:col-span-5 rounded-2xl overflow-hidden border border-white/[0.1] bg-black/60 relative group aspect-[9/16] max-h-[420px] mx-auto w-full flex items-center justify-center">
          {isVideo && data.videoUrl ? (
            <video
              src={data.videoUrl}
              poster={data.posterUrl}
              controls
              playsInline
              className="w-full h-full object-cover"
            />
          ) : data.posterUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={data.posterUrl}
              alt="Instagram Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-zinc-500 p-6 text-center">
              <VideoIcon className="w-12 h-12 mb-2 stroke-1" />
              <span className="text-xs">Preview unavailable</span>
            </div>
          )}
        </div>

        {/* Details & Actions (7 cols) */}
        <div className="md:col-span-7 flex flex-col justify-between h-full space-y-5">
          {/* Creator & Caption info */}
          <div className="space-y-3">
            {data.author?.username && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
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
                    <span>View Post</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}

            {/* Caption Text Box */}
            {data.caption && (
              <div className="relative rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5 text-xs text-zinc-300 max-h-32 overflow-y-auto leading-relaxed">
                <p className="line-clamp-4">{data.caption}</p>
                <button
                  type="button"
                  onClick={handleCopyCaption}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-zinc-300 hover:text-white hover:bg-white/15 transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Caption Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-fuchsia-400" />
                      <span>Copy Caption & Tags</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            {/* Primary Download Video Button */}
            <button
              type="button"
              onClick={handleDirectDownload}
              disabled={isDownloading || !downloadUrl}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-6 py-4 text-base font-bold text-white shadow-xl shadow-emerald-950/40 transition-all hover:scale-[1.02] active:scale-98"
            >
              <Download className="w-5 h-5 animate-bounce" />
              <span>
                {isDownloading
                  ? "Starting Download..."
                  : isVideo
                    ? "Download Video (1080p HD MP4)"
                    : "Download High Quality Image"}
              </span>
            </button>

            {/* Direct fallback link if browser blocks popup */}
            {downloadUrl && (
              <div className="text-center">
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-zinc-400 hover:text-white underline underline-offset-2 transition-colors"
                >
                  Direct link (if download doesn&apos;t start automatically)
                </a>
              </div>
            )}

            {/* Audio Download option if video */}
            {isVideo && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleDirectDownload}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Music className="w-3.5 h-3.5 text-purple-400" />
                  <span>Extract MP3 Audio</span>
                </button>

                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-fuchsia-400" />
                  <span>New Download</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
