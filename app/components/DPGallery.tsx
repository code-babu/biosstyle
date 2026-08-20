"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Download, ImageIcon } from "lucide-react";
import Image from "next/image";
import { COUPLE_DP, INSTA_DP_FOR_GIRLS } from "@/dp/data";

const compareDpItems = (a: { url: string }, b: { url: string }) => a.url.localeCompare(b.url);

const DPGallery: React.FC = () => {
  const galleryItems = React.useMemo(
    () => [...COUPLE_DP, ...INSTA_DP_FOR_GIRLS].sort(compareDpItems),
    []
  );

  return (
    <section data-testid="dp-gallery" className="relative py-16 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-pink-400 mb-3">Pinterest style</p>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
              Trending <span className="text-gradient-neon">Instagram DP Ideas</span>
            </h2>

            <p className="mt-3 text-sm text-zinc-400 max-w-xl">
              Aesthetic dp for Instagram, couple dp, anime dp, black dp & soft girl dp — saved by
              12k+ creators.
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
              <div className={`group relative ${g.h} rounded-2xl overflow-hidden bg-zinc-900`}>
                <Image
                  src={g.url}
                  alt={`${g.label} - ${g.keyword}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-[1.06] transition-transform duration-500"
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-90"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between">
                  <div>
                    <div className="text-xs text-zinc-300/80">{g.keyword}</div>
                    <div className="font-display font-semibold text-base text-white">{g.label}</div>
                  </div>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const pageUrl = `${window.location.origin}/dp`;
                        const imgUrl = `${window.location.origin}${g.url}`;
                        const desc = `${g.label} – ${g.keyword}. Download HD on BiosStyle #InstagramDP #AestheticDP #BiosStyle`;
                        window.open(
                          `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(pageUrl)}&media=${encodeURIComponent(imgUrl)}&description=${encodeURIComponent(desc)}`,
                          "_blank",
                          "noopener,noreferrer,width=750,height=600"
                        );
                      }}
                      title="Pin to Pinterest"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E60023] hover:bg-[#c9001f] text-white text-xs font-semibold hover:scale-105 transition-all shadow-md shadow-red-900/30"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.357-.053.225-.177.271-.407.165-1.52-.709-2.469-2.933-2.469-4.721 0-3.847 2.795-7.382 8.06-7.382 4.282 0 7.61 3.052 7.61 7.13 0 4.255-2.683 7.679-6.408 7.679-1.251 0-2.428-.65-2.83-1.417l-.77 2.937c-.279 1.074-1.032 2.42-1.537 3.242C10.28 23.844 11.127 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                      </svg>
                      Pin
                    </button>

                    <a
                      href={g.url}
                      download
                      data-testid={`dp-save-${i}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black text-xs font-semibold hover:scale-105 transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Save
                    </a>
                  </div>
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
  );
};

export default DPGallery;
