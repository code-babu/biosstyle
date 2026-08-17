import { COUPLE_DP } from "@/dp/data";
import type { DPGalleryPageData } from "@/types/dp";

export const pageData: DPGalleryPageData = {
  meta: {
    title: "50+ Matching Couple DP for Instagram [HD Download]",
    description:
      "Download 50+ matching couple DP for Instagram & WhatsApp in HD. Sunset love silhouettes, rooftop romance, cute partner avatars & same DP for couples.",
    keywords: [
      "couple dp for instagram",
      "couple same dp for instagram",
      "matching couple dp instagram",
      "romantic couple matching dp",
      "cute couple dp for instagram",
      "couple insta dp",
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
    { id: "matching", label: "Matching Pairs & Same DP" },
    { id: "sunset", label: "Sunset & Silhouette" },
    { id: "neon", label: "Neon & Urban" },
    { id: "floral", label: "Floral & Nature" },
    { id: "moonlit", label: "Moonlit & Night" },
  ],
  images: COUPLE_DP.map((item, index) => {
    const lbl = item.label.toLowerCase();
    const categories = [
      lbl.includes("sunset") || lbl.includes("silhouette") ? "sunset" : "",
      lbl.includes("neon") || lbl.includes("rooftop") ? "neon" : "",
      lbl.includes("bloom") || lbl.includes("flower") || lbl.includes("floral") ? "floral" : "",
      lbl.includes("moon") || lbl.includes("night") ? "moonlit" : "",
      lbl.includes("classic") || lbl.includes("love") || lbl.includes("sunset") ? "matching" : "",
    ].filter(Boolean);

    return {
      id: `couple-dp-${index + 1}`,
      url: item.url,
      label: item.label,
      alt: `${item.label} — Couple DP for Instagram romantic matching profile picture`,
      keyword: item.keyword || "Couple DP for Instagram matching pair",
      category: categories.length > 0 ? categories : ["matching"],
      isNew: index < 2,
      isTrending: index === 0 || index === 1,
    };
  }),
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
