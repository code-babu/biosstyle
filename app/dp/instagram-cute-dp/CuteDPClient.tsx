"use client";

import { useMemo } from "react";
import DPPageTemplate from "@/components/dp/DPPageTemplate";
import type { DPItem } from "@/data/dp-data";
import { INSTAGRAM_CUTE_DP } from "@/data/dpallery";;



// ─── Download helper ──────────────────────────────────────────────────────
async function handleDownload(url: string, label: string) {
    try {
        const res = await fetch(url);
        const blob = await res.blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `biostyle-${label.toLowerCase().replace(/\s+/g, "-")}-cute-dp.jpg`;
        a.click();
    } catch {
        window.open(url, "_blank");
    }
}

// ─── Cute DP specific FAQs ────────────────────────────────────────────────
const CUTE_DP_FAQS = [
    {
        q: "What is the best cute Instagram DP for girls?",
        a: "The best cute Instagram DP depends on your personal style, but our collection includes smiling portraits, pastel-toned close-ups, soft bokeh shots, and adorable candid moments. Choose one that makes you feel confident and happy!",
    },
    {
        q: "How do I download a cute DP for my Instagram profile?",
        a: "Simply click the 'Download' button under any cute girl DP image. The high-resolution image will save to your device. You can then upload it directly to your Instagram profile by going to Settings > Edit Profile > Profile Picture.",
    },
    {
        q: "Can I use these cute DPs for WhatsApp and other apps?",
        a: "Absolutely! All our cute DP images are free and can be used on Instagram, WhatsApp, Facebook, Telegram, or any other social media platform. The HD quality works perfectly as a profile picture on any app.",
    },
    {
        q: "Why choose cute DPs over other styles?",
        a: "Cute DPs showcase your playful, friendly, and approachable side. They're perfect if you want your profile to feel warm and welcoming. Cute girl DPs with genuine smiles and soft lighting are proven to get more engagement and positive responses.",
    },
    {
        q: "Are these cute girl DPs copyright-free?",
        a: "Yes! All images in our cute DP collection are royalty-free and can be downloaded and used without any restrictions. They're perfect for personal use on your Instagram, WhatsApp, and other social profiles.",
    },
    {
        q: "How often are new cute DPs added?",
        a: "We update our collection with new cute Instagram DPs for girls every week. Follow BioStyle to never miss fresh, adorable DP options that match current trends.",
    },
];

// ─── SEO Content Blocks ────────────────────────────────────────────────────
const SEO_BLOCKS = [
    {
        title: "Best Cute DP for Instagram",
        content: (
            <>
                A perfect <strong>cute Instagram DP for girls</strong> captures your playful,
                friendly, and approachable personality. Our curated collection features adorable
                portraits with genuine smiles, warm lighting, and charming expressions. Whether
                you want a close-up headshot, a soft bokeh background, or a golden-hour smile,
                BioStyle has the perfect <strong>cute girl dp</strong> to match your vibe.
            </>
        ),
    },
    {
        title: "Adorable Girl DP with Genuine Emotions",
        content: (
            <>
                What makes a <strong>cute DP for instagram</strong> truly special is the emotion
                behind it. Our collection showcases candid moments, natural smiles, and authentic
                expressions that feel warm and inviting. Each <strong>adorable girl dp</strong> is
                carefully selected to help you present the best, most charming version of yourself
                to your Instagram followers.
            </>
        ),
    },
    {
        title: "Playful & Charming Cute Girl DP Styles",
        content: (
            <>
                From pastel-toned close-ups to playful candid shots, our{" "}
                <strong>cute girl pic for dp</strong> selection offers variety for every mood.
                Whether you prefer soft, dreamy aesthetics or bright, cheerful portraits, you'll
                find the perfect <strong>playful girl dp</strong> that showcases your personality
                and makes your profile stand out.
            </>
        ),
    },
    {
        title: "Free HD Cute DPs for Instagram & WhatsApp",
        content: (
            <>
                All our <strong>cute Instagram DP images for girls</strong> are completely free to
                download in HD quality. Use them on Instagram, WhatsApp, Facebook, or any other
                social platform. No watermarks, no restrictions — just beautiful, cute girl DPs
                ready to elevate your profile picture.
            </>
        ),
    },
    {
        title: "Cute DPs That Match Your Social Style",
        content: (
            <>
                Our cute girl DP gallery includes soft pastel portraits, joyful expressions, and
                charming aesthetics to match your Instagram personality. These profile pictures are
                designed to look great in the circle icon, on stories, and across your entire social
                media profile.
            </>
        ),
    },
];

// ─── Stats ────────────────────────────────────────────────
const STATS = [
    { num: "50+", label: "Cute Girl DPs" },
    { num: "HD", label: "Quality Downloads" },
    { num: "Free", label: "No Watermarks" },
    { num: "Weekly", label: "New Cute DPs" },
];

// ─── Chips ────────────────────────────────────────────────────
const CHIPS = [
    "Adorable Girl DP",
    "Playful DP",
    "Smiling Portrait",
    "Pastel Cute DP",
    "Charming DP",
    "Soft Bokeh DP",
];

export default function CuteDPClient() {
    const cuteDPs = useMemo<DPItem[]>(
        () => INSTAGRAM_CUTE_DP.map((dp, index) => ({
            id: `cute-dp-${index + 1}`,
            url: dp.url,
            label: dp.label,
            keyword: dp.keyword,
            h: dp.h,
            alt: `${dp.label} — ${dp.keyword}`,
            category: ["cute"],
        })),
        []
    );
    return (
        <DPPageTemplate
            pageTitle="Instagram Cute DP for Girls"
            pageSubtitle={
                <>
                    Discover the best <strong>cute Instagram DP for girls</strong> — adorable girl
                    DPs, <strong>playful close-ups</strong>, charming portraits, beautiful smiling
                    shots, and soft pastel-toned images. All images are free to download in HD and
                    perfect for your Instagram &amp; WhatsApp profile picture.
                </>
            }
            pageDescription="Explore 50+ best cute Instagram DP for girls – adorable girl dp, charming portraits, playful close-ups, and beautiful smiling DPs."
            chips={CHIPS}
            items={cuteDPs}
            countText={
                <>
                    Showing <strong>{cuteDPs.length}</strong> adorable cute girl DPs
                </>
            }
            onDownload={handleDownload}
            seoBlocks={SEO_BLOCKS}
            stats={STATS}
            faqs={CUTE_DP_FAQS}
            ctaTitle="Pair Your Cute DP with the Perfect Bio"
            ctaDesc={
                <>
                    Now that you have an adorable cute DP, create an equally charming and cute
                    Instagram bio to match. Explore stylish fonts, playful bios, and aesthetic
                    quotes that complement your new profile picture.
                </>
            }
            ctaLink="/bios/instagram-bio-for-girls"
            ctaLinkText="Find the Perfect Bio for Your Cute DP →"
            jsonLdCollectionData={{
                name: "Instagram Cute DP for Girls",
                description:
                    "Best cute Instagram DP for girls – adorable, playful, charming and beautiful cute DPs.",
                url: "https://www.biosstyle.com/dp/instagram-cute-dp",
            }}
        />
    );
}

