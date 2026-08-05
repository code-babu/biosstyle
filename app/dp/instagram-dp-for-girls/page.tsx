import type { Metadata } from "next";
import GirlsDPClient from "./GirlsDPClient";

export const metadata: Metadata = {
    title: "Instagram Girls DP 2026 – Beautiful & Stylish Girl Profile Pictures",
    description:
        "Explore 50+ best Instagram girls DP – beautiful girl profile pictures, stylish girl DPs, confident girl portraits, and elegant female avatars. Free HD girls DP for Instagram & WhatsApp.",
    alternates: {
        canonical: "https://www.biosstyle.com/dp/instagram-dp-for-girls",
    },
    openGraph: {
        title: "Instagram Girls DP 2026 – Beautiful & Stylish Girl Profile Pictures",
        description:
            "Find the best Instagram girls DP. Beautiful, stylish, confident, and elegant girl DPs — all free HD.",
        type: "website",
        url: "https://www.biosstyle.com/dp/instagram-dp-for-girls",
    },
    keywords: [
        "instagram girls dp",
        "girls dp",
        "girls profile picture",
        "beautiful girl dp",
        "instagram dp for girls",
        "stylish girl dp",
        "girl dp for instagram",
        "confident girl dp",
        "elegant girl picture",
        "girls dp for instagram",
    ],
};

export default function Page() {
    return <GirlsDPClient />;
}
