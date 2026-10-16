"use client";

import React, { useEffect, useRef } from "react";
import { ADSENSE_CONFIG, AD_SLOTS } from "@/lib/monetization";

type AdSlotKey = keyof typeof AD_SLOTS;

interface AdSlotProps {
  /** Which predefined ad slot to render */
  slot: AdSlotKey;
  /** Optional CSS class for the wrapper */
  className?: string;
  /** Whether to show a subtle "Advertisement" label (recommended for UX) */
  showLabel?: boolean;
}

/**
 * Google AdSense ad unit component.
 *
 * Usage:
 *   <AdSlot slot="inContentBanner" />
 *   <AdSlot slot="inFeedRectangle" className="my-8" />
 *
 * The component:
 * - Reads config from the centralized monetization.ts
 * - Only renders when ads are enabled
 * - Lazy-loads ad units for performance
 * - Handles SSR safely (client-only rendering)
 * - Avoids duplicate ad pushes with a ref guard
 */
export const AdSlot: React.FC<AdSlotProps> = ({ slot, className = "", showLabel = true }) => {
  const adRef = useRef<HTMLModElement>(null);
  const isAdPushed = useRef(false);

  const config = AD_SLOTS[slot];

  useEffect(() => {
    if (!ADSENSE_CONFIG.enabled) return;
    if (isAdPushed.current) return;

    try {
      const adsbygoogle = (window as unknown as Record<string, unknown[]>).adsbygoogle || [];
      adsbygoogle.push({});
      isAdPushed.current = true;
    } catch {
      // AdSense not loaded or blocked — fail silently
    }
  }, []);

  if (!ADSENSE_CONFIG.enabled) return null;

  return (
    <div
      className={`ad-slot-wrapper relative ${className}`}
      role="complementary"
      aria-label={config.label}
    >
      {showLabel && (
        <div className="text-center mb-1">
          <span className="text-[10px] text-zinc-600 dark:text-zinc-500 uppercase tracking-widest">
            Advertisement
          </span>
        </div>
      )}
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CONFIG.publisherId}
        data-ad-slot={config.slotId}
        data-ad-format={config.format}
        data-full-width-responsive={config.responsive ? "true" : "false"}
      />
    </div>
  );
};

/**
 * In-content ad break — a horizontal ad with spacing that fits naturally
 * between content sections. Use this between bio/caption card grids.
 */
export const InContentAd: React.FC<{ className?: string }> = ({ className = "" }) => {
  if (!ADSENSE_CONFIG.enabled) return null;
  return (
    <div className={`w-full max-w-4xl mx-auto px-4 py-6 ${className}`}>
      <AdSlot slot="inContentBanner" />
    </div>
  );
};

/**
 * In-feed ad — renders inside a grid of cards without breaking the layout.
 * Matches the visual style of content cards.
 */
export const InFeedAd: React.FC<{ className?: string }> = ({ className = "" }) => {
  if (!ADSENSE_CONFIG.enabled) return null;
  return (
    <div
      className={`rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-xl p-4 flex items-center justify-center min-h-[250px] ${className}`}
    >
      <AdSlot slot="inFeedRectangle" showLabel={false} />
    </div>
  );
};
