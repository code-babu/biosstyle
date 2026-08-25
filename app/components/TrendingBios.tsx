"use client";

import * as React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Heart, Check, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { TRENDING_BIOS } from "@/lib/siteContent";

type Bio = {
  category: string;
  text: string;
  keyword: string;
};

const TrendingBios: React.FC = () => {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [saved, setSaved] = useState<Set<number>>(new Set());

  const copy = async (text: string, i: number): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(i);
      toast.success("Bio copied to clipboard ✨");

      setTimeout(() => setCopiedIdx(null), 1500);
    } catch {
      toast.error("Could not copy. Please try again.");
    }
  };

  const toggleSave = (i: number): void => {
    setSaved((s) => {
      const n = new Set(s);
      if (n.has(i)) {
        n.delete(i);
      } else {
        n.add(i);
      }
      return n;
    });
  };

  return (
    <section data-testid="trending-bios" className="relative py-16 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-primary mb-3">Hot Right Now</p>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
              Trending <span className="text-gradient-neon">Instagram Bios</span>
            </h2>

            <p className="mt-3 text-sm text-muted-foreground max-w-xl">
              Hand-picked attitude bios, VIP bios and Instagram stylish bio lines — tap to copy.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRENDING_BIOS.map((b: Bio, i: number) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.4,
                delay: (i % 6) * 0.05,
              }}
              data-testid={`bio-card-${i}`}
              className="group relative rounded-2xl glass p-5 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.18)] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                  {b.category}
                </span>

                <button
                  data-testid={`bio-save-${i}`}
                  onClick={() => toggleSave(i)}
                  aria-label={saved.has(i) ? "Remove bio from favorites" : "Save bio to favorites"}
                  className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      saved.has(i) ? "text-primary fill-primary" : "text-muted-foreground"
                    }`}
                  />
                </button>
              </div>

              <p className="font-display text-base sm:text-lg leading-snug text-foreground min-h-[80px]">
                {b.text}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{b.keyword}</span>

                <button
                  data-testid={`bio-copy-${i}`}
                  onClick={() => copy(b.text, i)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-muted/60 hover:bg-primary hover:text-primary-foreground border border-border transition-all min-h-[36px]"
                >
                  {copiedIdx === i ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}

                  {copiedIdx === i ? "Copied" : "Copy"}
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="/bios"
            data-testid="view-more-bios"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:border-primary/40 hover:-translate-y-0.5 transition-all text-sm font-medium text-foreground"
          >
            View More Bios <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default TrendingBios;
