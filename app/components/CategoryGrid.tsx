"use client"

import * as React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { CATEGORIES } from "@/data/content"

const CategoryGrid: React.FC = () => {
  return (
    <section
      data-testid="category-grid"
      className="relative py-16 sm:py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-fuchsia-400 mb-3">
              Quick categories
            </p>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
              Everything for your{" "}
              <span className="text-gradient-neon">
                Instagram aesthetic
              </span>
            </h2>
          </div>

          <p className="text-sm text-zinc-400 max-w-sm">
            From attitude bios for boys to aesthetic captions and stylish
            usernames — pick a vibe.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {CATEGORIES.map((c, i: number) => {
            const Icon = c.icon

            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
              >
                <Link
                  href={c.href}
                  data-testid={`category-card-${i}`}
                  className="group relative block h-full rounded-2xl overflow-hidden glass p-5 sm:p-6 hover:-translate-y-1 hover:border-fuchsia-500/30 transition-all duration-300"
                >
                  <div
                    className={`absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${c.gradient} opacity-40 blur-2xl group-hover:opacity-70 transition-opacity`}
                    aria-hidden="true"
                  />

                  <div className="relative flex items-start justify-between mb-8">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <Icon
                        className="w-5 h-5 text-white"
                        strokeWidth={2.25}
                      />
                    </div>
                    {/* 
                    <span className="text-[10px] uppercase tracking-wider text-zinc-500 glass px-2 py-1 rounded-full">
                      {c.count}
                    </span> */}
                  </div>

                  <div className="relative">
                    <h3 className="font-display font-semibold text-base sm:text-lg leading-tight mb-1">
                      {c.title}
                    </h3>

                    <p className="text-xs text-zinc-400">{c.sub}</p>
                  </div>

                  <ArrowUpRight className="relative mt-5 w-5 h-5 text-zinc-500 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CategoryGrid