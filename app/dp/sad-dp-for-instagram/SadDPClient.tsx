"use client";

import { useMemo } from "react";
import DPPageTemplate from "@/components/dp/DPPageTemplate";
import { SAD_DP_FOR_INSTAGRAM, DPItem } from "@/data/dpallery";

async function handleDownload(url: string, label: string) {
    try {
        const res = await fetch(url);
        const blob = await res.blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `biostyle-${label.toLowerCase().replace(/\s+/g, "-")}-sad-dp.jpg`;
        a.click();
    } catch {
        window.open(url, "_blank");
    }
}

const SAD_DP_FAQS = [
    {
        q: "What makes a sad DP for Instagram different?",
        a: "A sad DP for Instagram captures emotional, moody, or introspective expressions. It is designed to convey feelings of longing, heartbreak, or quiet reflection while still looking polished as a profile picture.",
    },
    {
        q: "Can I use these sad DPs on other social apps?",
        a: "Yes, all sad DPs are free to download and can be used on Instagram, WhatsApp, Facebook, Telegram, and any other social profile. They work great as profile pictures across platforms.",
    },
    {
        q: "How do I download a sad Instagram DP?",
        a: "Click the download button under any sad DP image to save it in HD. After downloading, upload it to Instagram by editing your profile picture in the Instagram app.",
    },
    {
        q: "Are these sad DPs copyright-free?",
        a: "Yes. These sad DPs are free for personal use and do not include watermarks, making them ideal for Instagram profile pictures.",
    },
    {
        q: "How do I choose the best sad DP for my profile?",
        a: "Choose a sad DP that matches your mood, color palette, and personal style. Soft lighting, muted tones, and understated emotions make the most compelling sad Instagram profile pictures.",
    },
    {
        q: "Can I pair a sad DP with a sad bio?",
        a: "Absolutely. A sad DP works well with a matching sad or emotional bio to complete the look and express your feelings in a cohesive way.",
    },
];

const SEO_BLOCKS = [
    {
        title: "Sad DP for Instagram with Emotional Style",
        content: (
            <>
                Discover a premium selection of <strong>sad DP for Instagram</strong> with moody
                portraits, muted colors, and emotional expressions. These sad profile pictures are
                perfect for Instagram users who want a thoughtful, expressive avatar.
            </>
        ),
    },
    {
        title: "Moody and Expressive Instagram Profile Pictures",
        content: (
            <>
                Our sad Instagram DP collection features portraits that feel deep, honest, and
                stylish. Whether you prefer a quiet glance, a soft shadow, or a rainy-window mood,
                these images make your profile stand out in an emotional way.
            </>
        ),
    },
    {
        title: "Free HD Sad Instagram DPs",
        content: (
            <>
                All sad DPs are free to download in HD quality. Use them as your Instagram display
                picture or WhatsApp avatar without watermarks. These sad profile pictures are ready
                to upload instantly.
            </>
        ),
    },
    {
        title: "Perfect for Sad Instagram Aesthetic Profiles",
        content: (
            <>
                Choose the best sad DP for your Instagram aesthetic. Our curated sad DP
                collection blends emotional visuals, muted palettes, and profile-ready composition
                for the ultimate Instagram moody look.
            </>
        ),
    },
    {
        title: "Sad DPs That Feel Real and Authentic",
        content: (
            <>
                These sad Instagram DPs are chosen for their emotional honesty and expressive
                storytelling. Each portrait is designed to connect with viewers and make your
                profile feel more memorable, moody, and beautifully authentic.
            </>
        ),
    },
];

const STATS = [
    { num: "30+", label: "Sad DPs" },
    { num: "HD", label: "Quality Images" },
    { num: "Free", label: "No Watermarks" },
    { num: "Weekly", label: "New Sad DPs" },
];

const CHIPS = [
    "Sad DP for Instagram",
    "Sad Instagram DP",
    "Moody Profile Picture",
    "Emotional DP",
    "Muted Aesthetic",
    "Instagram Sad Avatar",
];

export default function SadDPClient() {
    const sadDPs = useMemo<DPItem[]>(
        () => SAD_DP_FOR_INSTAGRAM.map((dp, index) => ({
            id: `sad-dp-${index + 1}`,
            url: dp.url,
            label: dp.label,
            keyword: dp.keyword,
            h: dp.h,
            alt: `${dp.label} — ${dp.keyword}`,
            category: ["sad"],
        })),
        []
    );

    return (
        <DPPageTemplate
            pageTitle="Sad DP for Instagram"
            pageSubtitle={
                <>
                    Browse the best <strong>sad DP for Instagram</strong> — emotional, moody,
                    and expressive profile pictures that help your feed show a reflective,
                    thoughtful vibe.
                </>
            }
            pageDescription="Explore sad DP for Instagram — emotional profile pictures, moody girls DPs, and expressive sad Instagram avatars in HD. Free downloads for Instagram and WhatsApp."
            chips={CHIPS}
            items={sadDPs}
            countText={
                <>
                    Showing <strong>{sadDPs.length}</strong> sad DPs for Instagram
                </>
            }
            onDownload={handleDownload}
            seoBlocks={SEO_BLOCKS}
            stats={STATS}
            faqs={SAD_DP_FAQS}
            ctaTitle="Pair Your Sad DP with a Matching Instagram Bio"
            ctaDesc={
                <>
                    Complete your sad Instagram profile with a matching bio. Find emotional,
                    moody captions and sad bio ideas to pair with your new profile picture.
                </>
            }
            ctaLink="/bios"
            ctaLinkText="Browse Sad Instagram Bios →"
            jsonLdCollectionData={{
                name: "Sad DP for Instagram",
                description:
                    "Sad DP for Instagram — emotional, moody profile pictures and sad avatars for Instagram.",
                url: "https://www.biosstyle.com/dp/sad-dp-for-instagram",
            }}
        />
    );
}
