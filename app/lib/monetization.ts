// ── Monetization Configuration ──────────────────────────────────────────────
// Single source of truth for all ad network IDs and affiliate settings.
// Replace placeholder values with your actual account IDs.

// ── Google AdSense ──────────────────────────────────────────────────────────
export const ADSENSE_CONFIG = {
  /** Your AdSense publisher ID */
  publisherId: "ca-pub-1846137430180625",
  /** Set to false while under review so no empty ad slots or placeholders render */
  enabled: false,
} as const;

// ── Cuelinks ────────────────────────────────────────────────────────────────
export const CUELINKS_CONFIG = {
  /** Your Cuelinks publisher ID — sign up at cuelinks.com */
  publisherId: "XXXXXXXX", // TODO: Replace with your Cuelinks publisher ID
  enabled: true,
} as const;

// ── Ad Slot Definitions ─────────────────────────────────────────────────────
// Define reusable ad units with slot IDs from your AdSense dashboard.
// After creating ad units in AdSense, paste the slot IDs here.
export const AD_SLOTS = {
  /** Horizontal banner between content sections (responsive) */
  inContentBanner: {
    slotId: "XXXXXXXXXX", // TODO: Replace with your ad unit slot ID
    format: "auto" as const,
    responsive: true,
    label: "In-content banner",
  },
  /** Rectangle ad inside sidebar or between grid items */
  inFeedRectangle: {
    slotId: "XXXXXXXXXX", // TODO: Replace
    format: "rectangle" as const,
    responsive: true,
    label: "In-feed rectangle",
  },
  /** Sticky anchor ad at bottom of page */
  stickyBottom: {
    slotId: "XXXXXXXXXX", // TODO: Replace
    format: "autorelaxed" as const,
    responsive: true,
    label: "Sticky bottom",
  },
  /** Multiplex / native in-article ad */
  nativeArticle: {
    slotId: "XXXXXXXXXX", // TODO: Replace
    format: "autorelaxed" as const,
    responsive: true,
    label: "Native article",
  },
} as const;

// ── Affiliate Settings ──────────────────────────────────────────────────────
export const AFFILIATE_CONFIG = {
  /** Whether affiliate widgets are enabled (set to false while under review) */
  enabled: false,
} as const;

// ── Affiliate Product Catalog ───────────────────────────────────────────────
// Products are mapped to page contexts — the right products show on the right pages.

export interface AffiliateProduct {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  affiliateUrl: string;
  platform: "amazon" | "flipkart" | "myntra" | "nykaa" | "ajio" | "meesho";
  badge?: string;
}

export type PageContext =
  | "dp"
  | "aesthetic"
  | "girls"
  | "boys"
  | "attitude"
  | "couple"
  | "selfie"
  | "traditional"
  | "tools"
  | "default";

/**
 * Contextual product recommendations mapped by page content type.
 * Each context key maps to an array of products that are relevant to users
 * browsing that type of content.
 *
 * HOW TO ADD PRODUCTS:
 * 1. Go to Amazon Associates (affiliate-program.amazon.in) or EarnKaro
 * 2. Find a product and generate your affiliate link
 * 3. Add it here under the appropriate context
 */
export const PRODUCT_CATALOG: Record<PageContext, AffiliateProduct[]> = {
  dp: [
    {
      id: "ring-light-1",
      title: '10" LED Ring Light with Tripod Stand',
      description:
        "Professional ring light for stunning selfies & DP photos. Adjustable brightness & color temperature.",
      price: "₹499",
      image: "/ads/ring-light.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace with your affiliate link
      platform: "amazon",
      badge: "Bestseller",
    },
    {
      id: "phone-tripod-1",
      title: "Flexible Phone Tripod with Remote",
      description: "Bendable tripod for perfect angles. Bluetooth remote for hands-free shots.",
      price: "₹349",
      image: "/ads/phone-tripod.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
    },
  ],

  aesthetic: [
    {
      id: "led-strip-1",
      title: "RGB LED Strip Lights (5M)",
      description:
        "Create the perfect aesthetic room backdrop for your Instagram photos. App-controlled colors.",
      price: "₹399",
      image: "/ads/led-strip.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
      badge: "Trending",
    },
    {
      id: "polaroid-camera-1",
      title: "Fujifilm Instax Mini 12",
      description: "Instant camera for aesthetic vibes. Perfect for Instagram-worthy wall decor.",
      price: "₹4,999",
      image: "/ads/instax.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
    },
  ],

  girls: [
    {
      id: "phone-case-1",
      title: "Aesthetic Glitter Phone Case",
      description:
        "Premium sparkle case that matches your stylish Instagram vibe. Available for all phones.",
      price: "₹299",
      image: "/ads/phone-case.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
      badge: "Popular",
    },
    {
      id: "selfie-stick-1",
      title: "Bluetooth Selfie Stick + Tripod",
      description:
        "All-in-one selfie stick with extendable tripod & wireless remote. Perfect DP shots.",
      price: "₹449",
      image: "/ads/selfie-stick.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
    },
  ],

  boys: [
    {
      id: "smart-watch-1",
      title: "Fire-Boltt Ninja Smartwatch",
      description:
        "Stylish smartwatch that completes your Instagram look. Fitness tracking + notifications.",
      price: "₹1,299",
      image: "/ads/smartwatch.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
      badge: "Top Pick",
    },
    {
      id: "sunglasses-1",
      title: "Premium Polarized Sunglasses",
      description:
        "UV400 protection with a swag attitude look. Perfect for outdoor Instagram shots.",
      price: "₹599",
      image: "/ads/sunglasses.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
    },
  ],

  attitude: [
    {
      id: "graphic-tee-1",
      title: "Attitude Graphic T-Shirt",
      description:
        "Bold printed tees that match your attitude bio energy. Premium cotton, unisex fit.",
      price: "₹399",
      image: "/ads/graphic-tee.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
    },
    {
      id: "cap-1",
      title: "Snapback Cap – Street Style",
      description: "Adjustable snapback with embroidered logo. Complete your swag look.",
      price: "₹349",
      image: "/ads/snapback.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
    },
  ],

  couple: [
    {
      id: "couple-tshirt-1",
      title: "Matching Couple T-Shirts",
      description:
        "Adorable His & Hers matching tees. Perfect for couple DP photos & Instagram posts.",
      price: "₹599",
      image: "/ads/couple-tshirt.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
      badge: "❤️ Popular",
    },
    {
      id: "couple-bracelet-1",
      title: "Magnetic Couple Bracelet Set",
      description:
        "Matching bracelets that connect magnetically. Great gift idea & Instagram prop.",
      price: "₹299",
      image: "/ads/couple-bracelet.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
    },
  ],

  selfie: [
    {
      id: "ring-light-2",
      title: "Portable Clip-on Ring Light",
      description: "Clip directly to your phone for perfectly lit selfies anywhere. 3 light modes.",
      price: "₹249",
      image: "/ads/clip-ring-light.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
    },
  ],

  traditional: [
    {
      id: "jhumka-1",
      title: "Oxidised Jhumka Earrings",
      description:
        "Statement ethnic earrings for your traditional Instagram look. Lightweight & comfortable.",
      price: "₹199",
      image: "/ads/jhumka.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
      badge: "Ethnic",
    },
  ],

  tools: [
    {
      id: "storage-card-1",
      title: "SanDisk 128GB microSD Card",
      description: "Never run out of space for reels & photos. High-speed UHS-I card.",
      price: "₹699",
      image: "/ads/sd-card.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
    },
  ],

  default: [
    {
      id: "ring-light-default",
      title: '10" LED Ring Light with Stand',
      description: "Professional lighting for perfect Instagram photos. 10 brightness levels.",
      price: "₹499",
      image: "/ads/ring-light.webp",
      affiliateUrl: "https://amzn.to/XXXXX", // TODO: Replace
      platform: "amazon",
      badge: "Bestseller",
    },
  ],
};

/**
 * Get products for a page based on its URL slug.
 * Matches slug keywords to contexts for relevant product recommendations.
 */
export function getProductsForPage(slug: string): AffiliateProduct[] {
  const s = slug.toLowerCase();

  const contextMatchers: [PageContext, RegExp][] = [
    ["couple", /couple/],
    ["aesthetic", /aesthetic/],
    ["traditional", /traditional|ethnic|saree|lehenga/],
    ["attitude", /attitude|swag/],
    ["girls", /girl|women|feminine/],
    ["boys", /boy|men|masculine/],
    ["dp", /dp|photo|picture|profile/],
    ["selfie", /selfie|self-love/],
    ["tools", /downloader|tool|saver|reel|video|audio/],
  ];

  for (const [context, pattern] of contextMatchers) {
    if (pattern.test(s)) {
      return PRODUCT_CATALOG[context];
    }
  }

  return PRODUCT_CATALOG.default;
}

/**
 * Platform display config (colors and labels)
 */
export const PLATFORM_CONFIG: Record<
  AffiliateProduct["platform"],
  { label: string; color: string; bgColor: string }
> = {
  amazon: {
    label: "Amazon",
    color: "text-amber-300",
    bgColor: "bg-amber-500/10 border-amber-500/20",
  },
  flipkart: {
    label: "Flipkart",
    color: "text-blue-300",
    bgColor: "bg-blue-500/10 border-blue-500/20",
  },
  myntra: {
    label: "Myntra",
    color: "text-pink-300",
    bgColor: "bg-pink-500/10 border-pink-500/20",
  },
  nykaa: {
    label: "Nykaa",
    color: "text-rose-300",
    bgColor: "bg-rose-500/10 border-rose-500/20",
  },
  ajio: {
    label: "Ajio",
    color: "text-orange-300",
    bgColor: "bg-orange-500/10 border-orange-500/20",
  },
  meesho: {
    label: "Meesho",
    color: "text-violet-300",
    bgColor: "bg-violet-500/10 border-violet-500/20",
  },
};
