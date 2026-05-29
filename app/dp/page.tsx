import type { Metadata } from "next";
import DPClient from "./DPClient";

export const metadata: Metadata = {
    title: "Instagram DP for Girls 2026 – Cute, Aesthetic & Beautiful Girl DP",
    description:
        "Browse 200+ best Instagram DP for girls – cute girl dp, hidden face dp, aesthetic dp, simple dp and dp with quotes. Free HD girl dp for Instagram & WhatsApp.",
    keywords: [
        "instagram dp for girls",
        "girls dp for instagram",
        "best dp for instagram for girls",
        "girl dp for instagram",
        "dp for instagram for girls",
        "instagram dp for girls hidden face",
        "cute girl pic for dp instagram",
        "beautiful girl dp for instagram",
        "simple girl dp for instagram",
        "cute instagram whatsapp dp for girls",
        "dp for instagram for girl with quotes",
        "instagram dp images for girl",
        "cute girls dp for instagram",
    ],
    openGraph: {
        title: "Instagram DP for Girls 2026 – Cute, Aesthetic & Beautiful Girl DP",
        description:
            "Find the best Instagram DP for girls. Aesthetic, cute, hidden face, simple and quote DPs — all free HD.",
        type: "website",
        url: "https://www.biostyle.com/dp",
    },
};

export default function Page() {
    return <DPClient />;
}