import { motion } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { FESTIVALS } from "@/data/content";

export const FestivalTrending = () => {
  return (
    <section data-testid="festival-trending" className="relative py-16 sm:py-20 lg:py-24 bg-[#0c0c0c] overflow-hidden">
      {/* Marquee strip */}
      <div className="mb-12 border-y border-white/5 py-3 bg-black/40">
        <Marquee speed={45} gradient={false}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="mx-8 inline-flex items-center gap-3 text-sm font-display font-semibold uppercase tracking-[0.25em] text-zinc-300">
              <Sparkles className="w-4 h-4 text-fuchsia-400" />
              Trending now · Diwali captions · Eid bios · Friendship lines · Couple captions · Birthday bios
            </span>
          ))}
        </Marquee>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">Festival mood</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Trending <span className="text-gradient-neon">Festival Content</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {FESTIVALS.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                href={`/category/${f.title.toLowerCase().replace(/s+/g, '-')}`}
                data-testid={`festival-card-${i}`}
                className="group relative block rounded-2xl overflow-hidden h-44 sm:h-48"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient}`} aria-hidden="true" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" aria-hidden="true" />
                <div className="absolute -bottom-4 -right-4 text-7xl opacity-30 select-none" aria-hidden="true">
                  {f.emoji}
                </div>
                <div className="relative h-full p-5 flex flex-col justify-between">
                  <span className="self-start text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-white/20 backdrop-blur-md text-white">
                    {f.keyword}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white leading-tight">{f.title}</h3>
                    <p className="text-xs text-white/80 mt-1">{f.sub}</p>
                    <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                      Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FestivalTrending;
