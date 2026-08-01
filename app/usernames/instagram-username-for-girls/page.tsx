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



// ─── Page ─────────────────────────────────────────────────────────────────────
export default function InstagramUsernameForGirlsPage() {
    const [activeTab, setActiveTab] = useState(categories[0].id);

    const grad = makeGrad(accent.primary, accent.mid, accent.end);
    const activeCategory = categories.find((c) => c.id === activeTab) ?? categories[0];
    const totalUsernames = categories.reduce((a, c) => a + c.usernames.length, 0);

    const tabs = categories.map((c) => ({ id: c.id, label: c.label, emoji: c.emoji }));

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Instagram Username for Girls – 144+ Best Username Ideas (2026)",
        description: "Best Instagram usernames for girls — aesthetic, cute, attitude, sad, savage, unique & cultural. 144+ ideas with free AI username generator.",
        url: "https://www.biosstyle.com/usernames/instagram-username-for-girls",
        mainEntity: {
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
    };

    return (
        <>
            <Head>
                <title>Instagram Username for Girls – 144+ Best Ideas  (2026)</title>
                <meta name="description" content="Best Instagram username for girls — aesthetic, cute, attitude, sad, unique, savage & cultural. 144+ ready-to-use usernames + free AI username generator. Copy in one click." />
                <meta name="keywords" content="instagram username for girls, instagram usernames for girls, best username for instagram for girls, aesthetic usernames for instagram for girl, instagram username for girls aesthetic, sad username for instagram for girl, cute instagram usernames for girls, unique username for instagram for girl, attitude username for instagram for girl, username for instagram for girl, cool instagram usernames for girls, savage username for instagram for girl" />
                <link rel="canonical" href="https://www.biosstyle.com/usernames/instagram-username-for-girls" />
                <meta property="og:title" content="Instagram Username for Girls – 144+ Ideas   (2026)" />
                <meta property="og:description" content="Aesthetic, cute, attitude, sad, savage & unique Instagram usernames for girls. Free  creates personalized ideas in seconds." />
                <meta property="og:url" content="https://www.biosstyle.com/usernames/instagram-username-for-girls" />
                <meta property="og:type" content="website" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
            </Head>

            <PageWrapper ambientGlow={ambientGlow}>



                {/* ══ HERO ══ */}
                <section style={{ textAlign: "center", padding: "3.5rem 1.25rem 2.75rem", maxWidth: "880px", margin: "0 auto" }}>
                    <SectionBadge label="144+ Usernames ·  · Updated 2026" emoji="✨" color={accent.primary} />

                    <h1 style={{ fontFamily: tokens.displayFont, fontSize: "clamp(2rem, 5.5vw, 3.75rem)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.025em", margin: "0 0 1.05rem" }}>
                        <span style={makeGradText(grad)}>Instagram Username</span>
                        <br />
                        <span style={{ color: "#f0f0f8" }}>for Girls (2026)</span>
                    </h1>

                    <p style={{ color: "#8888a8", fontSize: "clamp(0.92rem, 2.3vw, 1.06rem)", lineHeight: 1.73, maxWidth: "620px", margin: "0 auto 2rem", fontFamily: tokens.bodyFont }}>
                        The biggest collection of <strong style={{ color: "#f9a8d4" }}>Instagram usernames for girls</strong> — aesthetic, cute, attitude, sad, savage, unique, cultural, and short. Plus a <strong style={{ color: "#f9a8d4" }}>free AI username generator</strong> that creates personalized ideas based on your personality.
                    </p>

                    <StatRow
                        stats={[{ n: `${totalUsernames}+`, l: "Usernames" }, { n: "9", l: "Categories" }]}
                        grad={grad}
                    />
                </section>

                {/* ══ INTRO ══ */}
                <section style={{ maxWidth: "820px", margin: "0 auto 3.5rem", padding: "0 1.25rem" }}>
                    <IntroBanner
                        h2="How to Choose the Perfect Instagram Username as a Girl"
                        p1={`Your <strong style='color:#f9a8d4'>Instagram username for girls</strong> is your digital identity — it appears in every comment, every tag, every bio link, and every search result. It's the one thing harder to change than your profile picture. The best <strong style='color:#f9a8d4'>Instagram usernames for girls</strong> are specific, memorable, and feel genuinely personal rather than assembled from a random generator.`}
                        p2={`This page gives you 144+ hand-crafted username ideas across 9 categories — with the meaning and reasoning behind every single one. Plus an  that creates <strong style='color:#f9a8d4'>personalized Instagram username ideas for girls</strong> based on your specific personality, interests, and style. Use the browse section to find your vibe, then use the generator to customize.`}
                        accent={accent.primary}
                    />
                </section>

                {/* ══ USERNAME LIBRARY ══ */}
                <section id="username-library" style={{ maxWidth: "980px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                    <SectionHeader
                        badge="Username Library"
                        badgeColor={accent.mid}
                        h2={`${totalUsernames}+ Instagram Username Ideas for Girls`}
                        sub="9 categories · Click any username to copy with @"
                    />

                    <CategoryTabs tabs={tabs} active={activeTab} onSelect={(id) => setActiveTab(id)} grad={grad} />

                    {/* Active panel */}
                    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "1.35rem", padding: "1.6rem" }}>
                        <div style={{ marginBottom: "1.1rem" }}>
                            <h3 style={{ fontFamily: tokens.displayFont, fontSize: "1.1rem", fontWeight: 700, margin: "0 0 0.2rem", color: tokens.headText }}>
                                {activeCategory.emoji} {activeCategory.label} Usernames for Girls
                            </h3>
                            <p style={{ color: "#505070", fontSize: "0.78rem", margin: 0, fontFamily: tokens.bodyFont }}>
                                {activeCategory.description} · {activeCategory.usernames.length} usernames
                            </p>
                        </div>

                        {/* Two-column grid on desktop */}
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "0 1rem" }}>
                            {activeCategory.usernames.map((u) => (
                                <UsernameCard key={u.username} username={u.username} meaning={u.meaning} tags={u.tags} accent={accent.primary} />
                            ))}
                        </div>
                    </div>

                    {/* Category overview grid */}
                    <div style={{ marginTop: "2.5rem" }}>
                        <h3 style={{ fontFamily: tokens.displayFont, fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem", color: tokens.softText }}>
                            Browse All Username Categories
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

                {/* ══ TIPS ══ */}
                <section style={{ maxWidth: "960px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                    <h2 style={{ fontFamily: tokens.displayFont, fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, margin: "0 0 1.5rem", textAlign: "center", letterSpacing: "-0.01em", color: "#fff" }}>
                        How to Choose the Best Username for Instagram for Girls
                    </h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(255px, 1fr))", gap: "0.85rem" }}>
                        {tips.map((tip) => <TipCard key={tip.title} {...tip} />)}
                    </div>
                </section>

                {/* ══ SEO CONTENT ══ */}
                <section style={{ maxWidth: "820px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                    <SeoBlocks blocks={seoBlocks} accent={accent.primary} />
                </section>

                {/* ══ FAQ ══ */}
                <section style={{ maxWidth: "780px", margin: "0 auto 4.5rem", padding: "0 1.25rem" }}>
                    <h2 style={{ fontFamily: tokens.displayFont, fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, margin: "0 0 1.5rem", textAlign: "center", letterSpacing: "-0.01em", color: "#fff" }}>
                        Frequently Asked Questions
                    </h2>
                    <FaqAccordion faqs={faqs} accent={accent.primary} />
                </section>

                {/* ══ RELATED ══ */}
                <section style={{ maxWidth: "820px", margin: "0 auto 5rem", padding: "0 1.25rem" }}>
                    <h2 style={{ fontFamily: tokens.displayFont, fontSize: "1.15rem", fontWeight: 800, margin: "0 0 1rem", color: tokens.softText }}>
                        More Instagram Resources for Girls
                    </h2>
                    <RelatedGrid pages={relatedPages} accent={accent.primary} />
                </section>

                {/* ══ BOTTOM CTA ══ */}
                <section style={{ textAlign: "center", padding: "2rem 1.25rem 5rem", maxWidth: "560px", margin: "0 auto" }}>
                    <div style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,79,216,0.10) 0%, transparent 70%)", borderRadius: "1.5rem", padding: "2.5rem 2rem" }}>
                        <div style={{ fontSize: "2rem", marginBottom: "0.65rem" }}>✨</div>
                        <h2 style={{ fontFamily: tokens.displayFont, fontSize: "1.5rem", fontWeight: 800, margin: "0 0 0.7rem" }}>
                            Found Your{" "}
                            <span style={makeGradText(grad)}>Perfect Username?</span>
                        </h2>
                        <p style={{ color: tokens.mutedText, fontSize: "0.88rem", lineHeight: 1.7, margin: "0 0 1.4rem", fontFamily: tokens.bodyFont }}>
                            Bookmark this page — new Instagram username ideas for girls are added every month. Don't forget to check availability on Instagram before finalizing.
                        </p>
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            style={{ background: grad, border: "none", borderRadius: "0.9rem", color: "#fff", cursor: "pointer", fontSize: "0.9rem", fontWeight: 700, padding: "0.82rem 2rem", fontFamily: tokens.bodyFont }}>
                            ↑ Back to Top & Generator
                        </button>
                    </div>
                </section>

            </PageWrapper>
        </>
    );
}