"use client";

import * as React from "react";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Copy, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { toast } from "sonner";
import { POPULAR_CAPTIONS } from "@/lib/siteContent";

const PopularCaptions: React.FC = () => {
  const scroller = useRef<HTMLDivElement | null>(null);

  const scrollBy = (dir: number): void => {
    if (!scroller.current) return;

    scroller.current.scrollBy({
      left: dir * 320,
      behavior: "smooth",
    });
  };

  const copy = async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Caption copied ✨");
    } catch {
      toast.error("Could not copy.");
    }
  };

  return (
    <section
      data-testid="popular-captions"
      className="relative py-16 sm:py-20 lg:py-28 bg-card/30 border-y border-border/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-wide text-primary mb-3">Swipe & Copy</p>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
            Popular <span className="text-gradient-neon">Instagram Captions</span>
          </h2>

          <p className="mt-3 text-sm text-muted-foreground max-w-xl">
            Aesthetic captions for Instagram, self love captions, saree captions, nature & best
            friend lines.
          </p>
        </div>

        <div className="relative group">
          {/* Carousel Previous Navigation Button */}
          <button
            data-testid="captions-prev"
            onClick={() => scrollBy(-1)}
            className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full glass bg-card/85 text-foreground backdrop-blur-md items-center justify-center hover:border-primary/50 hover:scale-105 transition-all shadow-xl cursor-pointer"
            aria-label="Previous captions"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Carousel Track */}
          <div
            ref={scroller}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4"
          >
            {POPULAR_CAPTIONS.map((c, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.4,
                  delay: (i % 4) * 0.05,
                }}
                className="snap-start shrink-0 w-[280px] sm:w-[320px]"
                data-testid={`caption-card-${i}`}
              >
                <div
                  className={`relative h-[260px] rounded-3xl p-6 overflow-hidden bg-gradient-to-br ${
                    c.color || "from-purple-600 to-fuchsia-600"
                  } shadow-[0_10px_40px_rgba(0,0,0,0.45)]`}
                >
                  <div className="absolute inset-0 bg-black/35" aria-hidden="true" />

                  <div className="absolute -bottom-6 -right-6 opacity-20">
                    <Quote className="w-32 h-32 text-white" />
                  </div>

                  <div className="relative flex flex-col h-full">
                    <span className="self-start text-xs font-semibold px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white">
                      {c.tag}
                    </span>

                    <p className="mt-auto font-display text-xl leading-snug text-white">{c.text}</p>

                    <button
                      data-testid={`caption-copy-${i}`}
                      onClick={() => copy(c.text)}
                      className="mt-4 inline-flex self-start items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white transition-colors min-h-[36px]"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Carousel Next Navigation Button */}
          <button
            data-testid="captions-next"
            onClick={() => scrollBy(1)}
            className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full glass bg-black/75 backdrop-blur-md items-center justify-center hover:border-fuchsia-500/50 hover:scale-105 transition-all shadow-xl cursor-pointer"
            aria-label="Next captions"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularCaptions;
