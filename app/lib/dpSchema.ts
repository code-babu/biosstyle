import type { DPGalleryPageData } from "@/types/dp";

export function generateDPGalleryJsonLd(data: DPGalleryPageData) {
  const pageTitle = data.meta.title;
  const canonicalUrl = data.meta.canonical;
  const firstImageUrl = data.images[0]?.url
    ? `https://www.biosstyle.com${data.images[0].url}`
    : "https://www.biosstyle.com/logo/logo.png";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description: data.meta.description,
        inLanguage: "en-US",
        datePublished: "2026-01-15T08:00:00+00:00",
        dateModified: data.meta.lastModified
          ? `${data.meta.lastModified}T00:00:00+00:00`
          : "2026-09-05T00:00:00+00:00",
        author: {
          "@type": "Person",
          name: "BiosStyle Editorial Team",
          url: "https://www.biosstyle.com/about",
          jobTitle: "Visual Curator",
        },
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://www.biosstyle.com/#website",
          url: "https://www.biosstyle.com",
          name: "BiosStyle",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          "@id": `${firstImageUrl}#primaryimage`,
          url: firstImageUrl,
          contentUrl: firstImageUrl,
          caption: `${data.hero.titlePrimary} - Instagram DP Preview`,
          creator: {
            "@type": "Organization",
            name: "BiosStyle",
            url: "https://www.biosstyle.com",
          },
          license: "https://www.biosstyle.com/terms-and-conditions",
          acquireLicensePage: canonicalUrl,
          creditText: "BiosStyle DP Gallery",
          copyrightNotice: "BiosStyle",
        },
        about: {
          "@type": "Thing",
          name: data.hero.titlePrimary,
        },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: data.images.length,
          itemListElement: data.images.map((img, index) => ({
            "@type": "ImageObject",
            position: index + 1,
            name: `${img.label} - ${img.keyword}`,
            caption: img.alt || `${img.label} HD Profile Picture for Instagram`,
            description: img.alt || `${img.label} - Instagram DP HD free download`,
            contentUrl: `https://www.biosstyle.com${img.url}`,
            thumbnailUrl: `https://www.biosstyle.com${img.url}`,
            width: "800",
            height: "800",
            encodingFormat: "image/webp",
            creator: {
              "@type": "Organization",
              name: "BiosStyle",
              url: "https://www.biosstyle.com",
            },
            license: "https://www.biosstyle.com/terms-and-conditions",
            acquireLicensePage: canonicalUrl,
            creditText: "BiosStyle DP Gallery",
            copyrightNotice: "BiosStyle",
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.biosstyle.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Instagram DP",
            item: "https://www.biosstyle.com/dp",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: data.hero.titlePrimary,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://www.biosstyle.com/#organization",
        name: "BiosStyle",
        url: "https://www.biosstyle.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.biosstyle.com/logo/logo.png",
        },
        sameAs: ["https://www.pinterest.com/biosstyle"],
      },
    ],
  };
}

export function generateDPFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (faqs || []).map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
