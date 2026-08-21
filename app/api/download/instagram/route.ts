import { NextRequest, NextResponse } from "next/server";
import { parseInstagramUrl } from "@/lib/instagram/parser";
import { scrapeInstagramMedia } from "@/lib/instagram/scraper";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { url } = body;

    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { success: false, error: "Please provide a valid Instagram URL." },
        { status: 400 }
      );
    }

    const parsed = parseInstagramUrl(url);
    if (!parsed.isValid || !parsed.shortcode) {
      return NextResponse.json(
        { success: false, error: parsed.error || "Invalid Instagram link." },
        { status: 400 }
      );
    }

    // Scrape media details
    const result = await scrapeInstagramMedia(parsed.shortcode);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error:
            result.error ||
            "Could not fetch media. Please make sure the account is public and the link is correct.",
        },
        { status: 422 }
      );
    }

    // Build proxy download link for single-item 1-click file saving
    const singleDownloadUrl = result.videoUrl || result.posterUrl;
    const isSingleVideo = result.mediaType === "video" || !!result.videoUrl;
    const singleExt = isSingleVideo ? "mp4" : "jpg";

    const proxyDownloadUrl = singleDownloadUrl
      ? `/api/download/proxy?url=${encodeURIComponent(singleDownloadUrl)}&filename=instagram_${parsed.shortcode}.${singleExt}`
      : undefined;

    // Enrich all items with direct proxy download links
    const itemsWithProxy = result.items?.map((item, idx) => {
      const isItemVideo = item.mediaType === "video";
      const ext = isItemVideo ? "mp4" : "jpg";
      const filename = item.filename || `instagram_${parsed.shortcode}_${idx + 1}.${ext}`;
      return {
        ...item,
        proxyDownloadUrl: `/api/download/proxy?url=${encodeURIComponent(item.url)}&filename=${encodeURIComponent(filename)}`,
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        ...result,
        items: itemsWithProxy,
        // Genuine mediaType from scraper: "video" | "image" | "carousel"
        mediaType: result.mediaType,
        canonicalUrl: parsed.canonicalUrl,
        proxyDownloadUrl,
      },
    });
  } catch (error) {
    console.error("API /api/download/instagram error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing the media. Please try again.",
      },
      { status: 500 }
    );
  }
}
