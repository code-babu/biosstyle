export interface TipCardProps { icon: string; title: string; desc: string }

export interface FaqItem { q: string; a: string }
export interface RelatedPageItem { href: string; title: string; emoji: string; description: string; }
export interface SeoBlockItem { h2: string; body: string | string[] }
export interface Username { username: string; meaning?: string; tags?: string[]; }
export interface UsernameCategory { id: string; label: string; emoji: string; description: string; usernames: Username[]; }

export const accent = {
    primary: "#22c55e",
    mid: "#14b8a6",
    end: "#06b6d4",
};

export const ambientGlow =
    "radial-gradient(ellipse 65% 50% at 10% 8%, rgba(34,197,94,0.12) 0%, transparent 60%), radial-gradient(ellipse 55% 40% at 88% 6%, rgba(20,184,166,0.10) 0%, transparent 55%), radial-gradient(ellipse 55% 50% at 50% 97%, rgba(6,182,212,0.08) 0%, transparent 60%)";

export const categories: UsernameCategory[] = [
    {
        id: "girls",
        label: "Unique Girl",
        emoji: "🌸",
        description: "Unique username ideas for Instagram for girl accounts with feminine, memorable flair.",
        usernames: [
            { username: "petrichor.she", meaning: "Rain-on-dry-earth scent + feminine identity — rare and poetic.", tags: ["rare", "poetic", "girl"] },
            { username: "lune.ember", meaning: "Moonlight glow with a warm edge — unique and dreamy.", tags: ["dreamy", "warm", "unique"] },
            { username: "silk.noir", meaning: "Soft luxury meets dark mystery — elegant yet uncommon.", tags: ["luxury", "mystery", "girl"] },
            { username: "daisy.myth", meaning: "Everyday flower paired with legend — memorable and distinctive.", tags: ["floral", "mythic", "unique"] },
            { username: "meraki.rose", meaning: "Doing something with soul, creativity, and love — a unique feminine handle.", tags: ["soulful", "creative", "girl"] },
            { username: "ever.afterglow", meaning: "Fairytale finish with a luminous twist — charming and rare.", tags: ["fairytale", "glow", "unique"] },
            { username: "serene.splinter", meaning: "Calm energy with unexpected edge — soft yet strong.", tags: ["calm", "edge", "distinct"] },
            { username: "velvet.dreams", meaning: "Luxurious texture with a hazy imagination — uncommon and beautiful.", tags: ["luxury", "dreamy", "girl"] },
        ],
    },
    {
        id: "boys",
        label: "Unique Boy",
        emoji: "🌙",
        description: "Instagram unique username for boy ideas with modern, memorable energy.",
        usernames: [
            { username: "neon.warden", meaning: "Bright protector energy — strong and unusual.", tags: ["bright", "protective", "unique"] },
            { username: "echo.carve", meaning: "A lasting sound that leaves a mark — bold and distinctive.", tags: ["lasting", "bold", "boy"] },
            { username: "atlas.flicker", meaning: "World-bearing strength with a fleeting spark — memorable and layered.", tags: ["strong", "spark", "unique"] },
            { username: "rune.vault", meaning: "Hidden symbols with secure style — mysterious and uncommon.", tags: ["mysterious", "secure", "boy"] },
            { username: "cinder.sonnet", meaning: "Burned remains with poetic structure — edgy and creative.", tags: ["poetic", "edgy", "unique"] },
            { username: "tide.ledger", meaning: "Flowing motion with thoughtful notation — unusual and modern.", tags: ["flow", "thoughtful", "distinct"] },
            { username: "steel.dusk", meaning: "Hard metal paired with twilight — masculine and memorable.", tags: ["strong", "moody", "boy"] },
            { username: "observant.void", meaning: "A quiet watcher in the emptiness — unique and intriguing.", tags: ["watchful", "intriguing", "unique"] },
        ],
    },
    {
        id: "best",
        label: "Best Handles",
        emoji: "🏆",
        description: "Best Instagram username ideas that feel polished, premium, and highly memorable.",
        usernames: [
            { username: "modern.crest", meaning: "Contemporary shape with the authority of a crest.", tags: ["premium", "modern", "best"] },
            { username: "echo.affair", meaning: "A resonant, unforgettable presence with a refined edge.", tags: ["unforgettable", "refined", "best"] },
            { username: "solar.mint", meaning: "Warm bright energy with fresh style.", tags: ["fresh", "bright", "memorable"] },
            { username: "night.archive", meaning: "Dark mood with thoughtful depth — unusual and strong.", tags: ["dark", "depth", "best"] },
            { username: "golden.movement", meaning: "Warm luxury combined with active energy.", tags: ["luxury", "dynamic", "brandable"] },
            { username: "ghost.fable", meaning: "A haunting story that stays with people.", tags: ["story", "haunting", "best"] },
            { username: "radiant.code", meaning: "Bright clarity with modern intelligence.", tags: ["bright", "smart", "stylish"] },
            { username: "bronze.halo", meaning: "A grounded glow with ancient charm.", tags: ["glow", "classic", "best"] },
        ],
    },
    {
        id: "new",
        label: "New Username",
        emoji: "🆕",
        description: "New username for Instagram ideas that feel fresh, different, and ready to use.",
        usernames: [
            { username: "pulse.fable", meaning: "A fresh narrative with steady emotion.", tags: ["fresh", "story", "new"] },
            { username: "aura.fetch", meaning: "Collected energy with modern motion.", tags: ["energy", "modern", "new"] },
            { username: "horizon.luxe", meaning: "Future-facing glow with premium polish.", tags: ["future", "luxury", "distinct"] },
            { username: "glow.relic", meaning: "Old-world charm with modern shine.", tags: ["vintage", "shine", "rare"] },
            { username: "velvet.tide", meaning: "Soft texture moving with steady flow.", tags: ["soft", "flow", "new"] },
            { username: "echo.nova", meaning: "Resonance meets sudden burst — unexpected and strong.", tags: ["resonant", "explosive", "new"] },
            { username: "crisp.umber", meaning: "Clean style with warm earth tones.", tags: ["clean", "warm", "new"] },
            { username: "studio.wisp", meaning: "Creative space with light, airy identity.", tags: ["creative", "light", "new"] },
        ],
    },
    {
        id: "different",
        label: "Different",
        emoji: "✨",
        description: "Different username for Instagram ideas focused on originality and unexpected pairings.",
        usernames: [
            { username: "mirror.rune", meaning: "Reflection of hidden meaning — uniquely composed.", tags: ["original", "symbolic", "different"] },
            { username: "aurora.byte", meaning: "Northern light meets digital punch.", tags: ["digital", "bright", "different"] },
            { username: "mossy.lux", meaning: "Nature texture with sleek style.", tags: ["nature", "sleek", "unique"] },
            { username: "paper.vortex", meaning: "Fragile surface with powerful motion.", tags: ["fragile", "dynamic", "different"] },
            { username: "opal.shift", meaning: "Changeable gem energy that still feels polished.", tags: ["gemstone", "dynamic", "creative"] },
            { username: "shadow.chorus", meaning: "Layered sound in the dark — artistic and unusual.", tags: ["layered", "artistic", "different"] },
            { username: "cobalt.wink", meaning: "Cool color with playful charisma.", tags: ["cool", "playful", "unique"] },
            { username: "verve.crow", meaning: "Animated energy with clever edge.", tags: ["energetic", "clever", "different"] },
        ],
    },
    {
        id: "cool",
        label: "Cool Ideas",
        emoji: "😎",
        description: "Cool Instagram username ideas with attitude, edge, and memorable style.",
        usernames: [
            { username: "tide.jet", meaning: "Ocean movement with airborne style.", tags: ["cool", "motion", "stylish"] },
            { username: "chrome.whisper", meaning: "Metallic edge softened by quiet energy.", tags: ["metallic", "soft", "cool"] },
            { username: "storm.mint", meaning: "Fresh attitude with striking contrast.", tags: ["fresh", "bold", "cool"] },
            { username: "optic.drift", meaning: "Vision-based movement that feels high-tech.", tags: ["vision", "tech", "cool"] },
            { username: "nebula.sway", meaning: "Cosmic motion with effortless style.", tags: ["cosmic", "motion", "cool"] },
            { username: "rival.luxe", meaning: "Competitive edge with premium tone.", tags: ["competitive", "premium", "cool"] },
            { username: "shadow.tide", meaning: "Dark current with stylish flow.", tags: ["dark", "flow", "cool"] },
            { username: "drift.rift", meaning: "Subtle separation that still feels catchy.", tags: ["catchy", "modern", "cool"] },
        ],
    },
    {
        id: "creative",
        label: "Creative Names",
        emoji: "🎭",
        description: "Creative Instagram usernames with fresh language and imaginative wordplay.",
        usernames: [
            { username: "kaleido.note", meaning: "Colorful pattern meets musical tone.", tags: ["creative", "colorful", "unique"] },
            { username: "quasar.pulse", meaning: "Astronomical energy with rhythmic intensity.", tags: ["space", "energy", "creative"] },
            { username: "paper.sunset", meaning: "Delicate texture paired with dramatic sky.", tags: ["delicate", "dramatic", "creative"] },
            { username: "orbit.dream", meaning: "Circular motion through a dreamy world.", tags: ["dreamy", "motion", "creative"] },
            { username: "mossy.verse", meaning: "Earthy growth with poetic structure.", tags: ["earthy", "poetic", "creative"] },
            { username: "epic.murmur", meaning: "Large story told in a soft whisper.", tags: ["story", "soft", "creative"] },
            { username: "chrome.bloom", meaning: "Shiny edge around organic growth.", tags: ["shiny", "floral", "creative"] },
            { username: "lumen.quill", meaning: "Light and writing combined for thoughtful style.", tags: ["light", "writing", "creative"] },
        ],
    },
];

export const tips: TipCardProps[] = [
    { icon: "💡", title: "Choose a unique word first", desc: "Start with a rare or evocative word — petrichor, solstice, velvet, midnight. Then pair it with a second word that clarifies your vibe." },
    { icon: "🎯", title: "Keep it easy to read", desc: "A unique username for Instagram should still be easy to type and spot in comments. Avoid excessive punctuation or too many characters." },
    { icon: "✨", title: "Make the handle meaningful", desc: "Unique names feel stronger when they carry imagery or emotion. Use words that suggest a mood, place, or personality rather than just random letters." },
    { icon: "📱", title: "Check availability quickly", desc: "The best Instagram username may already be taken. Save a few top choices and test them on Instagram before you decide." },
    { icon: "🧠", title: "Use search-friendly language", desc: "This page covers terms like instagram username unique, unique name for instagram username, and cool instagram username ideas. Keep supporting copy optimized without sacrificing natural flow." },
    { icon: "🌍", title: "Match your content style", desc: "Whether you want cool instagram username ideas or creative instagram usernames, choose a handle that matches your content genre: fashion, travel, art, or storytelling." },
];

export const faqs: FaqItem[] = [
    { q: "What is a unique username for Instagram for girl?", a: "A unique username for Instagram for girl uses unusual vocabulary and soft imagery: examples include petrichor.she, meraki.rose, lily.noir, and velvet.dreams. The goal is to feel different while still sounding personal and polished." },
    { q: "How do I find an instagram username unique?", a: "To find an instagram username unique, combine a rare word with a simple second word. Avoid overused terms like girl, queen, or vibes alone. Use words like lumen, solstice, echo, or moss, then pair them with a complementary noun or mood word." },
    { q: "What is the best instagram username?", a: "The best instagram username is one that is memorable, easy to type, and matches your profile. It should feel branded and not too long. Examples from this page include modern.crest, ghost.fable, and velvety.tide." },
    { q: "How do I choose a different username for Instagram?", a: "Choose a different username for Instagram by avoiding basic words and using creative pairings. Think about what makes you unique: your style, your interests, or a mood. Then make a handle using one uncommon word and one clear supporting word." },
    { q: "What are cool instagram username ideas?", a: "Cool instagram username ideas often combine bold, modern words with strong imagery: chrome.whisper, shadow.tide, drift.rift, and tide.jet. Cool handles feel sleek, easy to say, and visually distinctive." },
    { q: "What makes a good username for Instagram?", a: "A good username for Instagram should be short, memorable, easy to read, and reflective of your brand or personality. It should also feel special enough that people remember it after seeing it once." },
];

export const seoBlocks: SeoBlockItem[] = [
    {
        h2: "Unique Username for Instagram — How to Stand Out",
        body: "A unique username for Instagram should use words that people don't see every day. Start with rare vocabulary, emotional imagery, or a creative pairing. Examples: petrichor.she, neon.warden, mirror.rune, and modern.crest. These names feel special, memorable, and ready to become a personal brand.",
    },
    {
        h2: "Instagram Username Unique — What Searchers Want",
        body: [
            "People searching for instagram username unique want handles that feel original and not generic.",
            "Use supporting terms like unique username for instagram for girl and instagram unique username for boy in your page content to match user intent.",
            "Keep the main focus on curated, usable handles rather than just keyword lists.",
        ],
    },
    {
        h2: "Unique Name for Instagram Username — The Best Formula",
        body: "A unique name for instagram username works best when one word is unusual and the other is clear. For example, opal.shift, tide.ledger, echo.carve, or mirror.rune. This formula creates a handle that is still easy to read while feeling distinctive.",
    },
    {
        h2: "New Username for Instagram — Fresh Ideas",
        body: "New username for Instagram should feel current and original. Choose a handle that doesn't sound like every other profile and keep it short enough to fit naturally into captions, bios, and links.",
    },
    {
        h2: "Best Instagram Username — Brandable and Memorable",
        body: "The best instagram username usually has a polished tone and a clear identity. It should look like a brand name rather than random words. Great examples include modern.crest, ghost.fable, and radiant.code.",
    },
];

export const relatedPages: RelatedPageItem[] = [
    { href: "/usernames/aesthetic-instagram-usernames", title: "Aesthetic Instagram Usernames", emoji: "✨", description: "Soft and mood-driven username ideas." },
    { href: "/usernames/attitude-instagram-usernames", title: "Attitude Instagram Usernames", emoji: "🔥", description: "Bold, attitude-driven handle ideas." },
    { href: "/usernames/stylish-instagram-usernames", title: "Stylish Instagram Usernames", emoji: "🎩", description: "Premium and polished stylish handles." },
    { href: "/usernames/instagram-username-for-girls", title: "Instagram Username for Girls", emoji: "🌸", description: "Curated girls-focused username collections." },
    { href: "/usernames/instagram-usernames-for-boys", title: "Instagram Usernames for Boys", emoji: "🌙", description: "Male-focused username ideas with edge and style." },
];
