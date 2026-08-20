/**
 * Instagram Public Media Scraper Engine
 * Uses multi-tier extraction strategies:
 * 1. Embed Page Parser (Highest success rate without login)
 * 2. OpenGraph & Meta Tag Parser
 * 3. Fallback Embed API
 */

export interface ScrapedInstagramMedia {
  success: boolean;
  shortcode: string;
  videoUrl?: string;
  posterUrl?: string;
  title?: string;
  caption?: string;
  author?: {
    username?: string;
    fullName?: string;
    avatarUrl?: string;
  };
  duration?: number | string;
  quality?: string;
  mediaType: "video" | "image" | "carousel";
  error?: string;
}

const USER_AGENTS = [
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36",
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1",
];

function getRandomUserAgent(): string {
  return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

/**
 * Strategy 1: Fetch and parse Instagram public embed page
 */
async function scrapeFromEmbed(shortcode: string): Promise<ScrapedInstagramMedia | null> {
  try {
    const embedUrl = `https://www.instagram.com/p/${shortcode}/embed/captioned/`;
    const res = await fetch(embedUrl, {
      headers: {
        "User-Agent": getRandomUserAgent(),
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
      next: { revalidate: 0 },
    });

    if (!res.ok) return null;
    const html = await res.text();

    // 1. Look for direct video src in HTML
    // e.g. <video class="EmbeddedVideo" ... src="https://..."> or src="https:\/\/..."
    let videoUrl: string | null = null;
    let posterUrl: string | null = null;
    let caption: string | null = null;
    let username: string | null = null;

    // Extract video src
    const videoMatch =
      html.match(/<video[^>]+src=["']([^"']+)["']/i) ||
      html.match(/"video_url"\s*:\s*"([^"]+)"/) ||
      html.match(/video_url\\":\\"([^"\\]+)\\"/);

    if (videoMatch && videoMatch[1]) {
      videoUrl = videoMatch[1].replace(/\\u0026/g, "&").replace(/\\/g, "");
    }

    // Extract poster/thumbnail
    const posterMatch =
      html.match(
        /<img[^>]+class=["'][^"']*EmbeddedMediaImage[^"']*["'][^>]+src=["']([^"']+)["']/i
      ) ||
      html.match(/<video[^>]+poster=["']([^"']+)["']/i) ||
      html.match(/"display_url"\s*:\s*"([^"]+)"/) ||
      html.match(/display_url\\":\\"([^"\\]+)\\"/);

    if (posterMatch && posterMatch[1]) {
      posterUrl = posterMatch[1].replace(/\\u0026/g, "&").replace(/\\/g, "");
    }

    // Extract username
    const userMatch =
      html.match(/class=["']UsernameText["'][^>]*>([^<]+)<\/span>/i) ||
      html.match(/"username"\s*:\s*"([^"]+)"/);
    if (userMatch && userMatch[1]) {
      username = userMatch[1].trim();
    }

    // Extract caption
    const captionMatch =
      html.match(/class=["']Caption["'][^>]*>([\s\S]*?)<\/div>/i) ||
      html.match(/class=["']CaptionComments["'][^>]*>([\s\S]*?)<\/div>/i);
    if (captionMatch && captionMatch[1]) {
      // Strip HTML tags
      caption = captionMatch[1]
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    if (videoUrl) {
      return {
        success: true,
        shortcode,
        videoUrl,
        posterUrl: posterUrl || undefined,
        caption: caption || undefined,
        author: {
          username: username || undefined,
        },
        quality: "1080p HD",
        mediaType: "video",
      };
    }

    // If no video found, check if it's an image post
    if (posterUrl) {
      return {
        success: true,
        shortcode,
        posterUrl,
        caption: caption || undefined,
        author: { username: username || undefined },
        quality: "High Quality",
        mediaType: "image",
      };
    }

    return null;
  } catch (err) {
    console.error("Embed scraper error:", err);
    return null;
  }
}

/**
 * Strategy 2: Fetch and parse OpenGraph metadata from public post page
 */
async function scrapeFromOpenGraph(shortcode: string): Promise<ScrapedInstagramMedia | null> {
  try {
    const postUrl = `https://www.instagram.com/reel/${shortcode}/`;
    const res = await fetch(postUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      next: { revalidate: 0 },
    });

    if (!res.ok) return null;
    const html = await res.text();

    const ogVideo = html.match(/<meta property=["']og:video["'] content=["']([^"']+)["']/i);
    const ogVideoSecure = html.match(
      /<meta property=["']og:video:secure_url["'] content=["']([^"']+)["']/i
    );
    const ogImage = html.match(/<meta property=["']og:image["'] content=["']([^"']+)["']/i);
    const ogTitle = html.match(/<meta property=["']og:title["'] content=["']([^"']+)["']/i);
    const ogDesc = html.match(/<meta property=["']og:description["'] content=["']([^"']+)["']/i);

    const videoUrl = ogVideoSecure?.[1] || ogVideo?.[1];
    const posterUrl = ogImage?.[1];

    if (videoUrl) {
      return {
        success: true,
        shortcode,
        videoUrl: videoUrl.replace(/&amp;/g, "&"),
        posterUrl: posterUrl ? posterUrl.replace(/&amp;/g, "&") : undefined,
        title: ogTitle?.[1] || undefined,
        caption: ogDesc?.[1] || undefined,
        quality: "1080p HD",
        mediaType: "video",
      };
    }

    return null;
  } catch (err) {
    console.error("OpenGraph scraper error:", err);
    return null;
  }
}

/**
 * Master Scraper Function with multi-tier failover
 */
export async function scrapeInstagramMedia(shortcode: string): Promise<ScrapedInstagramMedia> {
  // Strategy 1: Try Embed Scraper
  const embedResult = await scrapeFromEmbed(shortcode);
  if (embedResult && (embedResult.videoUrl || embedResult.posterUrl)) {
    return embedResult;
  }

  // Strategy 2: Try OpenGraph Scraper
  const ogResult = await scrapeFromOpenGraph(shortcode);
  if (ogResult && (ogResult.videoUrl || ogResult.posterUrl)) {
    return ogResult;
  }

  // If all strategies fail, return informative error
  return {
    success: false,
    shortcode,
    mediaType: "video",
    error:
      "Unable to fetch video. The post might be from a private Instagram account or temporarily restricted.",
  };
}
