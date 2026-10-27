import type { CollectionPageData } from "@/types/content";

/**
 * Generates a unified Schema.org @graph JSON-LD structure including:
 * - CollectionPage
 * - BreadcrumbList (Home > Section > Page)
 * - ItemList (Indexed items)
 * - FAQPage (Structured Q&As)
 */
export function generateCollectionJsonLd(data: CollectionPageData) {
  const canonical = data.meta.canonical;
  const isCaptions = canonical.includes("/captions");
  const isUsernames = canonical.includes("/usernames");
  const isDP = canonical.includes("/dp");

  let sectionName = "Instagram Bios";
  let sectionUrl = "https://www.biosstyle.com/bios";

  if (isCaptions) {
    sectionName = "Instagram Captions";
    sectionUrl = "https://www.biosstyle.com/captions";
  } else if (isUsernames) {
    sectionName = "Instagram Usernames";
    sectionUrl = "https://www.biosstyle.com/usernames";
  } else if (isDP) {
    sectionName = "Instagram DP";
    sectionUrl = "https://www.biosstyle.com/dp";
  }

  const allItems = (data.categories || []).flatMap((cat) => cat.items || []);

  const modifiedDate = data.meta.lastModified
    ? `${data.meta.lastModified}T00:00:00+00:00`
    : "2026-09-05T00:00:00+00:00";

  const graph: Record<string, unknown>[] = [
    {
      "@type": "CollectionPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: data.meta.title,
      description: data.meta.description,
      inLanguage: "en",
      datePublished: "2026-01-15T08:00:00+00:00",
      dateModified: modifiedDate,
      author: {
        "@type": "Person",
        name: "BiosStyle Editorial Team",
        url: "https://www.biosstyle.com/about",
        jobTitle: "Social Media Strategist",
      },
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://www.biosstyle.com/#website",
        name: "BiosStyle",
        url: "https://www.biosstyle.com",
      },
      breadcrumb: {
        "@id": `${canonical}#breadcrumb`,
      },
      mainEntity: {
        "@id": `${canonical}#itemlist`,
      },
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
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: data.meta.parentPage
        ? [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.biosstyle.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: sectionName,
              item: sectionUrl,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: data.meta.parentPage.name,
              item: data.meta.parentPage.url,
            },
            {
              "@type": "ListItem",
              position: 4,
              name: data.meta.title,
              item: canonical,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.biosstyle.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: sectionName,
              item: sectionUrl,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: data.meta.title,
              item: canonical,
            },
          ],
    },
    {
      "@type": "ItemList",
      "@id": `${canonical}#itemlist`,
      name: data.meta.title,
      numberOfItems: allItems.length,
      itemListElement: allItems.slice(0, 50).map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.text,
      })),
    },
  ];

  if (data.faqs && data.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: data.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
