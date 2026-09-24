import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const target = category ? `/feeds/${encodeURIComponent(category)}.xml` : "/feeds/all-dp.xml";

  return NextResponse.redirect(new URL(target, request.url), 301);
}
