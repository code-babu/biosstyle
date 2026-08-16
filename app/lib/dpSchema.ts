import type { DPGalleryPageData } from "@/types/dp";

export function generateDPGalleryJsonLd(data: DPGalleryPageData) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: data.meta.title,
    description: data.meta.description,
    url: data.meta.canonical,
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      name: "BiosStyle",
      url: "https://www.biosstyle.com",
      logo: "https://www.biosstyle.com/logo/logo.png",
    },
    image: data.images.map((img, index) => ({
      "@type": "ImageObject",
      position: index + 1,
      name: `${img.label} — ${img.keyword}`,
      caption: img.alt || `${img.label} HD Profile Picture for Instagram`,
      description: img.alt,
      contentUrl: `https://www.biosstyle.com${img.url}`,
      thumbnailUrl: `https://www.biosstyle.com${img.url}`,
      width: "800",
      height: "800",
      encodingFormat: "image/webp",
      creator: {
        "@type": "Organization",
        name: "BiosStyle",
      },
      license: "https://www.biosstyle.com/terms",
      acquireLicensePage: data.meta.canonical,
      creditText: "BiosStyle DP Gallery",
      copyrightNotice: "BiosStyle",
    })),
  };
}

export function generateDPFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
