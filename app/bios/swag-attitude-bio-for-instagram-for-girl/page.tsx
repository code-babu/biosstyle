import dynamic from "next/dynamic";
import { pageMetadata } from "./data";

const SwagClient = dynamic(() => import("./BioPageClient"), { ssr: false });

export const metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description,
  alternates: {
    canonical: pageMetadata.canonical,
  },
};

export default function SwagAttitudeBioForInstagramGirlPage() {
  return <SwagClient />;
}
