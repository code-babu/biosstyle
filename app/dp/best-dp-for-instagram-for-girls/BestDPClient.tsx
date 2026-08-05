"use client";

import { useMemo } from "react";
import DPPageTemplate from "@/components/dp/DPPageTemplate";
import { INSTA_DP_FOR_GIRLS, DPItem } from "@/data/dpallery";

// ─── Download helper ──────────────────────────────────────────────────────
async function handleDownload(url: string, label: string) {
    try {
        const res = await fetch(url);
        const blob = await res.blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `biostyle-${label.toLowerCase().replace(/\s+/g, "-")}-best-dp.jpg`;
        a.click();
    } catch {
        window.open(url, "_blank");
    }
}

// ─── Best DP FAQs ────────────────────────────────────────────────
const BEST_DP_FAQS = [
    {
        q: "What makes a good DP for Instagram for girls?",
        a: "The best DP for Instagram should be high-resolution, well-lit, authentic, and represent your personality. It should have good composition, clear focus on your face, and matching your profile vibe. Studies show that great DPs increase engagement by up to 40%.",
    },
    {
        q: "How do I choose the best Instagram DP for my profile?",
        a: "Choose a DP that shows your best self — clear, well-lit, authentic, and confident. Consider your Instagram aesthetic and niche. Avoid heavily filtered images; natural lighting and genuine expressions work best. Make sure it represents you accurately.",
    },
    {
        q: "How often should I change my Instagram DP?",
        a: "Change your DP every 3-6 months to keep your profile fresh, or whenever you want a new look. Regular updates show active engagement and can attract new followers. However, keep your profile recognizable so existing followers can find you easily.",
    },
    {
        q: "Can I use these best DPs directly on Instagram?",
        a: "Absolutely! All our best DP images are free, high-resolution, and ready to use. Click Download and upload directly to Instagram by going to Settings > Edit Profile > Change Profile Picture. Works on Instagram, WhatsApp, Facebook, and all social platforms.",
    },
    {
        q: "What resolution should my Instagram DP be?",
        a: "Instagram recommends a square image (110 x 110 pixels minimum, 1080 x 1080 pixels recommended). All our best DPs are provided in HD quality suitable for Instagram and other platforms, ensuring crisp, clear display on all devices.",
    },
    {
        q: "Are these the trending DPs for girls on Instagram?",
        a: "Yes! Our best DP collection includes trending styles: natural beauty shots, aesthetic portraits, stylish girl DPs, confident expressions, and curated professional photos. We update weekly to include the latest trending DP styles for girls.",
    },
];

// ─── SEO Content Blocks ────────────────────────────────────────────────────
const SEO_BLOCKS = [
    {
        title: "Best Instagram DP for Girls – Curated Collection",
        content: (
            <>
                Finding the <strong>best DP for Instagram for girls</strong> is more than just
                picking a pretty picture — it's about selecting an image that captures your
                personality, confidence, and style. Our expertly curated collection features the
                top <strong>best girl DPs</strong> that trending on Instagram right now. From
                natural beauty shots to artistic portraits, we've selected premium images that
                help you make a powerful first impression on your followers.
            </>
        ),
    },
    {
        title: "Premium & Aesthetic Instagram Profile Pictures",
        content: (
            <>
                What makes a DP "the best" is quality, authenticity, and visual appeal. Our{" "}
                <strong>best Instagram DP for girls</strong> collection includes aesthetic profiles
                pictures with professional lighting, authentic expressions, and trending styles.
                Each <strong>best girl profile picture</strong> is carefully selected to ensure
                maximum impact on your Instagram presence and audience engagement.
            </>
        ),
    },
    {
        title: "Boost Your Instagram Presence with the Best DP",
        content: (
            <>
                Your Instagram DP is your digital first impression — make it count! The{" "}
                <strong>best DP for Instagram</strong> can increase your profile views and
                follower growth by up to 40%. Our collection of <strong>top Instagram DPs</strong>
                features professional-quality images that help you stand out in followers' feeds
                and search results. Get the <strong>best avatar for Instagram</strong> that
                represents your best self.
            </>
        ),
    },
    {
        title: "Free Premium DPs – No Watermarks, No Restrictions",
        content: (
            <>
                Our <strong>best DP collection for girls</strong> is completely free with no
                watermarks or usage restrictions. Download the premium-quality images and use them
                on Instagram, WhatsApp, Facebook, or any social platform. These are the <strong>best-rated girl DPs</strong> that thousands of users trust for their
                profile pictures.
            </>
        ),
    },
    {
        title: "Upgrade Your Instagram Profile with Better DPs",
        content: (
            <>
                A strong Instagram DP can make your profile look more polished and professional.
                This collection helps you choose profile pictures that are not only pretty but also
                expressive, shareable, and optimized for both mobile and desktop displays.
                Select a DP that fits your aesthetic, and watch your profile stand out in search
                and follower feeds.
            </>
        ),
    },
];

// ─── Stats ────────────────────────────────────────────────
const STATS = [
    { num: "50+", label: "Best Girl DPs" },
    { num: "HD", label: "Premium Quality" },
    { num: "Free", label: "No Watermarks" },
    { num: "Weekly", label: "Fresh Updates" },
];

// ─── Chips ────────────────────────────────────────────────────
const CHIPS = [
    "Aesthetic DP",
    "Premium Profile Picture",
    "Trending Girl DP",
    "Natural Beauty",
    "Stylish Avatar",
    "Best Profile Photo",
];

export default function BestDPClient() {
    const bestDPs = useMemo<DPItem[]>(
        () =>
            INSTA_DP_FOR_GIRLS.map((dp, index) => ({
                id: `best-girls-dp-${index + 1}`,
                url: dp.url,
                label: dp.label,
                keyword: dp.keyword,
                h: dp.h,
                alt: `${dp.label} — ${dp.keyword}`,
                category: ["girls"],
            })),
        []
    );

    return (
        <DPPageTemplate
            pageTitle="Best DP for Instagram for Girls"
            pageSubtitle={
                <>
                    Discover the <strong>best Instagram DP for girls</strong> — premium quality
                    profile pictures, aesthetic avatars, trending DPs, beautiful girl portraits,
                    and stylish profile photos. All <strong>best DPs are free</strong> to download
                    in HD and perfect for your Instagram &amp; WhatsApp profile.
                </>
            }
            pageDescription="Find the best DP for Instagram for girls – premium profile pictures, aesthetic DPs, beautiful avatars, and trending girl DPs. Free HD downloads."
            chips={CHIPS}
            items={bestDPs}
            countText={
                <>
                    Showing <strong>{bestDPs.length}</strong> premium best DPs for Instagram
                </>
            }
            onDownload={handleDownload}
            seoBlocks={SEO_BLOCKS}
            stats={STATS}
            faqs={BEST_DP_FAQS}
            ctaTitle="Ready to Find Your Best DP?"
            ctaDesc={
                <>
                    Pair your best DP with a perfectly crafted Instagram bio. Explore stylish
                    fonts, aesthetic quotes, attitude bios, and more to create a cohesive, stunning
                    profile that shows off your best self.
                </>
            }
            ctaLink="/bios/instagram-bio-for-girls"
            ctaLinkText="Create Your Best Bio Now →"
            jsonLdCollectionData={{
                name: "Best DP for Instagram for Girls",
                description:
                    "Best Instagram DP for girls – premium profile pictures, aesthetic DPs, trending girl avatars.",
                url: "https://www.biosstyle.com/dp/best-dp-for-instagram-for-girls",
            }}
        />
    );
}
