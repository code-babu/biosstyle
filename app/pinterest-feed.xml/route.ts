import { NextRequest, NextResponse } from "next/server";
import { generatePinterestRssXml, getPinterestFeedItems } from "@/lib/pinterestFeed";

export const dynamic = "force-dynamic";
export const revalidate = 3600; // Cache for 1 hour

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || undefined;
    const format = searchParams.get("format");

    // Optional JSON endpoint if caller wants raw JSON data (e.g. for API posting script)
    if (format === "json") {
      const items = getPinterestFeedItems(category);
      return NextResponse.json(
        {
          total: items.length,
          category: category || "all",
          items,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
          },
        }
      );
    }

    const xml = generatePinterestRssXml(category);

    return new NextResponse(xml, {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Error generating Pinterest RSS feed:", error);
    return new NextResponse("Internal Server Error generating Pinterest feed", { status: 500 });
  }
}
