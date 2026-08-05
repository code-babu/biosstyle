import type { Metadata } from "next";
import { pageMetadata } from "./data";
import AttitudeBioForBoysClient from "./BioPageClient";

export const metadata: Metadata = {
    title: pageMetadata.title,
    description: pageMetadata.description,
    keywords: pageMetadata.keywords,
    alternates: {
        canonical: pageMetadata.canonical,
    },
    openGraph: {
        title: pageMetadata.title,
        description: pageMetadata.description,
        url: pageMetadata.canonical,
        type: "website",
        siteName: "BiosStyle",
    },
    twitter: {
        card: "summary_large_image",
        title: pageMetadata.title,
        description: pageMetadata.description,
    },
    robots: "index, follow",
};

export default function InstagramBioForBoysAttitudePage() {
    return <AttitudeBioForBoysClient />;
}
