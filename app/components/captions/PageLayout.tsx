"use client";

import { ReactNode } from "react";
import { PageBackground } from "@/components/captions/PageBackground";
import { PageHero } from "@/components/captions/PageHero";
import { PageTabs } from "@/components/captions/PageTabs";
import { CaptionLibrary } from "@/components/captions/CaptionLibrary";
import { PageSEO } from "@/components/captions/PageSEO";
import { PageFAQ } from "@/components/captions/PageFAQ";
import { RelatedLinks } from "@/components/captions/RelatedLinks";

interface Category {
    id: string;
    emoji: string;
    title: string;
    captions: string[];
}

interface RelatedLink {
    href: string;
    label: string;
    emoji: string;
}

interface SEOSection {
    title: string;
    content: string;
}

interface PageLayoutProps {
    // Hero section
    heroTitle: string;
    heroSubtitle?: string;
    heroDescription: string;
    heroBadge?: {
        emoji: string;
        text: string;
    };
    backgroundExtras?: ReactNode;
    heroStats: Array<{ number: string; label: string }>;

    // Categories & content
    categories: Category[];
    activeCategory: string | "all" | null;
    onCategoryChange: (id: string | "all" | null) => void;

    // Caption library
    captionLibraryTitle: string;
    captionLibrarySubtitle?: string;
    libraryBadgeText?: string;

    // SEO content
    seoSections?: SEOSection[];

    // FAQ
    faqs?: Array<{ q: string; a: string }>;
    faqTitle?: string;
    faqSubtitle?: string;

    // Related links
    relatedCaptions?: RelatedLink[];
    relatedBios?: RelatedLink[];

    // Colors
    accentColor?: string;
    gradientStart?: string;
    gradientEnd?: string;

    // Layout options
    showTabs?: boolean;
    showAllButton?: boolean;
    showSEO?: boolean;
    showFAQ?: boolean;
    showRelated?: boolean;
    showDefaultLibrary?: boolean;

    // Extra content shown between tabs and the library
    topContent?: ReactNode;

    // Custom content shown after the library
    children?: ReactNode;

    // Custom CTA
    ctaContent?: ReactNode;

    // Background colors
    bgAccent1?: string;
    bgAccent2?: string;
    bgAccent3?: string;
}

export function PageLayout({
    heroTitle,
    heroSubtitle,
    heroDescription,
    heroBadge,
    heroStats,
    categories,
    activeCategory,
    onCategoryChange,
    captionLibraryTitle,
    captionLibrarySubtitle,
    libraryBadgeText = "Caption Library",
    seoSections = [],
    faqs = [],
    faqTitle,
    faqSubtitle,
    relatedCaptions = [],
    relatedBios = [],
    accentColor = "#ff4fd8",
    gradientStart = "#ff4fd8",
    gradientEnd = "#06b6d4",
    showTabs = true,
    showAllButton = false,
    showSEO = true,
    showFAQ = true,
    showRelated = true,
    showDefaultLibrary = true,
    topContent,
    children,
    ctaContent,
    bgAccent1 = "rgba(255,79,216,0.11)",
    bgAccent2 = "rgba(6,182,212,0.09)",
    bgAccent3 = "rgba(139,92,246,0.10)",
    backgroundExtras,
}: PageLayoutProps) {
    const normalizedActiveCategory = activeCategory === "all" || activeCategory === "All" ? "all" : activeCategory;
    const activeCaptions = normalizedActiveCategory === "all"
        ? categories.flatMap((c) => c.captions)
        : normalizedActiveCategory
            ? categories.find((c) => c.id === normalizedActiveCategory)?.captions || []
            : categories.length > 0
                ? categories[0].captions
                : [];

    return (
        <PageBackground
            accentColor1={bgAccent1}
            accentColor2={bgAccent2}
            accentColor3={bgAccent3}
            backgroundExtras={backgroundExtras}
        >
            <PageHero
                title={heroTitle}
                subtitle={heroSubtitle}
                description={heroDescription}
                badge={heroBadge}
                stats={heroStats}
                accentColor={accentColor}
                gradientStart={gradientStart}
                gradientEnd={gradientEnd}
            />

            {showTabs && (
                <div style={{ maxWidth: "980px", margin: "0 auto 2rem", padding: "0 1.25rem" }}>
                    <PageTabs
                        categories={categories}
                        activeTab={activeCategory}
                        onTabChange={onCategoryChange}
                        accentColor={accentColor}
                        showAllButton={showAllButton}
                    />
                </div>
            )}

            {topContent && (
                <div style={{ maxWidth: "980px", margin: "0 auto 2rem", padding: "0 1.25rem" }}>
                    {topContent}
                </div>
            )}

            {showDefaultLibrary && (
                <CaptionLibrary
                    title={captionLibraryTitle}
                    subtitle={captionLibrarySubtitle}
                    captions={activeCaptions}
                    accentColor={accentColor}
                    badgeText={libraryBadgeText}
                />
            )}

            {children}

            {showSEO && seoSections.length > 0 && (
                <PageSEO sections={seoSections} />
            )}

            {showFAQ && faqs.length > 0 && (
                <PageFAQ faqs={faqs} title={faqTitle} subtitle={faqSubtitle} />
            )}

            {showRelated && (
                <>
                    {relatedCaptions.length > 0 && (
                        <RelatedLinks
                            title="More Caption Collections"
                            links={relatedCaptions}
                            accentColor={accentColor}
                        />
                    )}

                    {relatedBios.length > 0 && (
                        <RelatedLinks
                            title="Instagram Bio Collections"
                            links={relatedBios}
                            accentColor={accentColor}
                        />
                    )}
                </>
            )}

            {ctaContent && (
                <div style={{ maxWidth: "820px", margin: "0 auto 3rem", padding: "0 1.25rem" }}>
                    {ctaContent}
                </div>
            )}
        </PageBackground>
    );
}
