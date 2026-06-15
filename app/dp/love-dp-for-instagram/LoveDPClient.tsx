"use client";

import { useMemo } from "react";
import DPPageTemplate from "@/components/dp/DPPageTemplate";
import type { DPItem } from "@/data/dp-data";
import { LOVE_DP_FOR_INSTAGRAM } from "@/data/dpallery";


async function handleDownload(url: string, label: string) {
    try {
        const res = await fetch(url);
        const blob = await res.blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `biostyle-${label.toLowerCase().replace(/\s+/g, "-")}-love-dp.jpg`;
        a.click();
    } catch {
        window.open(url, "_blank");
    }
}

const LOVE_DP_FAQS = [
    {
        q: "What is a love DP for Instagram?",
        a: "A love DP for Instagram is a romantic profile picture that reflects affection, relationships, and emotional style. It often uses warm tones, soft expressions, heart motifs, or couple-inspired framing.",
    },
    {
        q: "How do I download a love DP for Instagram?",
        a: "Click the Download button under any love DP image. The high-resolution photo will save to your device, and you can upload it directly to Instagram from your profile settings.",
    },
    {
        q: "Can I use these love DPs on WhatsApp and other apps?",
        a: "Yes, all our love DPs are free to download and use on Instagram, WhatsApp, Facebook, Telegram, and other social platforms.",
    },
    {
        q: "What kind of love DPs work best on Instagram?",
        a: "The best love DPs are high quality, emotionally expressive, and visually appealing. Choose romantic portraits, soft color palettes, or heart-themed designs that match your profile mood.",
    },
    {
        q: "Are these love DPs copyright-free?",
        a: "Yes. Our love DP collection is free for personal use and contains no watermarks or usage restrictions.",
    },
    {
        q: "How often are new love DPs added?",
        a: "We add fresh love and romantic DPs regularly so the gallery stays up-to-date with trending style and seasonal moods.",
    },
];

const SEO_BLOCKS = [
    {
        title: "Best Love DP for Instagram Girls",
        content: (
            <>
                Discover the best <strong>love DP for Instagram</strong> — romantic profile pictures
                made for girls who want a warm, emotional, and eye-catching profile photo.
                These love DPs are perfect for expressing feelings, celebrating relationships, and
                creating a beautiful Instagram look.
            </>
        ),
    },
    {
        title: "Romantic & Heartfelt Profile Pictures",
        content: (
            <>
                Our collection features romantic and heartfelt <strong>love DPs</strong> with soft
                color palettes, dreamy lighting, and elegant styling. Whether you're looking for a
                cute photo or an emotional portrait, you'll find the perfect <strong>love DP</strong>
                for your Instagram profile.
            </>
        ),
    },
    {
        title: "Premium HD Love DPs — Free Download",
        content: (
            <>
                Every love DP in this gallery is available in premium HD quality and free to
                download. Use your new Instagram profile picture across social platforms, with no
                watermarks and no usage limits.
            </>
        ),
    },
    {
        title: "Popular Love DP Styles for Instagram",
        content: (
            <>
                The best <strong>love DP for Instagram</strong> blends romance, style, and personal
                expression. Explore popular designs like pastel themes, soft portraits, couple
                inspiration, and modern love aesthetics that stand out in your followers' feeds.
            </>
        ),
    },
];

const STATS = [
    { num: "50+", label: "Love DPs" },
    { num: "HD", label: "Premium Quality" },
    { num: "Free", label: "No Watermarks" },
    { num: "Fresh", label: "Regular Updates" },
];

const CHIPS = [
    "Romantic DP",
    "Heart DP",
    "Cute Love DP",
    "Love Portrait",
    "Emotional DP",
    "Instagram Romance",
];

export default function LoveDPClient() {
    const loveDPs = useMemo<DPItem[]>(
        () => LOVE_DP_FOR_INSTAGRAM.map((dp, index) => ({
            id: `love-dp-${index + 1}`,
            url: dp.url,
            label: dp.label,
            keyword: dp.keyword,
            h: dp.h,
            alt: `${dp.label} — ${dp.keyword}`,
            category: ["love"],
        })),
        []
    );

    return (
        <DPPageTemplate
            pageTitle="Love DP for Instagram"
            pageSubtitle={
                <>
                    Find the perfect <strong>love DP for Instagram</strong> — romantic, cute, and
                    expressive profile pictures. Ideal for girls who want a beautiful, emotional,
                    and stylish Instagram avatar.
                </>
            }
            pageDescription="Discover the best love DP for Instagram — romantic profile pictures, cute love portraits, heart-themed DPs, and stylish love avatar downloads."
            chips={CHIPS}
            items={loveDPs}
            countText={
                <>
                    Showing <strong>{loveDPs.length}</strong> romantic love DPs for Instagram
                </>
            }
            onDownload={handleDownload}
            seoBlocks={SEO_BLOCKS}
            stats={STATS}
            faqs={LOVE_DP_FAQS}
            ctaTitle="Match Your Love DP with the Perfect Bio"
            ctaDesc={
                <>
                    Complete your romantic Instagram look with a love-themed bio. Explore
                    captions, quotes, and bios that perfectly match your new profile picture.
                </>
            }
            ctaLink="/bios/instagram-bio-for-girls"
            ctaLinkText="Create the Perfect Love Bio →"
            jsonLdCollectionData={{
                name: "Love DP for Instagram",
                description:
                    "Best love DP for Instagram — romantic profile pictures, cute portraits, and heart-themed DPs for girls.",
                url: "https://www.biosstyle.com/dp/love-dp-for-instagram",
            }}
        />
    );
}
