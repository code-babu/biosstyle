import * as React from "react"
import { motion } from "framer-motion"
import { Download, ImageIcon } from "lucide-react"
import { COUPLE_DP, INSTA_DP_FOR_GIRLS } from "@/data/dpallery"

const shuffleArray = <T,>(items: T[]) => {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
      ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

const DPGallery: React.FC = () => {
  const galleryItems = React.useMemo(
    () => shuffleArray([...COUPLE_DP, ...INSTA_DP_FOR_GIRLS]),
    []
  )

  return (
    <section
      data-testid="dp-gallery"
      className="relative py-16 sm:py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-pink-400 mb-3">
              Pinterest style
            </p>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
              Trending{" "}
              <span className="text-gradient-neon">Instagram DP Ideas</span>
            </h2>

            <p className="mt-3 text-sm text-zinc-400 max-w-xl">
              Aesthetic dp for Instagram, couple dp, anime dp, black dp & soft
              girl dp — saved by 12k+ creators.
            </p>
          </div>
        </div>

        <div className="masonry-3">
          {galleryItems.map((g, i: number) => (
            <motion.div
              key={`${g.url}-${i}`}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              className="mb-4 break-inside-avoid"
              data-testid={`dp-card-${i}`}
            >
              <div
                className={`group relative ${g.h} rounded-2xl overflow-hidden bg-zinc-900`}
              >
                <img
                  src={g.url}
                  alt={`${g.label} - ${g.keyword}`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-90"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between">
                  <div>
                    <div className="text-xs text-zinc-300/80">{g.keyword}</div>
                    <div className="font-display font-semibold text-base text-white">
                      {g.label}
                    </div>
                  </div>

                  <button
                    data-testid={`dp-save-${i}`}
                    className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black text-xs font-semibold hover:scale-105"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Save
                  </button>
                </div>

                <div className="absolute top-3 right-3 w-8 h-8 rounded-full glass-strong flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ImageIcon className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DPGallery