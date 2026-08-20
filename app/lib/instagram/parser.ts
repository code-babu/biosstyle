/**
 * Instagram URL Parser and Shortcode Extractor Utility
 */

export interface ParsedInstagramUrl {
  isValid: boolean;
  shortcode: string | null;
  mediaType: "reel" | "post" | "tv" | "story" | "unknown";
  canonicalUrl: string | null;
  error?: string;
}

export function parseInstagramUrl(rawUrl: string): ParsedInstagramUrl {
  if (!rawUrl || typeof rawUrl !== "string") {
    return {
      isValid: false,
      shortcode: null,
      mediaType: "unknown",
      canonicalUrl: null,
      error: "Please enter a valid Instagram URL.",
    };
  }

  const cleanUrl = rawUrl.trim();

  // Validate Instagram domain
  const isInstagram = /(?:https?:\/\/)?(?:www\.)?(?:instagram\.com|instagr\.am)/i.test(cleanUrl);
  if (!isInstagram) {
    return {
      isValid: false,
      shortcode: null,
      mediaType: "unknown",
      canonicalUrl: null,
      error: "The link must be from instagram.com",
    };
  }

  // Handle reels, posts, tv, and share patterns:
  // e.g. /reel/C8XYZ123/, /p/C8XYZ123/, /tv/C8XYZ123/, /share/reel/C8XYZ123/
  const patterns: { regex: RegExp; type: ParsedInstagramUrl["mediaType"] }[] = [
    { regex: /(?:reel|reels)\/([A-Za-z0-9_-]+)/i, type: "reel" },
    { regex: /\/p\/([A-Za-z0-9_-]+)/i, type: "post" },
    { regex: /\/tv\/([A-Za-z0-9_-]+)/i, type: "tv" },
    { regex: /stories\/[^/]+\/([0-9]+)/i, type: "story" },
    { regex: /share\/(?:reel|p)\/([A-Za-z0-9_-]+)/i, type: "reel" },
  ];

  for (const { regex, type } of patterns) {
    const match = cleanUrl.match(regex);
    if (match && match[1]) {
      const shortcode = match[1];
      const prefix = type === "reel" ? "reel" : type === "tv" ? "tv" : "p";
      return {
        isValid: true,
        shortcode,
        mediaType: type,
        canonicalUrl: `https://www.instagram.com/${prefix}/${shortcode}/`,
      };
    }
  }

  return {
    isValid: false,
    shortcode: null,
    mediaType: "unknown",
    canonicalUrl: null,
    error: "Could not find a valid Instagram post or reel ID in this link.",
  };
}
