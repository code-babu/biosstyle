import { NextResponse } from "next/server";

const INDEXNOW_KEY = "db5be2f16196415aaa5816b651a82866";
const HOST = "www.biosstyle.com";
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;

// IndexNow API endpoints (Bing & IndexNow central)
const INDEXNOW_ENDPOINTS = ["https://api.indexnow.org/IndexNow", "https://www.bing.com/indexnow"];

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const urls: string[] = body.urls || body.urlList || [];

    if (!Array.isArray(urls) || urls.length === 0) {
      return NextResponse.json(
        { error: "Please provide an array of URLs in 'urls' or 'urlList'." },
        { status: 400 }
      );
    }

    // Format URLs ensuring they belong to the host
    const formattedUrls = urls.map((u) =>
      u.startsWith("http") ? u : `https://${HOST}${u.startsWith("/") ? u : `/${u}`}`
    );

    const payload = {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: formattedUrls,
    };

    const results = await Promise.allSettled(
      INDEXNOW_ENDPOINTS.map(async (endpoint) => {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json; charset=utf-8",
          },
          body: JSON.stringify(payload),
        });

        return {
          endpoint,
          status: response.status,
          statusText: response.statusText,
          ok: response.ok,
        };
      })
    );

    return NextResponse.json({
      success: true,
      submittedCount: formattedUrls.length,
      payload,
      results,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to submit URLs to IndexNow", details: String(error) },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "active",
    service: "IndexNow API Integration",
    host: HOST,
    keyLocation: KEY_LOCATION,
    usage: "Send a POST request with JSON body { 'urls': ['https://www.biosstyle.com/page-url'] }",
  });
}
