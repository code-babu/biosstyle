"use client";

import { useMemo } from "react";
import DPPageTemplate from "@/components/dp/DPPageTemplate";
import { DP_GALLERY } from "@/data/dp-data";
import { AESTHETIC_DP_FOR_INSTAGRAM, DPItem } from "@/data/dpallery";
async function handleDownload(url: string, label: string) {
    try {
        const res = await fetch(url);
        const blob = await res.blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `biostyle-${label.toLowerCase().replace(/\s+/g, "-")}-aesthetic-dp.jpg`;
        a.click();
    } catch {
        window.open(url, "_blank");
    }
}

const AESTHETIC_DP_FAQS = [
    {
        q: "What is an aesthetic DP for Instagram?",
        a: "An aesthetic DP for Instagram is a profile picture that emphasizes style, color, composition, and mood. It often uses trendy themes, soft lighting, pastel palettes, and visually appealing portrait shots.",
    },
    {
        q: "How do I download an aesthetic DP for Instagram?",
        a: "Click the Download button under any aesthetic DP image. The HD photo will save to your device, ready for upload to Instagram, WhatsApp, or other social apps.",
    },
    {
        q: "Can I use these aesthetic DPs on other apps?",
        a: "Yes, all our aesthetic DPs are free to download and can be used on Instagram, WhatsApp, Facebook, Telegram, and any other social platform.",
    },
    {
        q: "What makes a DP look aesthetic?",
        a: "An aesthetic DP combines appealing colors, strong composition, flattering lighting, and a consistent mood. It should feel cohesive, stylish, and visually pleasing on your profile.",
    },
    {
        q: "Are these aesthetic DPs copyright-free?",
        a: "Yes. These aesthetic DPs are free for personal use without watermarks or restrictions, making them perfect for Instagram profiles.",
    },
    {
        q: "How often do you add new aesthetic DPs?",
        a: "We update our aesthetic DP gallery regularly to include fresh, trendy, and stylish profile picture options.",
    },
];

const SEO_BLOCKS = [
    {
        title: "Best Aesthetic DPs for Instagram",
        content: (
            <>
                Discover the best <strong>aesthetic DP for Instagram</strong> — trendy profile
                pictures designed to elevate your Instagram presence. These images focus on
                stylish composition, beautiful lighting, and modern visual appeal.
            </>
        ),
    },
    {
        title: "Trendy & Stylish Instagram Profile Pictures",
        content: (
            <>
                Our aesthetic DP collection features stylish portrait shots, pastel color schemes,
                and modern Instagram-ready visuals. Choose a <strong>aesthetic profile picture</strong>
                that fits your unique mood and personal brand.
            </>
        ),
    },
    {
        title: "Free HD Aesthetic DPs for Instagram",
        content: (
            <>
                Every aesthetic DP in this gallery is available in HD quality and free to
                download. Use them on Instagram, WhatsApp, or any other social platform with no
                watermarks.
            </>
        ),
    },
    {
        title: "Beautiful & Curated Aesthetic Avatars",
        content: (
            <>
                Explore curated aesthetic avatars that look great as Instagram DPs. From soft,
                dreamy portraits to bold, stylish photos—these DPs are built to stand out.
            </>
        ),
    },
];

const STATS = [
    { num: "50+", label: "Aesthetic DPs" },
    { num: "HD", label: "Premium Quality" },
    { num: "Free", label: "No Watermarks" },
    { num: "Fresh", label: "Regular Updates" },
];

const CHIPS = [
    "Aesthetic DP",
    "Pastel Profile",
    "Trendy DP",
    "Stylish Avatar",
    "Beautiful Portrait",
    "Instagram Aesthetic",
];

export default function AestheticDPClient() {
    const aestheticDPs = useMemo<DPItem[]>(
        () => AESTHETIC_DP_FOR_INSTAGRAM.map((dp, index) => ({
            id: `aesthetic-dp-${index + 1}`,
            url: dp.url,
            label: dp.label,
            keyword: dp.keyword,
            h: dp.h,
            alt: `${dp.label} — ${dp.keyword}`,
            category: ["aesthetic"],
        })),
        []
    );

    return (
        <DPPageTemplate
            pageTitle="Aesthetic DP for Instagram"
            pageSubtitle={
                <>
                    Discover the best <strong>aesthetic DP for Instagram</strong> — trendy,
                    stylish, and beautiful profile pictures designed to make your feed look more
                    polished and cohesive.
                </>
            }
            pageDescription="Explore the best aesthetic DP for Instagram — trendy profile pictures, stylish avatars, pastel portraits, and beautiful aesthetic DPs for Instagram."
            chips={CHIPS}
            items={aestheticDPs}
            countText={
                <>
                    Showing <strong>{aestheticDPs.length}</strong> stylish aesthetic DPs for Instagram
                </>
            }
            onDownload={handleDownload}
            seoBlocks={SEO_BLOCKS}
            stats={STATS}
            faqs={AESTHETIC_DP_FAQS}
            ctaTitle="Complete Your Aesthetic DP with the Perfect Bio"
            ctaDesc={
                <>
                    Pair your new aesthetic Instagram DP with a stylish bio. Explore captions,
                    quotes, and bios that match the same aesthetic vibe.
                </>
            }
            ctaLink="/bios/instagram-bio-for-girls"
            ctaLinkText="Create Your Aesthetic Bio →"
            jsonLdCollectionData={{
                name: "Aesthetic DP for Instagram",
                description:
                    "Best aesthetic DP for Instagram — trendy profile pictures, stylish avatars, and beautiful aesthetic DPs.",
                url: "https://www.biosstyle.com/dp/aesthetic-dp-for-instagram",
            }}
        />
    );
}
