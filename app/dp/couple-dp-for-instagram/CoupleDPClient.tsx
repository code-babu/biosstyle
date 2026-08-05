"use client";

import { useMemo } from "react";
import DPPageTemplate from "@/components/dp/DPPageTemplate";
import type { DPItem } from "@/data/dp-data";
import { COUPLE_DP } from "@/data/dpallery";

async function handleDownload(url: string, label: string) {
    try {
        const res = await fetch(url);
        const blob = await res.blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `biostyle-${label.toLowerCase().replace(/\s+/g, "-")}-couple-dp.jpg`;
        a.click();
    } catch {
        window.open(url, "_blank");
    }
}

const COUPLE_DP_FAQS = [
    {
        q: "What is a couple DP for Instagram?",
        a: "A couple DP for Instagram is a matching profile image or coordinated photo designed for partners, friends, or couples who want to display their relationship or connection through their Instagram profiles.",
    },
    {
        q: "How do I download a couple DP for Instagram?",
        a: "Click the Download button under any couple DP image. Your selected HD photo will save to your device, ready to upload to Instagram or WhatsApp.",
    },
    {
        q: "Can I use couple DPs for other social apps?",
        a: "Yes. All our couple DP images are free to download and can be used on Instagram, WhatsApp, Facebook, Telegram, and other social platforms.",
    },
    {
        q: "How do I choose the best couple DP?",
        a: "Pick a couple DP that fits your style — romantic, fun, aesthetic, or elegant. Choose images with good lighting, clear focus, and a mood that matches both profiles.",
    },
    {
        q: "Are these couple DPs copyright-free?",
        a: "Yes. Our couple DP collection is free for personal social media use and contains no watermarks or restrictions.",
    },
    {
        q: "How often are new couple DPs added?",
        a: "We refresh our gallery regularly with new couple and romantic DPs so the page stays up-to-date with trending styles.",
    },
];

const SEO_BLOCKS = [
    {
        title: "Best Couple DPs for Instagram",
        content: (
            <>
                Discover the best <strong>couple DP for Instagram</strong> — romantic matching
                profile pictures for partners, friends, and couples. These couple DPs are perfect
                for celebrating connection, love, and togetherness on your social profile.
            </>
        ),
    },
    {
        title: "Matching Partner DPs & Romantic Avatars",
        content: (
            <>
                Choose from stylish partner DPs, cute romantic portraits, and elegant matching
                avatars. Our couple DP collection includes visually coordinated images that look
                beautiful together on Instagram profiles.
            </>
        ),
    },
    {
        title: "Free HD Couple DPs for Instagram & WhatsApp",
        content: (
            <>
                All couple DPs in this gallery are available in free HD quality. Download and use
                them on Instagram, WhatsApp, or any social platform without watermarks or
                restrictions.
            </>
        ),
    },
    {
        title: "Trendy Romantic DPs for Instagram Couples",
        content: (
            <>
                Explore the latest trending <strong>couple DP</strong> styles — romantic, cute,
                aesthetic, and elegant. These images help your Instagram profile stand out with a
                stylish couple theme.
            </>
        ),
    },
    {
        title: "Perfect Match DPs for Every Couple",
        content: (
            <>
                Whether you want a cozy portrait, a glamorous duo shot, or a playful matching image,
                our couple DP collection offers options for every relationship vibe. Pick a photo
                that feels authentic, complements your partner's style, and creates a memorable
                Instagram presence for both of you.
            </>
        ),
    },
];

const STATS = [
    { num: "50+", label: "Couple DPs" },
    { num: "HD", label: "Premium Quality" },
    { num: "Free", label: "No Watermarks" },
    { num: "Regular", label: "Fresh Updates" },
];

const CHIPS = [
    "Couple DP",
    "Matching DP",
    "Romantic DP",
    "Partner Profile",
    "Love Avatar",
    "Instagram Couple",
];

export default function CoupleDPClient() {
    const coupleDPs = useMemo<DPItem[]>(
        () => COUPLE_DP.map((dp, index) => ({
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
            pageTitle="Couple DP for Instagram"
            pageSubtitle={
                <>
                    Discover romantic <strong>couple DP for Instagram</strong> — matching profile
                    pictures, love-inspired avatars, and stylish partner DPs. Perfect for sharing
                    your connection with a beautiful Instagram profile photo.
                </>
            }
            pageDescription="Explore the best couple DP for Instagram — romantic partner profile pictures, cute couple avatars, and love-themed DPs ideal for Instagram and WhatsApp."
            chips={CHIPS}
            items={coupleDPs}
            countText={
                <>
                    Showing <strong>{coupleDPs.length}</strong> romantic couple DPs for Instagram
                </>
            }
            onDownload={handleDownload}
            seoBlocks={SEO_BLOCKS}
            stats={STATS}
            faqs={COUPLE_DP_FAQS}
            ctaTitle="Complete Your Couple DP with the Perfect Bio"
            ctaDesc={
                <>
                    Pair your couple DP with a romantic Instagram bio. Explore love captions,
                    couple quotes, and matching bios to complete your joint profile style.
                </>
            }
            ctaLink="/bios/instagram-bio-for-girls"
            ctaLinkText="Create a Romantic Bio →"
            jsonLdCollectionData={{
                name: "Couple DP for Instagram",
                description:
                    "Best couple DP for Instagram — romantic matching profile pictures and love-inspired DPs for couples.",
                url: "https://www.biosstyle.com/dp/couple-dp-for-instagram",
            }}
        />
    );
}
