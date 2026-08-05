import type { Metadata } from "next";
import HijabDPClient from "./HijabDPClient";

export const metadata: Metadata = {
    title: "Instagram Hijab DP 2026 – Stylish & Elegant Hijab Profile Pictures",
    description:
        "Discover the best Instagram hijab DP collection for girls — elegant hijab profile pictures, modest fashion DPs, stylish hijab portraits, and beautiful hijab avatars. Free HD downloads for Instagram & WhatsApp.",
    alternates: {
        canonical: "https://www.biosstyle.com/dp/instagram-hijab-dp",
    },
    openGraph: {
        title: "Instagram Hijab DP 2026 – Stylish & Elegant Hijab Profile Pictures",
        description:
            "Explore the best hijab DPs for Instagram. Elegant, stylish, modest, and beautiful profile pictures for girls in hijab.",
        type: "website",
        url: "https://www.biosstyle.com/dp/instagram-hijab-dp",
    },
    keywords: [
        "instagram hijab dp",
        "hijab dp",
        "hijab profile picture",
        "girls hijab dp",
        "stylish hijab dp",
        "hijab dp for instagram",
        "beautiful hijab dp",
        "hijab girl pic",
        "modest hijab avatar",
        "trendy hijab dp",
    ],
};

export default function Page() {
    return <HijabDPClient />;
}
