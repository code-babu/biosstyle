export interface TipCardProps { icon: string; title: string; desc: string }

export interface FaqItem { q: string; a: string }
export interface RelatedPageItem { href: string; title: string; emoji: string; description: string; }
export interface SeoBlockItem { h2: string; body: string | string[] }
export interface Username { username: string; meaning?: string; tags?: string[]; }
export interface UsernameCategory { id: string; label: string; emoji: string; description: string; usernames: Username[]; }

export const accent = {
    primary: "#ec4899",
    mid: "#f97316",
    end: "#8b5cf6",
};

export const ambientGlow =
    "radial-gradient(ellipse 65% 50% at 10% 8%, rgba(236,73,153,0.12) 0%, transparent 58%), radial-gradient(ellipse 55% 50% at 88% 6%, rgba(249,115,22,0.09) 0%, transparent 55%), radial-gradient(ellipse 55% 50% at 50% 94%, rgba(139,92,246,0.08) 0%, transparent 60%)";

export const categories: UsernameCategory[] = [
    {
        id: "boy-attitude",
        label: "Boy Attitude",
        emoji: "😎",
        description: "Username for Instagram for boy attitude — confident, sharp, and unmistakably bold.",
        usernames: [
            { username: "king.of.havoc", meaning: "Owns the chaos and rules it with attitude.", tags: ["king", "chaos", "bold"] },
            { username: "iron.savage", meaning: "A tough, relentless energy with a savage edge.", tags: ["tough", "savage", "relentless"] },
            { username: "no.mercy.mode", meaning: "Attitude that never softens — always on mission.", tags: ["ruthless", "mode", "focused"] },
            { username: "venom.reign", meaning: "Deadly confidence with the power of a ruler.", tags: ["deadly", "royal", "confidence"] },
            { username: "swagger.iron", meaning: "Cool style fused with hard strength.", tags: ["swagger", "strength", "cool"] },
            { username: "bulletproof.x", meaning: "Nothing gets through — attitude built to last.", tags: ["protected", "strong", "resilient"] },
            { username: "maverick.riot", meaning: "A rebel with wild energy and fearless attitude.", tags: ["rebel", "wild", "fearless"] },
            { username: "solo.throne", meaning: "Sits alone at the top — powerful independent attitude.", tags: ["independent", "royal", "alone"] },
        ],
    },
    {
        id: "girl-attitude",
        label: "Girl Attitude",
        emoji: "👑",
        description: "Username for Instagram for girl attitude — fierce, stylish, and unapologetic.",
        usernames: [
            { username: "queen.noapology", meaning: "Unapologetic energy with royal self-respect.", tags: ["royal", "bold", "unfiltered"] },
            { username: "cold.and.chic", meaning: "Reserved attitude wrapped in fashionable confidence.", tags: ["reserved", "fashionable", "cool"] },
            { username: "venomous.rose", meaning: "Dangerous beauty that still looks stunning.", tags: ["dangerous", "beautiful", "sharp"] },
            { username: "lethal.luxe", meaning: "High-end style with a dangerous edge.", tags: ["luxury", "dangerous", "attitude"] },
            { username: "blunt.queen", meaning: "Says it straight and does it with power.", tags: ["direct", "powerful", "regal"] },
            { username: "fatal.femme", meaning: "Poisonous charm with attitude to match.", tags: ["seductive", "dangerous", "bold"] },
            { username: "not.yours.tho", meaning: "Aone-line attitude statement for a strong girl handle.", tags: ["statement", "independence", "savage"] },
            { username: "frosted.thorn", meaning: "Soft beauty with a sharp boundary.", tags: ["soft", "sharp", "attitude"] },
        ],
    },
    {
        id: "indian-boy",
        label: "Indian Boy Attitude",
        emoji: "🇮🇳",
        description: "Stylish attitude usernames for Instagram for boy Indian — proud, modern, and bold.",
        usernames: [
            { username: "desi.rogue", meaning: "South Asian energy with rebellious style.", tags: ["desi", "rebel", "bold"] },
            { username: "shershah.mode", meaning: "Lion-heart attitude with warrior pride.", tags: ["punjabi", "warrior", "proud"] },
            { username: "punjab.untamed", meaning: "Cultural roots meet wild confidence.", tags: ["punjabi", "wild", "confident"] },
            { username: "mumbai.maverick", meaning: "City grit plus independent attitude.", tags: ["city", "independent", "attitude"] },
            { username: "royal.ka.bhai", meaning: "Royal or brother — attitude with cultural pride.", tags: ["royal", "cultural", "pride"] },
            { username: "badnaam.badhan", meaning: "Known for attitude, not apologies.", tags: ["famous", "attitude", "bold"] },
            { username: "kali.ka.raftaar", meaning: "Dark speed — fast, powerful, and intense.", tags: ["fast", "intense", "dark"] },
            { username: "street.sher", meaning: "Lion of the street with fearless swagger.", tags: ["street", "lion", "fearless"] },
        ],
    },
    {
        id: "cool-savage",
        label: "Cool Savage",
        emoji: "🖤",
        description: "Attitude Instagram username ideas that are savage, cold, and unforgettable.",
        usernames: [
            { username: "broken.promise", meaning: "A warning handle that sounds dangerous and unapologetic.", tags: ["dangerous", "warning", "cold"] },
            { username: "ghosted.king", meaning: "Haunting presence with royal distance.", tags: ["ghost", "royal", "distant"] },
            { username: "muted.havoc", meaning: "Quiet chaos — dangerous without shouting.", tags: ["quiet", "dangerous", "weird"] },
            { username: "vexed.victor", meaning: "A victor who is still irritated — strong and stylish.", tags: ["victorious", "irritated", "bold"] },
            { username: "toxic.glow", meaning: "Attractive danger with luminous energy.", tags: ["toxic", "attractive", "distinct"] },
            { username: "binary.rebel", meaning: "Two-state attitude with no middle ground.", tags: ["rebel", "extreme", "modern"] },
            { username: "frozen.fury", meaning: "Cold rage tempered into controlled force.", tags: ["cold", "furious", "controlled"] },
            { username: "royal.rage", meaning: "Noble anger with an unbeatable edge.", tags: ["regal", "angry", "strong"] },
        ],
    },
    {
        id: "short-punchy",
        label: "Short & Punchy",
        emoji: "⚡",
        description: "Short attitude Instagram usernames that are easy to tag and instantly memorable.",
        usernames: [
            { username: "bad.boy.x", meaning: "Compact bad boy attitude with a modern twist.", tags: ["short", "bold", "modern"] },
            { username: "fierce.q", meaning: "A one-word power statement with sharp tone.", tags: ["strong", "short", "attitude"] },
            { username: "no.hype", meaning: "Direct attitude with zero exaggeration.", tags: ["direct", "minimal", "confident"] },
            { username: "icy.gal", meaning: "Cool, distant, and absolutely stylish.", tags: ["cool", "short", "fashion"] },
            { username: "void.x", meaning: "Mysterious attitude in two characters.", tags: ["mysterious", "short", "edgy"] },
            { username: "she.burns", meaning: "Brief, fierce, and impossible to ignore.", tags: ["brief", "fierce", "bold"] },
            { username: "royal.no", meaning: "A commanding rejection that still feels luxe.", tags: ["luxury", "direct", "stylish"] },
            { username: "wild.bae", meaning: "Short, playful, and full of attitude.", tags: ["short", "playful", "wild"] },
        ],
    },
    {
        id: "dark-moody",
        label: "Dark Moody",
        emoji: "🌑",
        description: "Instagram username attitude ideas with dark, moody, and mysterious energy.",
        usernames: [
            { username: "nocturnal.saint", meaning: "A rebel who lives after dark with a twisted purity.", tags: ["dark", "mysterious", "rebel"] },
            { username: "rascal.shadow", meaning: "Playful troublemaker with a dark edge.", tags: ["playful", "dark", "edge"] },
            { username: "midnight.lash", meaning: "Sharp attitude born from late night intensity.", tags: ["night", "sharp", "intense"] },
            { username: "void.queen", meaning: "Royal mystery with infinite depth.", tags: ["royal", "mysterious", "depth"] },
            { username: "ashen.vengeance", meaning: "Cool revenge energy with a calm surface.", tags: ["vengeance", "cool", "dark"] },
            { username: "sable.fury", meaning: "Black elegance combined with burning anger.", tags: ["elegant", "angry", "dark"] },
            { username: "cryptic.luxe", meaning: "High-end mystery that feels expensive and closed-off.", tags: ["luxury", "mystery", "closed"] },
            { username: "oblivion.bite", meaning: "Dark disappearance with a sharp aftertaste.", tags: ["dark", "sharp", "moody"] },
        ],
    },
    {
        id: "stylish-attitude",
        label: "Stylish Attitude",
        emoji: "💎",
        description: "Stylish attitude Instagram usernames with premium, polished, and confident tone.",
        usernames: [
            { username: "velvet.hate", meaning: "Soft material meets hard rejection — high-fashion attitude.", tags: ["luxury", "bold", "attitude"] },
            { username: "golden.grit", meaning: "Refined edge with unmistakable strength.", tags: ["luxury", "strength", "polished"] },
            { username: "crown.savage", meaning: "Royalty that is also ruthless.", tags: ["royal", "ruthless", "stylish"] },
            { username: "graphite.ego", meaning: "Sleek metallic mood with self-assured energy.", tags: ["sleek", "ego", "modern"] },
            { username: "chrome.fury", meaning: "Shiny surface hiding intense fire.", tags: ["metallic", "intense", "cool"] },
            { username: "jet.noir", meaning: "Deep black tone with cinematic attitude.", tags: ["cinematic", "black", "moody"] },
            { username: "diamond.dread", meaning: "Expensive danger that still feels polished.", tags: ["expensive", "danger", "polished"] },
            { username: "silk.rebel", meaning: "Soft luxury with without compromise rebellion.", tags: ["soft", "rebel", "luxury"] },
        ],
    },
    {
        id: "unique-attitude",
        label: "Unique Attitude",
        emoji: "✦",
        description: "Attitude Instagram username ideas with fresh word pairings and uncommon energy.",
        usernames: [
            { username: "feral.lit", meaning: "Untamed energy with a modern spark.", tags: ["untamed", "modern", "fresh"] },
            { username: "thorned.silk", meaning: "Danger wrapped in smooth elegance.", tags: ["danger", "elegant", "unique"] },
            { username: "neon.misfit", meaning: "Bright outsider energy for bold personalities.", tags: ["bright", "outsider", "bold"] },
            { username: "glitched.god", meaning: "Digital attitude with powerful confidence.", tags: ["digital", "strong", "unique"] },
            { username: "acid.lux", meaning: "Harsh edge softened by luxury intent.", tags: ["edge", "luxury", "attitude"] },
            { username: "specter.swag", meaning: "Ghostly cool with effortless presence.", tags: ["ghostly", "cool", "swag"] },
            { username: "ruthless.fable", meaning: "A story of power told without compromise.", tags: ["story", "power", "attitude"] },
            { username: "fury.rose", meaning: "Soft image with sharp, emotional intensity.", tags: ["soft", "intense", "floral"] },
        ],
    },
];

export const tips: TipCardProps[] = [
    { icon: "🔥", title: "Make the first word punchy", desc: "Start with strong, attitude-heavy language like venom, savage, frost, or king. That first word sets the entire handle's emotional tone." },
    { icon: "🎯", title: "Use a clear second word", desc: "Pair your fierce first word with something specific — throne, petal, steel, queen, rage. It keeps the handle easy to understand and memorable." },
    { icon: "🧲", title: "Keep gender signals subtle", desc: "For username for Instagram for boy attitude or girl attitude, add a subtle gender cue only when needed. If the same handle can work across genders, it usually ranks better and avoids cannibalization." },
    { icon: "🌍", title: "Include regional style intentionally", desc: "Stylish attitude usernames for Instagram for boy Indian should use recognizable cultural words like desi, sher, or punjab. That makes them feel specific without being limiting." },
    { icon: "⚡", title: "Choose compact handles", desc: "Short attitudes are easier to type and tag. Keep most handles under 20 characters and use dots or single-letter suffixes to separate words cleanly." },
    { icon: "🔍", title: "Check availability before falling in love", desc: "The best attitude username for Instagram might already be taken. Save several strong options and test them across Instagram and other platforms." },
];

export const faqs: FaqItem[] = [
    { q: "What is the best username for Instagram for boy attitude?", a: "The best username for Instagram for boy attitude blends confidence with clear edge: examples include king.of.havoc, venom.reign, solo.throne, and desi.rogue. Keep it short, strong, and memorable." },
    { q: "How do I create an attitude username for Instagram?", a: "Start with a powerful word like savage, venom, cold, or rogue. Pair it with a second word that adds meaning (throne, queen, storm, silk) or cultural style if you want a regional feel. Avoid long filler words and keep it clean with one dot or one short suffix." },
    { q: "What is an Instagram username attitude?", a: "An Instagram username attitude is a handle that clearly communicates mood, personality, or edge. It should feel bold and direct, using words that signal confidence, danger, or no-nonsense style." },
    { q: "What is a good username for Instagram for girl attitude?", a: "Good usernames for girl attitude are fierce and stylish without being overly soft: queen.noapology, lethal.luxe, cold.and.chic, frost.ed.thorn, or she.burns. The best ones feel like a short attitude statement." },
    { q: "What are stylish attitude usernames for Instagram for boy Indian?", a: "Stylish attitude usernames for Instagram for boy Indian use cultural signals with strong mood words: desi.rogue, shershah.mode, mumbai.maverick, street.sher, and punjab.untamed. These handles blend regional pride with modern attitude." },
    { q: "Can I use the same attitude username for boys and girls?", a: "Yes — many attitude handles work for both genders when the wording is strong and gender-neutral. If you want pages to rank separately, use this attitude page for broad searches and gender-specific pages for boy and girl-focused content." },
];

export const seoBlocks: SeoBlockItem[] = [
    {
        h2: "Username for Instagram for Boy Attitude — Why Choice Matters",
        body: "When you search for username for Instagram for boy attitude, you want a handle that feels strong, sharp, and memorable. Use bold first words like venom, king, rogue, or savage, then pair them with a clear second word like throne, reign, storm, or steel. The result is an attitude handle that reads like a statement and looks easy to tag.",
    },
    {
        h2: "Attitude Username for Instagram — The Formula",
        body: [
            "The best attitude username for Instagram uses one fierce word + one vivid word, separated by a dot or short connector.",
            "Examples: venom.reign, queen.noapology, iron.savage, cold.and.chic.",
            "This page is built to satisfy searches for attitude username for Instagram, instagram username attitude, instagram attitude username, and attitude instagram username without cannibalizing gender-specific pages.",
        ],
    },
    {
        h2: "Username for Instagram for Girl Attitude — Feminine and Fearless",
        body: "For a username for Instagram for girl attitude, choose words that feel stylish and unapologetic at once. Handles like queen.noapology, lethal.luxe, and cold.and.chic work because they blend feminine polish with serious edge. Keep the handle vivid, easy to remember, and short enough to share confidently.",
    },
    {
        h2: "Stylish Attitude Usernames for Instagram for Boy Indian — Culture Meets Edge",
        body: "Stylish attitude usernames for Instagram for boy Indian use South Asian word choices like desi, sher, punjab, and mumbai alongside attitude language. Examples include desi.rogue, shershah.mode, punjab.untamed, and mumbai.maverick. Those handles feel rooted and modern rather than generic.",
    },
    {
        h2: "Instagram Username Attitude — Keep It Search Friendly",
        body: "Search engines and users both respond to clear attitude cues in a handle. Use words like savage, venom, queen, rogue, and cold, and keep the full username easy to read. Avoid overly trendy slang and make sure the handle still feels like a strong brand name.",
    },
];

export const relatedPages: RelatedPageItem[] = [
    { href: "/usernames/instagram-usernames-for-boys", title: "Instagram Usernames for Boys", emoji: "🌙", description: "More attitude, cool, and stylish boy username ideas." },
    { href: "/usernames/instagram-username-for-girls", title: "Instagram Username for Girls", emoji: "🌸", description: "Girl-focused usernames with attitude, cute, and aesthetic collections." },
    { href: "/usernames/aesthetic-instagram-usernames", title: "Aesthetic Instagram Usernames", emoji: "✨", description: "Soft, short, and mood-driven aesthetic handles." },
    { href: "/bios/instagram-stylish-bio", title: "Instagram Stylish Bio", emoji: "📝", description: "Bios to match your attitude username." },
    { href: "/bios/instagram-bio-for-boys-attitude", title: "Attitude Bio for Boys", emoji: "👊", description: "Bold bios for boys with attitude." },
];
