/**
 * Instagram Public Media Scraper Engine
 * Supports Reels, Videos, Photos, and Carousels (Albums)
 * Uses multi-tier extraction strategies:
 * 1. SnapSave / Rapid Extractor Engine (High-speed, Multi-item Carousel & HD Support)
 * 2. Instagram Embed / Polaris Page Parser
 * 3. OpenGraph Bot Parser (Googlebot/Facebookbot)
 */

export interface MediaItem {
  id?: string;
  url: string;
  posterUrl?: string;
  mediaType: "video" | "image";
  quality?: string;
  proxyDownloadUrl?: string;
  filename?: string;
}

export interface ScrapedInstagramMedia {
  success: boolean;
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
  duration?: number | string;
  quality?: string;
  mediaType: "video" | "image" | "carousel";
  error?: string;
}

const USER_AGENTS = [
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
];

function getRandomUserAgent(): string {
  return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

/**
 * Sanitizes CDN URLs to fix "Bad URL hash" and escaped character issues
 */
export function cleanCdnUrl(rawUrl?: string | null): string | undefined {
  if (!rawUrl || typeof rawUrl !== "string") return undefined;
  let cleaned = rawUrl
    .trim()
    .replace(/&amp;/g, "&")
    .replace(/\\u0026/g, "&")
    .replace(/\\u002F/g, "/")
    .replace(/\\\//g, "/")
    .replace(/\\/g, "");

  // Remove any remaining repeated entity encodings
  while (cleaned.includes("&amp;")) {
    cleaned = cleaned.replace(/&amp;/g, "&");
  }

  return cleaned;
}

/**
 * Decodes SnapSave obfuscated JavaScript response
 */
function decodeSnapApp(args: string[]): string {
  const [h, , n, t, e] = args;
  const tNum = Number(t);
  const eNum = Number(e);

  function decode(d: string, eVal: number, fVal: number) {
    const g = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/".split("");
    const hArr = g.slice(0, eVal);
    const iArr = g.slice(0, fVal);
    const j = d
      .split("")
      .reverse()
      .reduce((a, b, c) => {
        const idx = hArr.indexOf(b);
        if (idx !== -1) return a + idx * Math.pow(eVal, c);
        return a;
      }, 0);
    let k = "";
    let currentJ = j;
    while (currentJ > 0) {
      k = iArr[currentJ % fVal] + k;
      currentJ = Math.floor(currentJ / fVal);
    }
    return k || "0";
  }

  let result = "";
  for (let i = 0, len = h.length; i < len;) {
    let s = "";
    while (i < len && h[i] !== n[eNum]) {
      s += h[i];
      i++;
    }
    i++;
    for (let j = 0; j < n.length; j++) {
      s = s.replace(new RegExp(n[j], "g"), j.toString());
    }
    result += String.fromCharCode(Number(decode(s, eNum, 10)) - tNum);
  }

  try {
    const bytes = new Uint8Array(result.split("").map((char) => char.charCodeAt(0)));
    return new TextDecoder("utf-8").decode(bytes);
  } catch {
    return result;
  }
}

/**
 * Strategy 1: SnapSave / Rapid Multi-item Extraction
 */
async function scrapeFromSnapSave(shortcode: string): Promise<ScrapedInstagramMedia | null> {
  try {
    const postUrl = `https://www.instagram.com/reel/${shortcode}/`;
    const formData = new URLSearchParams();
    formData.append("url", postUrl);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const res = await fetch("https://snapsave.app/action.php?lang=en", {
      method: "POST",
      headers: {
        accept: "*/*",
        "content-type": "application/x-www-form-urlencoded",
        origin: "https://snapsave.app",
        referer: "https://snapsave.app/",
        "user-agent": getRandomUserAgent(),
      },
      body: formData,
      signal: controller.signal,
      next: { revalidate: 0 },
    });
    clearTimeout(timeoutId);

    if (!res.ok) return null;
    const rawText = await res.text();

    if (!rawText || !rawText.includes("decodeURIComponent(escape(r))}(")) {
      return null;
    }

    const part1 = rawText.split("decodeURIComponent(escape(r))}(")[1];
    if (!part1) return null;
    const part2 = part1.split("))")[0];
    if (!part2) return null;
    const args = part2.split(",").map((v) => v.replace(/"/g, "").trim());

    const decodedJs = decodeSnapApp(args);
    if (!decodedJs || !decodedJs.includes('getElementById("download-section").innerHTML = "')) {
      return null;
    }

    const html = decodedJs
      .split('getElementById("download-section").innerHTML = "')[1]
      ?.split('"; document.getElementById("inputData").remove(); ')[0]
      ?.replace(/\\(\\)?/g, "");

    if (!html) return null;

    // Parse all download-items blocks (supports single videos, single photos, and carousel galleries)
    const items: MediaItem[] = [];
    const itemRegex =
      /<div\s+class=["']download-items["'][^>]*>([\s\S]*?)(?=<div\s+class=["']download-items["']|$|<div\s+class=["']col["'])/gi;
    let match: RegExpExecArray | null;
    let itemIndex = 1;

    while ((match = itemRegex.exec(html)) !== null) {
      const block = match[1];

      // Extract thumbnail
      const imgMatch = block.match(/<img[^>]+src=["']([^"']+)["']/i);
      let thumbUrl: string | undefined = imgMatch ? cleanCdnUrl(imgMatch[1]) : undefined;

      // Extract download link and label
      const linkMatch = block.match(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
      if (!linkMatch) continue;

      const href = linkMatch[1];
      const linkText = linkMatch[2].replace(/<[^>]+>/g, "").trim();

      let directUrl = cleanCdnUrl(href) || href;
      let isVideo =
        /icon-dlvideo/i.test(block) || /download\s*video/i.test(linkText) || href.includes(".mp4");

      // Check if href contains token with original URL
      if (href.includes("token=")) {
        try {
          const urlObj = new URL(href);
          const token = urlObj.searchParams.get("token");
          if (token) {
            const payload = JSON.parse(
              Buffer.from(token.split(".")[1], "base64").toString("utf-8")
            );
            if (payload && payload.url) {
              directUrl = cleanCdnUrl(payload.url) || payload.url;
              if (payload.url.includes(".mp4") || payload.filename?.endsWith(".mp4")) {
                isVideo = true;
              } else if (
                payload.url.includes(".jpg") ||
                payload.url.includes(".jpeg") ||
                payload.url.includes(".webp")
              ) {
                isVideo = false;
              }
            }
          }
        } catch {
          // Fallback to cleaned direct URL
        }
      }

      // Check if thumbUrl contains token with original thumbnail URL
      if (thumbUrl && thumbUrl.includes("token=")) {
        try {
          const urlObj = new URL(thumbUrl);
          const token = urlObj.searchParams.get("token");
          if (token) {
            const payload = JSON.parse(
              Buffer.from(token.split(".")[1], "base64").toString("utf-8")
            );
            if (payload && payload.url) {
              thumbUrl = cleanCdnUrl(payload.url) || payload.url;
            }
          }
        } catch {
          // Fallback
        }
      }

      const mediaType: "video" | "image" = isVideo ? "video" : "image";
      const ext = isVideo ? "mp4" : "jpg";

      items.push({
        id: `${shortcode}_${itemIndex}`,
        url: directUrl,
        posterUrl: thumbUrl || (isVideo ? undefined : directUrl),
        mediaType,
        quality: isVideo ? "1080p HD Video" : "High-Resolution Photo",
        filename: `instagram_${shortcode}_${itemIndex}.${ext}`,
      });

      itemIndex++;
    }

    if (items.length === 0) return null;

    if (items.length === 1) {
      const single = items[0];
      return {
        success: true,
        shortcode,
        videoUrl: single.mediaType === "video" ? single.url : undefined,
        posterUrl: single.posterUrl || single.url,
        items,
        quality: single.mediaType === "video" ? "1080p Full HD" : "High-Resolution HD Photo",
        mediaType: single.mediaType,
      };
    }

    // Carousel with multiple items
    return {
      success: true,
      shortcode,
      posterUrl: items[0].posterUrl || items[0].url,
      videoUrl: items.find((i) => i.mediaType === "video")?.url,
      items,
      quality: `Carousel Album (${items.length} items)`,
      mediaType: "carousel",
    };
  } catch (err) {
    console.warn("SnapSave scraper tier error:", err);
    return null;
  }
}

/**
 * Strategy 2: Fetch and parse Instagram public embed page
 */
async function scrapeFromEmbed(shortcode: string): Promise<ScrapedInstagramMedia | null> {
  try {
    const embedUrl = `https://www.instagram.com/p/${shortcode}/embed/captioned/`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(embedUrl, {
      headers: {
        "User-Agent": getRandomUserAgent(),
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
      signal: controller.signal,
      next: { revalidate: 0 },
    });
    clearTimeout(timeoutId);

    if (!res.ok) return null;
    const html = await res.text();

    let videoUrl: string | null = null;
    let posterUrl: string | null = null;
    let caption: string | null = null;
    let username: string | null = null;

    // 1. Extract video src
    const videoMatch =
      html.match(/<video[^>]+src=["']([^"']+)["']/i) ||
      html.match(/"video_url"\s*:\s*"([^"]+)"/) ||
      html.match(/video_url\\":\\"([^"\\]+)\\"/);

    if (videoMatch && videoMatch[1]) {
      videoUrl = cleanCdnUrl(videoMatch[1]) || null;
    }

    // 2. Extract poster/thumbnail
    const posterMatch =
      html.match(
        /<img[^>]+class=["'][^"']*EmbeddedMediaImage[^"']*["'][^>]+src=["']([^"']+)["']/i
      ) ||
      html.match(/<video[^>]+poster=["']([^"']+)["']/i) ||
      html.match(/"display_url"\s*:\s*"([^"]+)"/) ||
      html.match(/display_url\\":\\"([^"\\]+)\\"/);

    if (posterMatch && posterMatch[1]) {
      posterUrl = cleanCdnUrl(posterMatch[1]) || null;
    }

    // 3. Extract username
    const userMatch =
      html.match(/class=["']UsernameText["'][^>]*>([^<]+)<\/span>/i) ||
      html.match(/"username"\s*:\s*"([^"]+)"/);
    if (userMatch && userMatch[1]) {
      username = userMatch[1].trim();
    }

    // 4. Extract caption
    const captionMatch =
      html.match(/class=["']Caption["'][^>]*>([\s\S]*?)<\/div>/i) ||
      html.match(/class=["']CaptionComments["'][^>]*>([\s\S]*?)<\/div>/i);
    if (captionMatch && captionMatch[1]) {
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
        author: { username: username || undefined },
        quality: "1080p HD Video",
        mediaType: "video",
        items: [
          {
            id: `${shortcode}_1`,
            url: videoUrl,
            posterUrl: posterUrl || undefined,
            mediaType: "video",
            quality: "1080p HD Video",
            filename: `instagram_${shortcode}.mp4`,
          },
        ],
      };
    }

    if (posterUrl) {
      return {
        success: true,
        shortcode,
        posterUrl,
        caption: caption || undefined,
        author: { username: username || undefined },
        quality: "High-Resolution HD Photo",
        mediaType: "image",
        items: [
          {
            id: `${shortcode}_1`,
            url: posterUrl,
            posterUrl,
            mediaType: "image",
            quality: "High-Resolution HD Photo",
            filename: `instagram_${shortcode}.jpg`,
          },
        ],
      };
    }

    return null;
  } catch (err) {
    console.warn("Embed scraper tier error:", err);
    return null;
  }
}

/**
 * Strategy 3: Fetch and parse OpenGraph metadata from public post page
 */
async function scrapeFromOpenGraph(shortcode: string): Promise<ScrapedInstagramMedia | null> {
  try {
    const postUrl = `https://www.instagram.com/reel/${shortcode}/`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(postUrl, {
      headers: {
        "User-Agent": "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      signal: controller.signal,
      next: { revalidate: 0 },
    });
    clearTimeout(timeoutId);

    if (!res.ok) return null;
    const html = await res.text();

    const ogVideo = html.match(/<meta property=["']og:video["'] content=["']([^"']+)["']/i);
    const ogVideoSecure = html.match(
      /<meta property=["']og:video:secure_url["'] content=["']([^"']+)["']/i
    );
    const ogImage = html.match(/<meta property=["']og:image["'] content=["']([^"']+)["']/i);
    const ogTitle = html.match(/<meta property=["']og:title["'] content=["']([^"']+)["']/i);
    const ogDesc = html.match(/<meta property=["']og:description["'] content=["']([^"']+)["']/i);

    const rawVideo = ogVideoSecure?.[1] || ogVideo?.[1];
    const rawPoster = ogImage?.[1];

    const videoUrl = cleanCdnUrl(rawVideo);
    const posterUrl = cleanCdnUrl(rawPoster);

    if (videoUrl) {
      return {
        success: true,
        shortcode,
        videoUrl,
        posterUrl: posterUrl || undefined,
        title: ogTitle?.[1] || undefined,
        caption: ogDesc?.[1] || undefined,
        quality: "1080p HD Video",
        mediaType: "video",
        items: [
          {
            id: `${shortcode}_1`,
            url: videoUrl,
            posterUrl: posterUrl || undefined,
            mediaType: "video",
            quality: "1080p HD Video",
            filename: `instagram_${shortcode}.mp4`,
          },
        ],
      };
    }

    if (posterUrl) {
      return {
        success: true,
        shortcode,
        posterUrl,
        title: ogTitle?.[1] || undefined,
        caption: ogDesc?.[1] || undefined,
        quality: "High-Resolution HD Photo",
        mediaType: "image",
        items: [
          {
            id: `${shortcode}_1`,
            url: posterUrl,
            posterUrl,
            mediaType: "image",
            quality: "High-Resolution HD Photo",
            filename: `instagram_${shortcode}.jpg`,
          },
        ],
      };
    }

    return null;
  } catch (err) {
    console.warn("OpenGraph scraper tier error:", err);
    return null;
  }
}

/**
 * Master Scraper Function with multi-tier failover
 */
export async function scrapeInstagramMedia(shortcode: string): Promise<ScrapedInstagramMedia> {
  // Strategy 1: SnapSave Multi-item Extractor
  const snapResult = await scrapeFromSnapSave(shortcode);
  if (snapResult && (snapResult.videoUrl || snapResult.posterUrl || snapResult.items?.length)) {
    return snapResult;
  }

  // Strategy 2: Embed Scraper
  const embedResult = await scrapeFromEmbed(shortcode);
  if (embedResult && (embedResult.videoUrl || embedResult.posterUrl)) {
    return embedResult;
  }

  // Strategy 3: OpenGraph Scraper
  const ogResult = await scrapeFromOpenGraph(shortcode);
  if (ogResult && (ogResult.videoUrl || ogResult.posterUrl)) {
    return ogResult;
  }

  return {
    success: false,
    shortcode,
    mediaType: "video",
    error:
      "Unable to fetch this Instagram media. Please ensure the account is public and the link is active.",
  };
}
