import dynamic from "next/dynamic";
import { pageMetadata } from "./data";

const SadBioClient = dynamic(() => import("./BioPageClient"), { ssr: false });

export const metadata = {
    title: pageMetadata.title,
    description: pageMetadata.description,
     alternates: {
        canonical: pageMetadata.canonical,
      },
    keywords: pageMetadata.keywords ?? "sad bio for instagram in hindi, hindi bio, sad instagram bio, hindi quotes",
};

export default function SadBioInstagramInHindiPage() {
    return <SadBioClient />;
}
