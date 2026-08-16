"use client";

import * as React from "react";

import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import TrendingBios from "@/components/TrendingBios";
import PopularCaptions from "@/components/PopularCaptions";
import StylishUsernames from "@/components/StylishUsernames";
import DPGallery from "@/components/DPGallery";
import FAQ from "@/components/FAQ";

const Home: React.FC = () => {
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
};

export default Home;
