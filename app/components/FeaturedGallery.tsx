"use client";

import SocialCards, { CardItem } from "@/components/ui/card-fan-carousel";
import { Sparkles } from "lucide-react";
import { featuredDPGallery } from "@/dp/data";
import Link from "next/link";

const cards: CardItem[] = featuredDPGallery.map((dp) => ({
  imgUrl: dp.url,
  alt: dp.alt,
  linkUrl: "/dp",
}));

export default function FeaturedGallery() {
  return (
    <section className="w-full py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-6 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/50 px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Featured Collections
          </div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Trending Profile Pictures
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Browse our most popular DP categories
          </p>
        </div>

        <SocialCards cards={cards} />

        <div className="mt-4 text-center">
          <Link
            href="/dp"
            className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition hover:bg-primary/20"
          >
            Browse All DPs →
          </Link>
        </div>
      </div>
    </section>
  );
}
