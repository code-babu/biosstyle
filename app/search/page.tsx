import { Suspense } from "react";
import type { Metadata } from "next";
import SearchClient from "./SearchClient";

export const metadata: Metadata = {
  title: "Search Instagram Bios, Captions, Usernames & DP — BiosStyle",
  description:
    "Search across 50,000+ Instagram bios, viral captions, aesthetic usernames, and HD DP images. Instant 1-click copy and free downloads.",
  alternates: {
    canonical: "https://www.biosstyle.com/search",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#070709] flex items-center justify-center text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 animate-ping" />
            <span className="text-sm font-medium">Loading search results...</span>
          </div>
        </div>
      }
    >
      <SearchClient />
    </Suspense>
  );
}
