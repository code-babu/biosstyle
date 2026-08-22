import type { Metadata } from "next";
import { ContentCollectionTemplate } from "@/components/common/ContentCollectionTemplate";
import { JsonLdScript } from "@/components/common/JsonLdScript";
import { pageData, jsonLd, faqJsonLd } from "./data";
import { AttitudeBioEditorialGuide } from "./AttitudeBioEditorialGuide";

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

export default function InstagramBioForGirlsAttitudePage() {
  return (
    <>
      <JsonLdScript data={jsonLd} id="webpage-jsonld" />
      <JsonLdScript data={faqJsonLd} id="faq-jsonld" />
      <ContentCollectionTemplate data={pageData}>
        <AttitudeBioEditorialGuide />
      </ContentCollectionTemplate>
    </>
  );
}
