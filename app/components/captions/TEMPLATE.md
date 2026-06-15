/* 
 * TEMPLATE: How to use the standardized page layout components
 * 
 * All caption pages should follow this structure:
 * 1. Import the PageLayout component
 * 2. Prepare data (categories, SEO, FAQ, related links)
 * 3. Render PageLayout with props
 * 4. Done! No custom layout needed
 * 
 * Example: Instagram Captions for Girls
 */

"use client";

import Head from "next/head";
import { useState } from "react";
import { PageLayout } from "@/components/captions/PageLayout";
import {
  generalCaptionCategories,
  captionTips,
  mainFaqs,
  subPages,
  RELATED_CATEGORIES,
  RELATED_BIOS,
} from "@/data/instagram-captions-for-girls";

export default function InstagramCaptionsForGirlsPage() {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const totalCaptions = generalCaptionCategories.reduce((a, c) => a + c.captions.length, 0);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Instagram Captions for Girls – 500+ Best Captions (2026)",
    description: "Best Instagram captions for girls — attitude, self love, selfie, smile, cute, aesthetic, sassy & more. 500+ captions ready to copy.",
    url: "https://www.biosstyle.com/captions/instagram-captions-for-girls",
    mainEntity: {
      "@type": "FAQPage",
      mainEntity: mainFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  };

  return (
    <>
      <Head>
        <title>Instagram Captions for Girls – 500+ Best Captions for 2026 | Copy Free</title>
        <meta name="description" content="500+ best Instagram captions for girls — attitude, self love, cute, smile, selfie, sassy, classy & more. Ready to copy in one click." />
        <meta name="keywords" content="instagram captions for girls, caption for instagram for girls, caption for instagram girls, short captions for instagram for girl, caption for girls instagram, caption for instagram post for girls, self captions for instagram for girl, captions for girls on instagram" />
        <link rel="canonical" href="https://www.biosstyle.com/captions/instagram-captions-for-girls" />
        <meta property="og:title" content="Instagram Captions for Girls – 500+ Best Captions (2026)" />
        <meta property="og:description" content="500+ caption for Instagram for girls — attitude, self love, cute, aesthetic, classy, sassy & more. Copy in one click, no login." />
        <meta property="og:type" content="website" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </Head>

      <PageLayout
        // Hero section
        heroTitle="Instagram Captions for Girls"
        heroSubtitle="(2026)"
        heroDescription="The biggest collection of Instagram captions for girls — attitude, self-love, selfie, smile, cute, aesthetic, classy, sassy, and more. Every caption is ready to copy. No ads, no login, no fluff."
        heroBadge={{ emoji: "✨", text: `${totalCaptions}+ Captions · Updated 2026 · One-Click Copy` }}
        heroStats={[
          { number: `${totalCaptions}+`, label: "Captions" },
          { number: "13", label: "Categories" },
          { number: "1-Click", label: "Copy" },
        ]}
        
        // Categories
        categories={generalCaptionCategories}
        activeCategory={activeTab}
        onCategoryChange={setActiveTab}
        
        // Content
        captionLibraryTitle="Best Captions for Instagram for Girls — All Moods"
        captionLibrarySubtitle="13 categories · Click any caption to copy instantly"
        
        // SEO
        seoSections={[
          {
            title: "Why Your Instagram Caption Matters as Much as Your Photo",
            content: "A stunning photo gets the first glance. A great Instagram caption for girls earns the follow. The caption is where your personality lives — it's the voice behind the image.",
          },
          {
            title: "Caption for Girls Instagram — Why One Size Doesn't Fit All",
            content: "A caption for girls on Instagram works best when it's matched to the specific photo mood. A selfie caption hits differently than a travel caption.",
          },
        ]}
        
        // FAQ
        faqs={mainFaqs}
        faqTitle="Frequently Asked Questions"
        faqSubtitle="Everything about captions for girls on Instagram — answered."
        
        // Related
        relatedCaptions={RELATED_CATEGORIES}
        relatedBios={RELATED_BIOS}
        
        // Colors
        accentColor="#f9a8d4"
        gradientStart="#ff4fd8"
        gradientEnd="#06b6d4"
        
        // Customization
        showTabs={true}
        showSEO={true}
        showFAQ={true}
        showRelated={true}
        bgAccent1="rgba(255,79,216,0.11)"
        bgAccent2="rgba(6,182,212,0.09)"
        bgAccent3="rgba(139,92,246,0.10)"
      />
    </>
  );
}

/*
 * BENEFITS OF THIS APPROACH:
 * ✅ Single source of truth for layout - all pages look consistent
 * ✅ No custom HTML/CSS per page - just data + colors
 * ✅ Easy to maintain - update components once, all pages improve
 * ✅ Faster to build new pages - just prepare data
 * ✅ Better SEO - consistent structure, proper schema markup
 * ✅ Better performance - reusable components, optimized rendering
 * ✅ Mobile-responsive by default
 * 
 * CUSTOMIZATION:
 * Each page only needs to provide:
 * 1. Content data (categories, FAQs, related links)
 * 2. Color theme (accent colors)
 * 3. Optional SEO sections
 * Everything else is handled by PageLayout!
 */
