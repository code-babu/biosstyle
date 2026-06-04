export interface TipCardProps { icon: string; title: string; desc: string }

export interface FaqItem { q: string; a: string }
export interface RelatedPageItem { href: string; title: string; emoji: string; description: string; }
export interface SeoBlockItem { h2: string; body: string | string[] }
export interface Username { username: string; meaning?: string; tags?: string[]; }
export interface UsernameCategory { id: string; label: string; emoji: string; description: string; usernames: Username[]; }

export const accent = {
    primary: "#8b5cf6",
    mid: "#ec4899",
    end: "#f97316",
};

export const ambientGlow =
    "radial-gradient(ellipse 65% 50% at 10% 8%, rgba(139,92,246,0.12) 0%, transparent 60%), radial-gradient(ellipse 55% 40% at 88% 6%, rgba(236,72,153,0.10) 0%, transparent 55%), radial-gradient(ellipse 55% 50% at 50% 97%, rgba(249,115,22,0.08) 0%, transparent 60%)";

export const categories: UsernameCategory[] = [
    {
        id: "girls",
        label: "Sad Girl",
        emoji: "🌧️",
        description: "Sad username for Instagram for girl ideas with soft, poetic flair.",
        usernames: [
            { username: "teardrop.bloom", meaning: "A fragile flower made from gentle sorrow.", tags: ["girl", "soft", "sad"] },
            { username: "midnight.sigh", meaning: "Quiet late-night emotion with a wistful tone.", tags: ["midnight", "wistful", "girl"] },
            { username: "velvet.rain", meaning: "Soft mood washed in rainy nostalgia.", tags: ["rain", "nostalgic", "girl"] },
            { username: "lily.ache", meaning: "Delicate floral pain with poetic meaning.", tags: ["floral", "poetic", "sad"] },
            { username: "solace.shade", meaning: "A calm place inside the shadows.", tags: ["calm", "shadow", "girl"] },
            { username: "fading.note", meaning: "A quiet memory that slowly disappears.", tags: ["memory", "quiet", "sad"] },
            { username: "soft.echoes", meaning: "Gentle echoes of a feeling that lingers.", tags: ["gentle", "echo", "girl"] },
            { username: "whispered.hope", meaning: "A tiny hope carried in a hush.", tags: ["hope", "whisper", "sad"] },
        ],
    },
    {
        id: "boys",
        label: "Sad Boy",
        emoji: "🌙",
        description: "Sad usernames for Instagram for boys with moody, introspective energy.",
        usernames: [
            { username: "broken.sky", meaning: "A vast mood fractured by quiet sadness.", tags: ["sky", "moody", "boy"] },
            { username: "hollow.echo", meaning: "An empty sound with a lingering edge.", tags: ["echo", "empty", "sad"] },
            { username: "distant.fault", meaning: "A remote regret that still feels near.", tags: ["regret", "moody", "boy"] },
            { username: "frosted.vein", meaning: "Cold emotion moving through quiet intensity.", tags: ["cold", "intense", "sad"] },
            { username: "embers.void", meaning: "Fading warmth in a hollow space.", tags: ["void", "fading", "boy"] },
            { username: "shadowed.chord", meaning: "A dark melody that keeps playing.", tags: ["music", "dark", "sad"] },
            { username: "lonely.compass", meaning: "Direction felt alone beneath the stars.", tags: ["lonely", "navigation", "boy"] },
            { username: "rusted.heart", meaning: "A heart worn quietly by time.", tags: ["rust", "time", "sad"] },
        ],
    },
    {
        id: "poetic",
        label: "Poetic Sad",
        emoji: "🖋️",
        description: "Sad username for Instagram names that feel poetic, literary, and emotional.",
        usernames: [
            { username: "sapphire.adieu", meaning: "A blue farewell with graceful sadness.", tags: ["blue", "farewell", "poetic"] },
            { username: "quiver.lullaby", meaning: "A trembling song meant for quiet nights.", tags: ["song", "quiet", "sad"] },
            { username: "paper.tide", meaning: "Fading words carried by an incoming wave.", tags: ["paper", "wave", "poetic"] },
            { username: "last.december", meaning: "A memory wrapped in winter stillness.", tags: ["winter", "memory", "sad"] },
            { username: "moonlit.letter", meaning: "A secret note written under the moon.", tags: ["moonlit", "secret", "poetic"] },
            { username: "withered.page", meaning: "A story that slowly falls apart.", tags: ["story", "broken", "sad"] },
            { username: "twilight.sentence", meaning: "A half-written thought at dusk.", tags: ["dusk", "thought", "poetic"] },
            { username: "paper.cries", meaning: "Tears folded into quiet pages.", tags: ["tears", "quiet", "sad"] },
        ],
    },
    {
        id: "aesthetic",
        label: "Aesthetic Sad",
        emoji: "🎨",
        description: "Sad Instagram usernames with soft aesthetic, pastel melancholy, and visual style.",
        usernames: [
            { username: "cloudy.petal", meaning: "Soft, light sadness with floral calm.", tags: ["soft", "floral", "aesthetic"] },
            { username: "frosted.dream", meaning: "A cool daydream touched by melancholy.", tags: ["dreamy", "cool", "sad"] },
            { username: "dusk.velvet", meaning: "A plush twilight mood with subtle sadness.", tags: ["twilight", "velvet", "aesthetic"] },
            { username: "misty.still", meaning: "Quiet motion in a gentle mist.", tags: ["misty", "still", "sad"] },
            { username: "hazy.rose", meaning: "Soft bloom through softened light.", tags: ["rose", "soft", "aesthetic"] },
            { username: "pale.noon", meaning: "A washed-out midday feeling filled with longing.", tags: ["pale", "longing", "sad"] },
            { username: "paper.lace", meaning: "Delicate edges that hide fragile emotion.", tags: ["delicate", "fragile", "aesthetic"] },
            { username: "quiet.snow", meaning: "A white calm that carries a hush.", tags: ["snow", "quiet", "sad"] },
        ],
    },
    {
        id: "short",
        label: "Short Sad",
        emoji: "⚡",
        description: "Short sad usernames for Instagram that are compact, moody, and easy to remember.",
        usernames: [
            { username: "sadie.m", meaning: "A compact handle with soft sadness.", tags: ["short", "soft", "sad"] },
            { username: "grey.gaze", meaning: "A simple, moody name with style.", tags: ["grey", "gaze", "short"] },
            { username: "blue.fall", meaning: "A short phrase with a moody edge.", tags: ["blue", "fall", "sad"] },
            { username: "lost.nine", meaning: "A brief feeling of being misplaced.", tags: ["lost", "compact", "sad"] },
            { username: "rain.rue", meaning: "A tiny regret in rainy form.", tags: ["rain", "regret", "short"] },
            { username: "wisp.x", meaning: "A short, airy melancholy name.", tags: ["airy", "small", "sad"] },
            { username: "moon.c", meaning: "Minimal and quiet with moonlit mood.", tags: ["moon", "minimal", "sad"] },
            { username: "ache.ly", meaning: "A compact emotion wrapped in sound.", tags: ["ache", "short", "sad"] },
        ],
    },
    {
        id: "heartbreak",
        label: "Heartbreak",
        emoji: "💔",
        description: "Sad username for Instagram ideas with heartbreak, lost love, and emotional storytelling.",
        usernames: [
            { username: "memory.broken", meaning: "A shattered moment held like a treasure.", tags: ["memory", "broken", "heartbreak"] },
            { username: "ghost.of.you", meaning: "After you go, only the echo remains.", tags: ["ghost", "loss", "sad"] },
            { username: "empty.hug", meaning: "A hug that remains only in thought.", tags: ["empty", "hug", "heartbreak"] },
            { username: "silent.goodbye", meaning: "A farewell spoken without words.", tags: ["goodbye", "silent", "sad"] },
            { username: "faded.timeline", meaning: "A love story that slowly fades away.", tags: ["faded", "story", "heartbreak"] },
            { username: "worn.letters", meaning: "Written words that have been held too long.", tags: ["letters", "worn", "sad"] },
            { username: "empty.chap", meaning: "A brief, haunting chapter of loss.", tags: ["chapter", "loss", "heartbreak"] },
            { username: "sleepless.sad", meaning: "Heartache that keeps you awake at night.", tags: ["sleepless", "heartache", "sad"] },
        ],
    },
    {
        id: "audiophile",
        label: "Melancholy",
        emoji: "🎧",
        description: "Names inspired by sad songs, moody playlists, and emotional soundscapes.",
        usernames: [
            { username: "broken.ballad", meaning: "A song about loss and quiet reflection.", tags: ["song", "ballad", "melancholy"] },
            { username: "hush.echo", meaning: "A sound that fades into the stillness.", tags: ["echo", "quiet", "sad"] },
            { username: "low.fade", meaning: "A slow descending emotional tone.", tags: ["slow", "tone", "melancholy"] },
            { username: "nocturne.tear", meaning: "Night music with a single tear.", tags: ["night", "music", "sad"] },
            { username: "drift.siren", meaning: "A voice pulling you into lost memories.", tags: ["voice", "memories", "melancholy"] },
            { username: "crimson.chord", meaning: "A rich, emotional sound with depth.", tags: ["rich", "deep", "sad"] },
            { username: "siren.lament", meaning: "A mournful melody that stays with you.", tags: ["lament", "melody", "melancholy"] },
            { username: "haze.verse", meaning: "A misty line of poetic emotion.", tags: ["misty", "poetic", "sad"] },
        ],
    },
];

export const tips: TipCardProps[] = [
    { icon: "💧", title: "Lean into emotion", desc: "Sad usernames for Instagram work best when they feel honest and atmospheric rather than forced. Use imagery and mood words that match your profile tone." },
    { icon: "🎯", title: "Keep the handle readable", desc: "Sad username names should still be easy to type. Avoid too much punctuation or unusual spellings, especially if you want people to remember them." },
    { icon: "✨", title: "Choose a theme", desc: "Pick a single mood for your sad username: poetic, aesthetic, heartbreak, or moody. Consistency makes the handle feel more cohesive." },
    { icon: "📱", title: "Test availability quickly", desc: "The best sad username for Instagram is the one you can actually use. Save a shortlist and check Instagram availability before you commit." },
    { icon: "🧠", title: "Use search-friendly phrases", desc: "This page is designed for sad username for instagram, sad username for instagram for girl, and sad usernames for instagram searches. Keep the content natural while matching those phrases." },
    { icon: "🌙", title: "Match your bio and content", desc: "A sad handle feels stronger when your profile, captions, and stories echo the same mood. Use it with melancholic photos, lyrics, or thoughtful captions." },
];

export const faqs: FaqItem[] = [
    { q: "What is a sad username for Instagram for girl?", a: "A sad username for Instagram for girl should feel gentle and expressive. Choose names like teardrop.bloom, velvet.rain, or whispered.hope — they sound emotional without being too dramatic." },
    { q: "How do I find sad usernames for Instagram?", a: "To find sad usernames for Instagram, think of soft mood words, memory words, and quiet images. Combine them with a second word that keeps the handle readable and memorable." },
    { q: "What makes a good sad username for Instagram?", a: "A good sad username for Instagram is poetic, easy to spell, and aligned with your mood. It should feel personal, not generic, and match the tone of your profile photos and captions." },
    { q: "Can boys use sad Instagram usernames?", a: "Yes — sad usernames for Instagram for boys can be moody and introspective. Handles like broken.sky, hollow.echo, and rusted.heart work well for a strong but emotional tone." },
    { q: "Should I use dots in sad usernames?", a: "Dots can make sad usernames more readable and give them a polished structure. Use them sparingly, like velvet.rain or broken.ballad, rather than long strings of separators." },
];

export const seoBlocks: SeoBlockItem[] = [
    {
        h2: "Sad Username for Instagram — Find the Right Mood",
        body: "A sad username for Instagram should feel honest and atmospheric. Use gentle emotion, poetic imagery, and quiet words that still read cleanly. Avoid overly dramatic phrasing and keep the result memorable.",
    },
    {
        h2: "Sad Username for Instagram for Girl — Soft Melancholy Names",
        body: [
            "Sad username for Instagram for girl searches look for gentle, feminine handles with emotional appeal.",
            "Choose words like bloom, rain, whisper, and solace to create a sad username that feels poetic and authentic.",
            "Examples: teardrop.bloom, velvet.rain, whispered.hope.",
        ],
    },
    {
        h2: "Sad Usernames for Instagram — Poetic Handle Ideas",
        body: "Sad usernames for Instagram work best when they are short, memorable, and mood-driven. Build them from one emotional word and one clear supporting word: broken.sky, midnight.sigh, fading.note.",
    },
    {
        h2: "Sad Instagram Username — What to Avoid",
        body: "Avoid overly long or confusing handles. Keep the name easy to type and easy to read, especially for people copying it from captions or stories. Simple sadness can feel stronger than complicated phrasing.",
    },
    {
        h2: "Sad Instagram Username Ideas — Use Them with Thoughtful Content",
        body: "The best sad Instagram username ideas pair well with melancholic photos, soft lighting, emotional quotes, and minimal captions. The handle should feel like part of the overall profile mood.",
    },
];

export const relatedPages: RelatedPageItem[] = [
    { href: "/usernames/aesthetic-instagram-usernames", title: "Aesthetic Instagram Usernames", emoji: "✨", description: "Soft and mood-driven username ideas." },
    { href: "/usernames/attitude-instagram-usernames", title: "Attitude Instagram Usernames", emoji: "🔥", description: "Bold, attitude-driven handle ideas." },
    { href: "/usernames/stylish-instagram-usernames", title: "Stylish Instagram Usernames", emoji: "🎩", description: "Premium and polished stylish handles." },
    { href: "/usernames/unique-instagram-usernames", title: "Unique Instagram Usernames", emoji: "🌟", description: "Creative and different username ideas." },
    { href: "/usernames/instagram-username-for-girls", title: "Instagram Username for Girls", emoji: "🌸", description: "Curated girls-focused username collections." },
];