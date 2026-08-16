import type { Metadata } from "next";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import TrendingBios from "@/components/TrendingBios";
import PopularCaptions from "@/components/PopularCaptions";
import StylishUsernames from "@/components/StylishUsernames";
import DPGallery from "@/components/DPGallery";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "BiosStyle — 50,000+ Trending Instagram Bios, Captions, Usernames & DP",
  description:
    "Explore trending Instagram bios for girls & boys, aesthetic captions, stylish usernames, and HD profile picture DPs. Instant 1-click copy & free downloads.",
  alternates: {
    canonical: "https://www.biosstyle.com",
  },
  openGraph: {
    title: "BiosStyle — 50,000+ Trending Instagram Bios, Captions, Usernames & DP",
    description:
      "Explore trending Instagram bios for girls & boys, aesthetic captions, stylish usernames, and HD profile picture DPs.",
    url: "https://www.biosstyle.com",
    type: "website",
    siteName: "BiosStyle",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <main>
        <Hero />
        <CategoryGrid />
        <TrendingBios />
        <PopularCaptions />
        <StylishUsernames />
        <DPGallery />
        <FAQ />
      </main>
    </div>
  );
}
