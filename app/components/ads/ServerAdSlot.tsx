import { ADSENSE_CONFIG, AD_SLOTS } from "@/lib/monetization";

type AdSlotKey = keyof typeof AD_SLOTS;

interface ServerAdSlotProps {
  /** Which predefined ad slot to render */
  slot: AdSlotKey;
  /** Optional CSS class for the wrapper */
  className?: string;
}

/**
 * Server-compatible AdSense ad slot.
 * Use this in Server Components (pages that don't have "use client").
 *
 * For Client Components, use <AdSlot /> from ./AdSlot instead (it handles
 * the adsbygoogle.push() call).
 *
 * This renders the <ins> tag which AdSense auto-fills on page load.
 */
export function ServerAdSlot({ slot, className = "" }: ServerAdSlotProps) {
  if (!ADSENSE_CONFIG.enabled) return null;

  const config = AD_SLOTS[slot];

  return (
    <div
      className={`ad-slot-wrapper relative ${className}`}
      role="complementary"
      aria-label={config.label}
    >
      <div className="text-center mb-1">
        <span className="text-[10px] text-zinc-600 dark:text-zinc-500 uppercase tracking-widest">
          Advertisement
        </span>
      </div>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CONFIG.publisherId}
        data-ad-slot={config.slotId}
        data-ad-format={config.format}
        data-full-width-responsive={config.responsive ? "true" : "false"}
      />
      {/* Auto-push ad via inline script */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{(adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}`,
        }}
      />
    </div>
  );
}

/**
 * In-content ad break for server components.
 */
export function ServerInContentAd({ className = "" }: { className?: string }) {
  if (!ADSENSE_CONFIG.enabled) return null;
  return (
    <div className={`w-full max-w-4xl mx-auto px-4 py-6 ${className}`}>
      <ServerAdSlot slot="inContentBanner" />
    </div>
  );
}
