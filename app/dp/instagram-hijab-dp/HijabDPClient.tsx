"use client";

import { useMemo } from "react";
import DPPageTemplate from "@/components/dp/DPPageTemplate";
import type { DPItem } from "@/data/dp-data";
import { INSTA_HIJAB_DP } from "@/data/dpallery";

async function handleDownload(url: string, label: string) {
    try {
        const res = await fetch(url);
        const blob = await res.blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `biostyle-${label.toLowerCase().replace(/\s+/g, "-")}-hijab-dp.jpg`;
        a.click();
    } catch {
        window.open(url, "_blank");
    }
}

const HIJAB_DP_FAQS = [
    {
        q: "What is an Instagram hijab DP?",
        a: "An Instagram hijab DP is a profile picture featuring a girl wearing hijab, often styled with elegant, modest fashion and beautiful portrait photography. It is designed to reflect personal style while maintaining a graceful hijab look.",
    },
    {
        q: "How do I download a hijab DP for Instagram?",
        a: "Click the Download button under any hijab DP image. The high-resolution photo will save to your device, and you can upload it directly to Instagram from your profile settings.",
    },
    {
        q: "Can I use hijab DPs for WhatsApp and other social apps?",
        a: "Yes, all hijab DPs in our collection are free to download and can be used on Instagram, WhatsApp, Facebook, Telegram, and any other platform.",
    },
    {
        q: "Why choose a hijab DP for Instagram?",
        a: "Hijab DPs combine style, elegance, and cultural identity. They are perfect for showcasing modest fashion, celebrating hijab beauty, and sharing your confidence with a profile picture that feels authentic.",
    },
    {
        q: "Are these hijab DPs copyright-free?",
        a: "Yes. The hijab DPs in this collection are free for personal social media use and do not include any watermarks or usage restrictions.",
    },
    {
        q: "How often do you add new hijab DPs?",
        a: "We refresh our hijab DP gallery weekly with new stylish and modest profile pictures to keep the collection fresh and on-trend.",
    },
];

const SEO_BLOCKS = [
    {
        title: "Best Instagram Hijab DP Collection",
        content: (
            <>
                Discover the finest <strong>Instagram hijab DP</strong> collection for girls.
                Each image is carefully selected to showcase elegant hijab styles, modest fashion,
                beautiful portraits, and graceful expressions. These best hijab DPs are perfect for
                your Instagram and WhatsApp profile.
            </>
        ),
    },
    {
        title: "Stylish Hijab Portraits & Modest Fashion",
        content: (
            <>
                Our hijab DP gallery features stylish hijab portraits, modern modest looks, and
                trending hijab profile pictures. Whether you want a soft, feminine photo or a bold,
                confident pose, you'll find a <strong>hijab DP</strong> that fits your personal style.
            </>
        ),
    },
    {
        title: "Premium HD Hijab DPs for Instagram",
        content: (
            <>
                Every hijab DP in this collection is available in HD quality and free to download.
                Use them on Instagram, WhatsApp, Facebook, or any other social platform without
                watermarks or restrictions.
            </>
        ),
    },
    {
        title: "Modest, Elegant, and Trending Hijab DPs",
        content: (
            <>
                The best hijab DPs combine modest elegance with modern style. These curated
                profile pictures help you express your personality, highlight your hijab beauty,
                and share a stunning Instagram-ready image with confidence.
            </>
        ),
    },
    {
        title: "Hijab DPs Designed for Real Profiles",
        content: (
            <>
                These hijab profile pictures are crafted to look beautiful in the Instagram circle,
                on story highlights, and across your feed. Choose an image that reflects your
                cultural style, personal grace, and modern fashion sense for a striking social
                media presence.
            </>
        ),
    },
];

const STATS = [
    { num: "50+", label: "Hijab DPs" },
    { num: "HD", label: "Premium Quality" },
    { num: "Free", label: "No Watermarks" },
    { num: "Weekly", label: "New Hijab DPs" },
];

const CHIPS = [
    "Elegant Hijab DP",
    "Modest Style",
    "Hijab Portrait",
    "Beautiful Hijab",
    "Islamic Fashion",
    "Trendy Hijab DP",
];

export default function HijabDPClient() {
    const hijabDPs = useMemo<DPItem[]>(
        () =>
            INSTA_HIJAB_DP.map((dp, index) => ({
                id: `hijab-dp-${index + 1}`,
                url: dp.url,
                label: dp.label,
                keyword: dp.keyword,
                h: dp.h,
                alt: `${dp.label} — ${dp.keyword}`,
                category: ["hijab"],
            })),
        []
    );

    return (
        <DPPageTemplate
            pageTitle="Instagram Hijab DP"
            pageSubtitle={
                <>
                    Discover the best <strong>Instagram hijab DP</strong> collection — elegant
                    hijab profile pictures, modest fashion DPs, stylish portraits, and beautiful
                    girls-in-hijab avatars. All images are free to download in HD and perfect for
                    Instagram &amp; WhatsApp.
                </>
            }
            pageDescription="Explore the best Instagram hijab DP collection for girls — elegant hijab profile pictures, modest fashion DPs, stylish portraits, and beautiful hijab avatars."
            chips={CHIPS}
            items={hijabDPs}
            countText={
                <>
                    Showing <strong>{hijabDPs.length}</strong> beautiful hijab DPs for Instagram
                </>
            }
            onDownload={handleDownload}
            seoBlocks={SEO_BLOCKS}
            stats={STATS}
            faqs={HIJAB_DP_FAQS}
            ctaTitle="Complete Your Hijab Profile with the Perfect Bio"
            ctaDesc={
                <>
                    Now that you have a beautiful hijab DP, pair it with a stunning Instagram bio.
                    Explore modest, elegant, and stylish bios that match your new profile picture.
                </>
            }
            ctaLink="/bios/instagram-bio-for-girls"
            ctaLinkText="Find the Perfect Bio for Your Hijab DP →"
            jsonLdCollectionData={{
                name: "Instagram Hijab DP",
                description:
                    "Best Instagram hijab DP collection for girls — elegant hijab profile pictures and stylish modest portraits.",
                url: "https://www.biosstyle.com/dp/instagram-hijab-dp",
            }}
        />
    );
}
