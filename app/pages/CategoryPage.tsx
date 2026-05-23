import * as React from "react"
import { Link, useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Sparkles } from "lucide-react"

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import TrendingBios from "@/components/TrendingBios"
import PopularCaptions from "@/components/PopularCaptions"
import StylishUsernames from "@/components/StylishUsernames"
import DPGallery from "@/components/DPGallery"
import InstagramTools from "@/components/InstagramTools"

const TITLE_MAP: Record<string, string> = {
  bios: "Instagram Bios",
  captions: "Instagram Captions",
  usernames: "Stylish Instagram Usernames",
  dp: "Instagram DP Ideas",
  fonts: "Stylish Instagram Fonts",
  tools: "Instagram Tools",
  "bio-for-girls": "Instagram Bio For Girls",
  "bio-for-boys": "Instagram Bio For Boys",
  "bio-generator": "Instagram Bio Generator",
}

const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()

  const title: string =
    (slug && TITLE_MAP[slug]) ||
    slug
      ?.replace(/-/g, " ")
      .replace(/\bw/g, (c: string) => c.toUpperCase()) ||
    "Category"

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />

      <main>
        {/* Page hero */}
        <section className="relative pt-28 sm:pt-36 pb-12 overflow-hidden">
          <div
            className="absolute inset-0 bg-neon-radial pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Link
              to="/"
              data-testid="back-home-link"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to home
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
              Curated collection
            </motion.div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-[0.95]">
              <span className="text-gradient-neon">{title}</span>
            </h1>

            <p className="mt-5 text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
              Hand-picked, copy-paste ready content. Tap any card to
              copy. Refresh for fresh ideas.
            </p>
          </div>
        </section>

        {/* Re-use the relevant sections (placeholder MVP) */}
        <TrendingBios />
        <PopularCaptions />
        <StylishUsernames />
        <DPGallery />
        <InstagramTools />
      </main>

      <Footer />
    </div>
  )
}

export default CategoryPage