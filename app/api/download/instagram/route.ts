import { NextRequest, NextResponse } from "next/server";
import { parseInstagramUrl } from "@/lib/instagram/parser";
import { scrapeInstagramMedia } from "@/lib/instagram/scraper";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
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
            "Could not fetch video. Please make sure the account is public and the link is correct.",
        },
        { status: 422 }
      );
    }

    // Build proxy download link for 1-click file saving
    const proxyDownloadUrl = result.videoUrl
      ? `/api/download/proxy?url=${encodeURIComponent(result.videoUrl)}&filename=instagram_${parsed.shortcode}.mp4`
      : undefined;

    return NextResponse.json({
      success: true,
      data: {
        ...result,
        mediaType: parsed.mediaType || result.mediaType,
        canonicalUrl: parsed.canonicalUrl,
        proxyDownloadUrl,
      },
    });
  } catch (error) {
    console.error("API /api/download/instagram error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing the video. Please try again.",
      },
      { status: 500 }
    );
  }
}
