/**
 * Instagram Public Media Scraper Engine
 * Uses multi-tier extraction strategies:
 * 1. SnapSave / Rapid Extractor Engine (High-speed, 1080p HD, No Login Required)
 * 2. Instagram Embed / Polaris Page Parser
 * 3. OpenGraph Bot Parser (Googlebot/Facebookbot)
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

  // If URL has double encoded ampersands
  while (cleaned.includes("&amp;")) {
    cleaned = cleaned.replace(/&amp;/g, "&");
  }

  return cleaned;
}

/**
 * Decodes SnapSave obfuscated response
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

function getEncodedSnapApp(data: string): string[] {
  const part1 = data.split("decodeURIComponent(escape(r))}(")[1];
  if (!part1) throw new Error("Could not find obfuscated data");
  const part2 = part1.split("))")[0];
  return part2.split(",").map((v) => v.replace(/"/g, "").trim());
}

function getDecodedSnapSave(data: string): string {
  const alertMatch = data
    .split('document.querySelector("#alert").innerHTML = "')?.[1]
    ?.split('";')?.[0]
    ?.trim();
  if (alertMatch) throw new Error(alertMatch);
  const part = data.split('getElementById("download-section").innerHTML = "')[1];
  if (!part) throw new Error("Could not extract download section");
  return part
    .split('"; document.getElementById("inputData").remove(); ')[0]
    .replace(/\\(\\)?/g, "");
}

/**
 * Strategy 1: SnapSave / Rapid Extraction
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

    const encoded = getEncodedSnapApp(rawText);
    const decoded = decodeSnapApp(encoded);
    const html = getDecodedSnapSave(decoded);

    // Extract download link (prefer direct token payload url if available, else rapid link)
    const linkRegex = /href=["'](https?:\/\/[^"']+)["'][^>]*>(.*?)<\/a>/gi;
    let videoUrl: string | undefined;
    let match;

    while ((match = linkRegex.exec(html)) !== null) {
      const href = match[1];
      const text = match[2].replace(/<[^>]+>/g, "").trim();
      if (
        /download\s*video/i.test(text) ||
        /download\s*photo/i.test(text) ||
        href.includes("token=")
      ) {
        // Try decoding JWT token for direct Instagram CDN link
        try {
          const urlObj = new URL(href);
          const token = urlObj.searchParams.get("token");
          if (token) {
            const payload = JSON.parse(
              Buffer.from(token.split(".")[1], "base64").toString("utf-8")
            );
            if (payload && payload.url) {
              videoUrl = cleanCdnUrl(payload.url);
            }
          }
        } catch {
          // fallback to raw href
        }

        if (!videoUrl) {
          videoUrl = cleanCdnUrl(href);
        }
        break;
      }
    }

    // Extract thumbnail
    const imgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i);
    let posterUrl: string | undefined;
    if (imgMatch && imgMatch[1]) {
      const rawThumb = imgMatch[1];
      try {
        const urlObj = new URL(rawThumb);
        const token = urlObj.searchParams.get("token");
        if (token) {
          const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64").toString("utf-8"));
          if (payload && payload.url) {
            posterUrl = cleanCdnUrl(payload.url);
          }
        }
      } catch {
        // fallback
      }
      if (!posterUrl) {
        posterUrl = cleanCdnUrl(rawThumb);
      }
    }

    if (videoUrl || posterUrl) {
      return {
        success: true,
        shortcode,
        videoUrl,
        posterUrl,
        quality: "1080p Full HD",
        mediaType: videoUrl ? "video" : "image",
      };
    }

    return null;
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
        quality: "1080p HD",
        mediaType: "video",
      };
    }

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

    if (videoUrl || posterUrl) {
      return {
        success: true,
        shortcode,
        videoUrl: videoUrl || undefined,
        posterUrl: posterUrl || undefined,
        title: ogTitle?.[1] || undefined,
        caption: ogDesc?.[1] || undefined,
        quality: "1080p HD",
        mediaType: videoUrl ? "video" : "image",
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
  // Strategy 1: SnapSave / Rapid Extractor
  const snapResult = await scrapeFromSnapSave(shortcode);
  if (snapResult && (snapResult.videoUrl || snapResult.posterUrl)) {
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
    error: "Unable to fetch video. Please make sure the post is public and the link is correct.",
  };
}
