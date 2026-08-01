import type { Metadata } from "next";
import AestheticDPClient from "./AestheticDPClient";

export const metadata: Metadata = {
    title: "Aesthetic DP for Instagram 2026 – Trendy & Stylish Profile Pictures",
    description:
        "Explore the best aesthetic DP for Instagram — trendy profile pictures, stylish girl avatars, pastel DPs, and beautiful portrait aesthetics. Free HD downloads for Instagram & WhatsApp.",
    alternates: {
        canonical: "https://www.biosstyle.com/dp/aesthetic-dp-for-instagram",
    },
    openGraph: {
        title: "Aesthetic DP for Instagram 2026 – Trendy & Stylish Profile Pictures",
        description:
            "Discover aesthetic DPs for Instagram. Trendy, stylish, and beautiful profile pictures for girls.",
        type: "website",
        url: "https://www.biosstyle.com/dp/aesthetic-dp-for-instagram",
    },
    keywords: [
        "aesthetic dp for instagram",
        "aesthetic dp",
        "instagram aesthetic dp",
        "aesthetic profile picture",
        "trendy dp for instagram",
        "stylish dp",
        "aesthetic girl dp",
        "beautiful profile picture",
        "aesthetic instagram avatar",
        "instagram aesthetic profile",
    ],
};

export default function Page() {
    return <AestheticDPClient />;
}
