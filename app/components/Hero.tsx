"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Search, Sparkles, ArrowRight } from "lucide-react"
import Marquee from "react-fast-marquee"
import { HERO_CHIPS } from "@/data/content"
import Image from "next/image"

const Hero: React.FC = () => {




  return (
    <section
      data-testid="hero-section"
      className="relative pt-28 sm:pt-36 pb-20 overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 bg-neon-radial pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-fuchsia-500/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Centered Logo */}
      <div className="relative flex justify-center mb-8">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image
            src="/logo/bs-logo.png"
            alt="BiosStyle Logo"
            width={200}
            height={200}
            priority
          />
        </motion.div>
      </div>

      {/* Floating UI elements */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="hidden md:block absolute top-32 left-8 lg:left-20 glass rounded-2xl px-4 py-3 shadow-2xl"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-neon-gradient" />
          <div>
            <div className="text-xs font-semibold">@aesthetic.aura</div>
            <div className="text-[10px] text-zinc-400">
              ✨ Sun-kissed soul
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="hidden md:block absolute top-40 right-8 lg:right-20 glass rounded-2xl px-4 py-3 shadow-2xl"
      >
        <div className="text-xs text-zinc-400 mb-1">Trending bio</div>
        <div className="text-sm font-semibold">👑 Born to stand out</div>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-zinc-300 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
          <span>1000+ trending bios, captions & usernames</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          data-testid="hero-headline"
          className="font-display font-extrabold text-4xl sm:text-5xl lg:text-7xl tracking-tighter leading-[0.95] max-w-4xl mx-auto"
        >
          Find <span className="text-gradient-neon">Stylish</span> Instagram
          <br className="hidden sm:block" /> Bios, Captions & Usernames
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto"
        >
          Explore trending{" "}
          <span className="text-zinc-200">Instagram bio for boys</span>,{" "}
          <span className="text-zinc-200">Instagram bio for girls</span>,
          aesthetic captions, stylish usernames, Instagram fonts, and viral
          copy-paste ideas.
        </motion.p>

        

        {/* Trending chips */}
        <div className="mt-10 -mx-4">
          <Marquee
            gradient
            gradientColor="#0a0a0a"
            gradientWidth={80}
            speed={35}
            pauseOnHover
          >
            {HERO_CHIPS.map((c, i: number) => (
              <span
                key={i}
                data-testid={`hero-chip-${i}`}
                className="mx-2 inline-flex items-center px-4 py-2 glass rounded-full text-sm text-zinc-200 hover:border-fuchsia-500/40 transition-colors cursor-default"
              >
                {c}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  )
}

export default Hero