import { NextRequest, NextResponse } from "next/server";
import { cleanCdnUrl } from "@/lib/instagram/scraper";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const rawMediaUrl = searchParams.get("url");
    const filename = searchParams.get("filename") || "instagram_video.mp4";

    if (!rawMediaUrl) {
      return NextResponse.json(
        { success: false, error: "Missing media URL parameter." },
        { status: 400 }
      );
    }

    const mediaUrl = cleanCdnUrl(rawMediaUrl);
    if (!mediaUrl) {
      return NextResponse.json(
        { success: false, error: "Invalid media URL provided." },
        { status: 400 }
      );
    }

    // Security check: ensure URL is from Instagram/Facebook CDN or trusted mirror
    const allowedHosts = [
      "cdninstagram.com",
      "fbcdn.net",
      "instagram.com",
      "fna.fbcdn.net",
      "scontent.cdninstagram.com",
      "rapidcdn.app",
      "d.rapidcdn.app",
      "snapsave.app",
      "fbcdn.com",
    ];

    let isValidHost = false;
    try {
      const parsedMediaUrl = new URL(mediaUrl);
      isValidHost = allowedHosts.some(
        (host) => parsedMediaUrl.hostname === host || parsedMediaUrl.hostname.endsWith(`.${host}`)
      );
    } catch {
      isValidHost = false;
    }

    if (!isValidHost) {
      return NextResponse.json(
        { success: false, error: "Invalid media source origin." },
        { status: 403 }
      );
    }

    // Fetch the video stream from CDN
    const response = await fetch(mediaUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
        Referer: "https://www.instagram.com/",
        Accept: "*/*",
      },
    });

    if (!response.ok || !response.body) {
      return NextResponse.json(
        { success: false, error: "Failed to stream video from Instagram CDN." },
        { status: 502 }
      );
    }

    const contentType = response.headers.get("content-type") || "video/mp4";
    const contentLength = response.headers.get("content-length");

    // Clean sanitize filename
    const safeFilename = filename.replace(/[^a-zA-Z0-9._-]/g, "_");

    const headers: Record<string, string> = {
      "Content-Disposition": `attachment; filename="${safeFilename}"`,
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=86400",
    };

    if (contentLength) {
      headers["Content-Length"] = contentLength;
    }

    return new NextResponse(response.body, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error("Proxy route error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to download media stream." },
      { status: 500 }
    );
  }
}
