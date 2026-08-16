import type { Metadata } from "next";
import { DPGalleryTemplate } from "@/components/common/DPGalleryTemplate";
import { JsonLdScript } from "@/components/common/JsonLdScript";
import { generateDPGalleryJsonLd, generateDPFaqJsonLd } from "@/lib/dpSchema";
import { pageData } from "./data";

export const metadata: Metadata = {
  title: pageData.meta.title,
  description: pageData.meta.description,
  keywords: pageData.meta.keywords,
  alternates: {
    canonical: pageData.meta.canonical,
  },
  openGraph: {
    title: pageData.meta.title,
    description: pageData.meta.description,
    url: pageData.meta.canonical,
    type: "website",
    siteName: "BiosStyle",
    images: [
      {
        url: `https://www.biosstyle.com${pageData.images[0]?.url || "/logo/logo.png"}`,
        width: 800,
        height: 800,
        alt: pageData.meta.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageData.meta.title,
    description: pageData.meta.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function BestDPForInstagramForGirlsPage() {
  const jsonLd = generateDPGalleryJsonLd(pageData);
  const faqJsonLd = generateDPFaqJsonLd(pageData.faqs);

  return (
    <>
      <JsonLdScript data={jsonLd} id="dp-gallery-jsonld" />
      <JsonLdScript data={faqJsonLd} id="dp-faq-jsonld" />
      <DPGalleryTemplate data={pageData} />
    </>
  );
}
