"use client"

import * as React from "react"

import Header from "@/components/Header"
import Hero from "@/components/Hero"
import CategoryGrid from "@/components/CategoryGrid"
import TrendingBios from "@/components/TrendingBios"
import PopularCaptions from "@/components/PopularCaptions"
import StylishUsernames from "@/components/StylishUsernames"
import InstagramTools from "@/components/InstagramTools"
import DPGallery from "@/components/DPGallery"
import FestivalTrending from "@/components/FestivalTrending"
import FAQ from "@/components/FAQ"
import Footer from "@/components/Footer"

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />

      <main>
        <Hero />
        <CategoryGrid />
        <TrendingBios />
        <PopularCaptions />
        <StylishUsernames />
        <InstagramTools />
        <DPGallery />
        <FestivalTrending />
        <FAQ />
      </main>

      <Footer />
    </div>
  )
}

export default Home