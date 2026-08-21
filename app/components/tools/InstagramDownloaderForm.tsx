"use client";

import React, { useState } from "react";
import { Sparkles, Clipboard, ArrowRight, Loader2, X, AlertCircle } from "lucide-react";
import { DownloadResultCard } from "./DownloadResultCard";

export interface MediaItem {
  id?: string;
  url: string;
  posterUrl?: string;
  mediaType: "video" | "image";
  quality?: string;
  proxyDownloadUrl?: string;
  filename?: string;
}

export interface DownloadResultData {
  shortcode: string;
  videoUrl?: string;
  posterUrl?: string;
  items?: MediaItem[];
  title?: string;
  caption?: string;
  author?: {
    username?: string;
    fullName?: string;
    avatarUrl?: string;
  };
  quality?: string;
  mediaType: "video" | "image" | "carousel";
  canonicalUrl?: string;
  proxyDownloadUrl?: string;
}

interface InstagramDownloaderFormProps {
  toolTitle?: string;
  toolType?: "video" | "reel" | "story" | "audio" | "photo";
  placeholderText?: string;
  buttonLabel?: string;
  initialUrl?: string;
}

export const InstagramDownloaderForm: React.FC<InstagramDownloaderFormProps> = ({
  toolType = "video",
  placeholderText = "Paste Instagram link (e.g. https://www.instagram.com/reel/... or /p/...)",
  buttonLabel = "Download",
  initialUrl = "",
}) => {
  const [url, setUrl] = useState<string>(initialUrl);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DownloadResultData | null>(null);

  const handlePaste = async () => {
    try {
      if (navigator?.clipboard?.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          setUrl(text.trim());
          setError(null);
        }
      }
    } catch {
      // If clipboard permissions denied, focus input
      const input = document.getElementById("ig-url-input");
      input?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError("Please paste an Instagram link first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/download/instagram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(
          data.error ||
            "Unable to download this media. Please make sure the account is public and try again."
        );
        return;
      }

      setResult(data.data);
    } catch {
      setError("Network connection error. Please check your internet and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setUrl("");
    setResult(null);
    setError(null);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Downloader Input Card */}
      <div className="relative rounded-3xl border border-white/[0.12] bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-4 sm:p-7 backdrop-blur-2xl shadow-2xl shadow-fuchsia-950/30 transition-all">
        {/* Glowing aura */}
        <div
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-32 bg-gradient-to-r from-fuchsia-500/20 via-purple-500/20 to-cyan-500/20 blur-3xl pointer-events-none -z-10"
          aria-hidden="true"
        />

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative flex flex-col sm:flex-row items-center gap-2.5">
            {/* Input Box */}
            <div className="relative w-full">
              <input
                id="ig-url-input"
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={placeholderText}
                className="w-full rounded-2xl border border-white/[0.12] bg-black/40 px-4 sm:px-5 py-3.5 sm:py-4 text-sm sm:text-base text-white placeholder:text-zinc-500 outline-none transition-all focus:border-fuchsia-500 focus:bg-black/60 focus:ring-2 focus:ring-fuchsia-500/20 pr-24"
                disabled={isLoading}
                autoComplete="off"
                spellCheck="false"
              />

              {/* Paste or Clear Button */}
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {url ? (
                  <button
                    type="button"
                    onClick={() => {
                      setUrl("");
                      setError(null);
                    }}
                    className="rounded-lg p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                    title="Clear input"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePaste}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/15 transition-all active:scale-95"
                    title="Paste from clipboard"
                  >
                    <Clipboard className="w-3.5 h-3.5 text-fuchsia-400" />
                    <span>Paste</span>
                  </button>
                )}
              </div>
            </div>

            {/* Submit Action Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff4fd8] via-[#8b5cf6] to-[#06b6d4] px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white shadow-lg shadow-fuchsia-500/25 transition-all hover:scale-[1.02] hover:shadow-fuchsia-500/40 active:scale-95 disabled:opacity-70 disabled:pointer-events-none"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{buttonLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Quick Badges */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 pt-1 px-1">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              100% Free & Unlimited
            </span>
            <span className="hidden sm:inline-block">Supports Reels, Photos & Carousels</span>
            <span>Original HD Quality</span>
          </div>
        </form>

        {/* Error Alert Box */}
        {error && (
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-xs sm:text-sm text-red-200">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-semibold text-red-100">Unable to download</div>
              <p className="text-red-300/90 leading-relaxed">{error}</p>
            </div>
          </div>
        )}
      </div>

      {/* Result Card Preview */}
      {result && (
        <div className="mt-8 transition-all animate-in fade-in duration-300">
          <DownloadResultCard data={result} onReset={handleReset} toolType={toolType} />
        </div>
      )}
    </div>
  );
};
