import type { Metadata } from "next";
import CoupleDPClient from "./CoupleDPClient";

export const metadata: Metadata = {
    title: "Couple DP for Instagram 2026 – Romantic Couple Profile Pictures",
    description:
        "Explore the best couple DP for Instagram — romantic couple profile pictures, matching avatar pairs, stylish partner DPs, and beautiful love portraits. Free HD downloads for Instagram & WhatsApp.",
    alternates: {
        canonical: "https://www.biosstyle.com/dp/couple-dp-for-instagram",
    },
    openGraph: {
        title: "Couple DP for Instagram 2026 – Romantic Couple Profile Pictures",
        description:
            "Discover romantic couple DPs for Instagram. Cute matching DPs, partner photos, and love-worthy profile pictures for couples.",
        type: "website",
        url: "https://www.biosstyle.com/dp/couple-dp-for-instagram",
    },
    keywords: [
        "couple dp for instagram",
        "couple dp",
        "instagram couple dp",
        "romantic couple dp",
        "match dp",
        "partner dp",
        "love couple dp",
        "couple profile picture",
        "couple avatar",
        "instagram couple profile",
    ],
};

export default function Page() {
    return <CoupleDPClient />;
}
