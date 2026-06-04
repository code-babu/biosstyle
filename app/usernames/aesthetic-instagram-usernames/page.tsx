"use client";

import { useState } from "react";
import Head from "next/head";
import { tokens } from "@/components/usernames/token";
import PageWrapper from "@/components/usernames/PageWrapper";
import SectionHeader from "@/components/usernames/SectionHeader";
import CategoryTabs from "@/components/usernames/CategoryTabs";
import SeoBlocks from "@/components/usernames/SeoBlocks";
import IntroBanner from "@/components/usernames/IntroBanner";
import { makeGrad, makeGradText } from "@/components/usernames/PageWrapper";
import FaqAccordion from "@/components/usernames/FaqAccordion";
import TipCard from "@/components/usernames/TipCard";
import UsernameCard from "@/components/usernames/UsernameCard";
import StatRow from "@/components/usernames/StatRow";
import RelatedGrid from "@/components/usernames/RelatedCard";
import SectionBadge from "@/components/usernames/SectionBadge";
import {
    categories, tips, faqs, seoBlocks, relatedPages,
    accent, ambientGlow,
} from "./data";

export default function AestheticInstagramUsernamesPage() {
    const [activeTab, setActiveTab] = useState(categories[0].id);

    const grad = makeGrad(accent.primary, accent.mid, accent.end);
    const activeCategory = categories.find((c) => c.id === activeTab) ?? categories[0];
    const totalUsernames = categories.reduce((sum, category) => sum + category.usernames.length, 0);
    const tabs = categories.map((c) => ({ id: c.id, label: c.label, emoji: c.emoji }));

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Aesthetic Instagram Usernames — Ideas for Girls, Boys, Short, Soft, K-Pop, Grunge",
        description: "Aesthetic Instagram usernames for girls, boys, soft style, short handles, K-pop, and grunge accounts. 72+ curated aesthetic username ideas and search-focused guidance.",
        url: "https://biosstyle.com/usernames/aesthetic-instagram-usernames",
        mainEntity: {
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
    };

    return (
        <>
            <Head>
                <title>Aesthetic Instagram Usernames — 72+ Ideas for Girls, Boys, Soft & Short</title>
                <meta name="description" content="Aesthetic Instagram usernames for girls, boys, short handles, soft aesthetic, K-pop, and grunge styles. Explore 72+ creative username ideas and avoid keyword cannibalization." />
                <meta name="keywords" content="aesthetic username for instagram, aesthetic username for instagram for boy, aesthetic usernames for instagram for girl, instagram username for girls aesthetic, username for instagram for girl aesthetic, short aesthetic usernames for instagram, aesthetic username ideas for instagram, soft aesthetic usernames for instagram, aesthetic kpop usernames for instagram, grunge aesthetic usernames for instagram, instagram aesthetic usernames for girls" />
                <link rel="canonical" href="https://biosstyle.com/usernames/aesthetic-instagram-usernames" />
                <meta property="og:title" content="Aesthetic Instagram Usernames — 72+ Ideas for Girls, Boys, Soft & Short" />
                <meta property="og:description" content="Find aesthetic username ideas for Instagram, including for girls, for boys, short handles, soft vibes, K-pop style, and grunge aesthetics." />
                <meta property="og:type" content="website" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
            </Head>

            <PageWrapper ambientGlow={ambientGlow}>
              

                <section style={{ textAlign: "center", padding: "3.5rem 1.25rem 2.75rem", maxWidth: "880px", margin: "0 auto" }}>
                    <SectionBadge label={`${totalUsernames}+ Aesthetic Usernames · Updated 2026`} emoji="✨" color={accent.primary} />
                    <h1 style={{ fontFamily: tokens.displayFont, fontSize: "clamp(2rem, 5.5vw, 3.75rem)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.025em", margin: "0 0 1.05rem" }}>
                        <span style={makeGradText(grad)}>Aesthetic Instagram</span>
                        <br />
                        <span style={{ color: "#f0f0f8" }}>Usernames for Every Style</span>
                    </h1>
                    <p style={{ color: "#8888a8", fontSize: "clamp(0.92rem, 2.3vw, 1.06rem)", lineHeight: 1.73, maxWidth: "680px", margin: "0 auto 2rem", fontFamily: tokens.bodyFont }}>
                        Explore aesthetic username ideas for Instagram with soft, short, girl, boy, K-pop, and grunge handle styles. This page is built to rank for aesthetic username searches without cannibalizing gender-specific username pages.
                    </p>
                    <StatRow
                        stats={[{ n: `${totalUsernames}+`, l: "Usernames" }, { n: "9", l: "Categories" }]}
                        grad={grad}
                    />
                </section>

                <section style={{ maxWidth: "820px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                    <IntroBanner
                        h2="Aesthetic Username for Instagram — Find the Perfect Handle"
                        p1={`Whether you need a <strong style='color:#f472b6'>aesthetic username for Instagram for boy</strong>, <strong style='color:#38bdf8'>aesthetic usernames for Instagram for girl</strong>, or a short soft handle, this page gives you search-ready ideas that feel curated and natural.`}
                        p2={`Use the categories below to discover clean, mood-driven usernames. Each set is tailored for a different aesthetic need: short aesthetic usernames, soft aesthetic names, girl-specific vibes, boy-specific style, K-pop energy, grunge edge, and unique creative combinations.`}
                        accent={accent.primary}
                    />
                </section>

                <section id="username-library" style={{ maxWidth: "980px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                    <SectionHeader
                        badge="Username Library"
                        badgeColor={accent.mid}
                        h2={`${totalUsernames}+ Aesthetic Instagram Username Ideas`}
                        sub="9 categories · Click any username to copy with @"
                    />
                    <CategoryTabs tabs={tabs} active={activeTab} onSelect={(id) => setActiveTab(id)} grad={grad} />

                    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1.35rem", padding: "1.6rem" }}>
                        <div style={{ marginBottom: "1.1rem" }}>
                            <h3 style={{ fontFamily: tokens.displayFont, fontSize: "1.1rem", fontWeight: 700, margin: "0 0 0.2rem", color: tokens.headText }}>
                                {activeCategory.emoji} {activeCategory.label} Aesthetic Usernames
                            </h3>
                            <p style={{ color: "#505070", fontSize: "0.78rem", margin: 0, fontFamily: tokens.bodyFont }}>
                                {activeCategory.description} · {activeCategory.usernames.length} usernames
                            </p>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "0 1rem" }}>
                            {activeCategory.usernames.map((u) => (
                                <UsernameCard key={u.username} username={u.username} meaning={u.meaning} tags={u.tags} accent={accent.primary} />
                            ))}
                        </div>
                    </div>

                    <div style={{ marginTop: "2.5rem" }}>
                        <h3 style={{ fontFamily: tokens.displayFont, fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem", color: tokens.softText }}>
                            Browse Every Aesthetic Category
                        </h3>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "0.65rem" }}>
                            {categories.map((cat) => (
                                <button key={cat.id}
                                    onClick={() => { setActiveTab(cat.id); document.getElementById("username-library")?.scrollIntoView({ behavior: "smooth" }); }}
                                    style={{ background: tokens.card, border: `1px solid ${tokens.cardBorder}`, borderRadius: "0.85rem", cursor: "pointer", padding: "0.9rem 1rem", textAlign: "left", transition: "border-color 0.2s, background 0.2s" }}
                                    onMouseEnter={(e) => { const el = e.currentTarget as HTMLButtonElement; el.style.borderColor = tokens.cardHoverBorder(accent.primary); el.style.background = tokens.cardHoverBg(accent.primary); }}
                                    onMouseLeave={(e) => { const el = e.currentTarget as HTMLButtonElement; el.style.borderColor = tokens.cardBorder; el.style.background = tokens.card; }}>
                                    <div style={{ fontSize: "1.25rem", marginBottom: "0.25rem" }}>{cat.emoji}</div>
                                    <div style={{ color: tokens.softText, fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.12rem", fontFamily: tokens.displayFont }}>{cat.label}</div>
                                    <div style={{ color: tokens.dimText, fontSize: "0.7rem", fontFamily: tokens.bodyFont }}>{cat.usernames.length} ideas →</div>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                <section style={{ maxWidth: "960px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                    <h2 style={{ fontFamily: tokens.displayFont, fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, margin: "0 0 1.5rem", textAlign: "center", letterSpacing: "-0.01em", color: "#fff" }}>
                        How to Choose Your Aesthetic Instagram Username
                    </h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(255px, 1fr))", gap: "0.85rem" }}>
                        {tips.map((tip) => <TipCard key={tip.title} {...tip} />)}
                    </div>
                </section>

                <section style={{ maxWidth: "820px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                    <SeoBlocks blocks={seoBlocks} accent={accent.primary} />
                </section>

                <section style={{ maxWidth: "780px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                    <h2 style={{ fontFamily: tokens.displayFont, fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, margin: "0 0 1.5rem", textAlign: "center", letterSpacing: "-0.01em", color: "#fff" }}>
                        Frequently Asked Questions
                    </h2>
                    <FaqAccordion faqs={faqs} accent={accent.primary} />
                </section>

                <section style={{ maxWidth: "820px", margin: "0 auto 5rem", padding: "0 1.25rem" }}>
                    <h2 style={{ fontFamily: tokens.displayFont, fontSize: "1.15rem", fontWeight: 800, margin: "0 0 1rem", color: tokens.softText }}>
                        More Username Inspiration
                    </h2>
                    <RelatedGrid pages={relatedPages} accent={accent.primary} />
                </section>

                <section style={{ textAlign: "center", padding: "2rem 1.25rem 5rem", maxWidth: "560px", margin: "0 auto" }}>
                    <div style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(248,113,239,0.10) 0%, transparent 70%)", borderRadius: "1.5rem", padding: "2.5rem 2rem" }}>
                        <div style={{ fontSize: "2rem", marginBottom: "0.65rem" }}>✨</div>
                        <h2 style={{ fontFamily: tokens.displayFont, fontSize: "1.5rem", fontWeight: 800, margin: "0 0 0.7rem" }}>
                            Found Your Favorite Aesthetic Username?
                        </h2>
                        <p style={{ color: tokens.mutedText, fontSize: "0.88rem", lineHeight: 1.7, margin: "0 0 1.4rem", fontFamily: tokens.bodyFont }}>
                            Save this page and check availability before you finalize the handle. A great aesthetic username can work for girls, boys, soft mood, or even a K-pop inspired profile.
                        </p>
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            style={{ background: grad, border: "none", borderRadius: "0.9rem", color: "#fff", cursor: "pointer", fontSize: "0.9rem", fontWeight: 700, padding: "0.82rem 2rem", fontFamily: tokens.bodyFont }}>
                            ↑ Back to Top
                        </button>
                    </div>
                </section>
            </PageWrapper>
        </>
    );
}
