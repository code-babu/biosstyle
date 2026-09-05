import type { Metadata } from "next";
import { ContentCollectionTemplate } from "@/components/common/ContentCollectionTemplate";
import { pageData } from "./data";

export const metadata: Metadata = {
  title: pageData.meta.title,
  description: pageData.meta.description,
  keywords: pageData.meta.keywords,
  alternates: {
    canonical: "https://www.biosstyle.com/bios/instagram-bio-for-girls-attitude",
  },
  openGraph: {
    title: pageData.meta.title,
    description: pageData.meta.description,
    url: "https://www.biosstyle.com/bios/instagram-bio-for-girls-attitude",
    type: "website",
    siteName: "BiosStyle",
  },
  twitter: {
    card: "summary_large_image",
    title: pageData.meta.title,
    description: pageData.meta.description,
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function SwagAttitudeBioForInstagramForGirlPage() {
  return <ContentCollectionTemplate data={pageData} />;
}
