import { COUPLE_DP } from "@/data/dpallery";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "Couple DP for Instagram (2026) – Romantic, Cute & Aesthetic Matching Avatars",
    description:
      "Download romantic couple DP for Instagram in HD. Sunset love, rooftop romance, neon vibes, blooming floral, and moonlit matching couple profile pictures.",
    keywords: [
      "couple dp for instagram",
      "romantic couple dp",
      "cute couple dp for instagram",
      "matching couple dp instagram",
      "couple profile pictures",
      "love dp for instagram",
    ],
    canonical: "https://www.biosstyle.com/dp/couple-dp-for-instagram",
  },
  hero: {
    badge: "Romantic Matching Avatars · Updated 2026",
    titlePrimary: "Couple DP",
    titleSecondary: "for Instagram (Romantic & Cute)",
    subheading:
      "Find romantic, aesthetic, and matching couple profile pictures for you and your partner. Free HD downloads for Instagram & WhatsApp.",
    stats: [
      { value: "50+", label: "Couple DPs" },
      { value: "HD", label: "Ultra Crisp" },
      { value: "100%", label: "Free Download" },
      { value: "Matching", label: "Pairs" },
    ],
  },
  categories: [
    { id: "all", label: "All Couple DPs", count: COUPLE_DP.length },
    { id: "sunset", label: "Sunset & Silhouette" },
    { id: "neon", label: "Neon & Urban" },
    { id: "floral", label: "Floral & Nature" },
    { id: "moonlit", label: "Moonlit & Night" },
  ],
  images: COUPLE_DP.map((item, index) => ({
    id: `couple-dp-${index + 1}`,
    url: item.url,
    label: item.label,
    alt: `Couple DP for Instagram — ${item.label} romantic matching profile picture`,
    keyword: item.keyword,
    category: [
      item.label.toLowerCase().includes("sunset") ? "sunset" : "",
      item.label.toLowerCase().includes("neon") ? "neon" : "",
      item.label.toLowerCase().includes("bloom") || item.label.toLowerCase().includes("flower")
        ? "floral"
        : "",
      item.label.toLowerCase().includes("moon") ? "moonlit" : "",
    ].filter(Boolean),
    isNew: index < 2,
    isTrending: index === 0,
  })),
  tips: [
    {
      icon: "💑",
      title: "Matching Tones",
      text: "If using matching half-and-half DPs with your partner, ensure the color gradient across both profile rings aligns smoothly.",
    },
    {
      icon: "🌅",
      title: "Silhouette Power",
      text: "Sunset and golden hour silhouettes convey romance and mystery without putting full facial details on public display.",
    },
    {
      icon: "📱",
      title: "Test Live in Circular Mockup",
      text: "Click any couple DP on BiosStyle to simulate how the avatars look in the Instagram profile circle.",
    },
  ],
  faqs: [
    {
      question: "What is a couple DP for Instagram?",
      answer:
        "A couple DP for Instagram is a profile picture showing romantic moments, matching halves, or aesthetic silhouettes representing two partners.",
    },
    {
      question: "How do I download couple DPs for WhatsApp and Instagram?",
      answer:
        "Tap the 'Download' button on any couple DP card to instantly save the HD WebP image without watermarks.",
    },
  ],
  relatedPages: [
    {
      href: "/dp/love-dp-for-instagram",
      title: "Love DP for Instagram",
      emoji: "💖",
      description: "Romantic love profile pictures",
    },
    {
      href: "/captions/instagram-captions-for-couples",
      title: "Couple Captions",
      emoji: "✨",
      description: "Cute & romantic couple captions",
    },
    {
      href: "/dp/aesthetic-dp-for-instagram",
      title: "Aesthetic DP",
      emoji: "🌸",
      description: "Aesthetic profile pictures",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "👑",
      description: "Matching bios",
    },
  ],
  seoIntro: {
    title: "Celebrate Your Relationship with Romantic Couple DPs",
    paragraphs: [
      "Whether you're looking for a joint profile picture or matching silhouettes to share with your partner, our couple DP gallery offers high-definition, tasteful romantic aesthetics.",
      "Explore 50+ couple DPs across Sunset Romance, Neon Nightlife, Moonlit Hearts, and Floral Bloom themes. Test in our live Instagram Profile Simulator.",
    ],
  },
  accentColor: "pink",
};
