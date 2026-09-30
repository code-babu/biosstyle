"use client";

import SocialCards, { CardItem } from "@/components/ui/card-fan-carousel";
import { featuredDPGallery } from "@/dp/data";

const cards: CardItem[] = featuredDPGallery.map((dp) => ({
  imgUrl: dp.url,
  alt: dp.alt,
  linkUrl: "/dp",
}));

export default function DPFeaturedFan() {
  return <SocialCards cards={cards} />;
}
