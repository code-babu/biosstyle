import type { Metadata } from "next";
import DPClient from "./DPClient";

export const metadata: Metadata = {
    title: "Instagram DP for Girls 2026 – Cute, Aesthetic & Beautiful Girl DP",
    description:
        "Browse 200+ best Instagram DP for girls – cute girl dp, hidden face dp, aesthetic dp, simple dp and dp with quotes. Free HD girl dp for Instagram & WhatsApp.",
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