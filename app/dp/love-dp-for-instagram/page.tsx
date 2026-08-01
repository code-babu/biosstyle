import type { Metadata } from "next";
import LoveDPClient from "./LoveDPClient";

export const metadata: Metadata = {
    title: "Love DP for Instagram 2026 – Romantic & Cute Profile Pictures",
    description:
        "Find the best love DP for Instagram for girls — romantic profile pictures, cute couple-inspired DPs, heart-themed portraits, and beautiful love avatars. Free HD downloads for Instagram & WhatsApp.",
    alternates: {
        canonical: "https://www.biosstyle.com/dp/love-dp-for-instagram",
    },
    openGraph: {
        title: "Love DP for Instagram 2026 – Romantic & Cute Profile Pictures",
        description:
            "Explore romantic love DPs for Instagram. Cute, emotional, and beautiful love profile pictures for girls and couples.",
        type: "website",
        url: "https://www.biosstyle.com/dp/love-dp-for-instagram",
    },
    keywords: [
        "love dp for instagram",
        "love dp",
        "romantic dp",
        "cute dp for instagram",
        "love profile picture",
        "instagram love dp",
        "romantic profile picture",
        "love girl dp",
        "heart dp for instagram",
        "beautiful love dp",
    ],
};

export default function Page() {
    return <LoveDPClient />;
}
