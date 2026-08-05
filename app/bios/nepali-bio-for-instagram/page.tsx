import dynamic from "next/dynamic";
import { pageMetadata } from "./data";

const NepaliBioClient = dynamic(() => import("./BioPageClient"));

export const metadata = {
    title: pageMetadata.title,
    description: pageMetadata.description,
    keywords: pageMetadata.keywords,
    alternates: {
        canonical: pageMetadata.canonical,
    },
};

export default function NepaliBioForInstagramPage() {
    return <NepaliBioClient />;
}
