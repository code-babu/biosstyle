import type { Metadata } from "next";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import { HomeDownloaderHighlight } from "@/components/HomeDownloaderHighlight";
import TrendingBios from "@/components/TrendingBios";
import PopularCaptions from "@/components/PopularCaptions";
import StylishUsernames from "@/components/StylishUsernames";
import DPGallery from "@/components/DPGallery";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "BiosStyle – 50,000+ Instagram Bios, Captions & DP [HD]",
  description:
    "Explore trending Instagram bios for girls & boys, aesthetic captions, stylish usernames, and HD profile picture DPs. Instant 1-click copy & free downloads.",
  alternates: {
    canonical: "https://www.biosstyle.com",
  },
  openGraph: {
    title: "BiosStyle – 50,000+ Instagram Bios, Captions & DP [HD]",
    description:
      "Explore trending Instagram bios for girls & boys, aesthetic captions, stylish usernames, and HD profile picture DPs.",
    url: "https://www.biosstyle.com",
    type: "website",
    siteName: "BiosStyle",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main>
        <Hero />
        <CategoryGrid />
        <HomeDownloaderHighlight />
        <TrendingBios />
        <PopularCaptions />
        <StylishUsernames />
        <DPGallery />
        <FAQ />
      </main>
    </div>
  );
}
