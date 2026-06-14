export interface TipCardProps { icon: string; title: string; desc: string }

export interface FaqItem { q: string; a: string }
export interface RelatedPageItem { href: string; title: string; emoji: string; description: string; }
export interface SeoBlockItem { h2: string; body: string | string[] }
export interface Username { username: string; meaning?: string; tags?: string[]; }
export interface UsernameCategory { id: string; label: string; emoji: string; description: string; usernames: Username[]; }

export const accent = {
    primary: "#8b5cf6",
    mid: "#f472b6",
    end: "#38bdf8",
};

export const ambientGlow =
    "radial-gradient(ellipse 65% 50% at 15% 10%, rgba(139,92,246,0.14) 0%, transparent 60%), radial-gradient(ellipse 55% 40% at 85% 10%, rgba(248,113,239,0.10) 0%, transparent 55%), radial-gradient(ellipse 55% 50% at 50% 95%, rgba(56,189,248,0.09) 0%, transparent 60%)";

export const categories: UsernameCategory[] = [
    {
        id: "classic",
        label: "Classic Aesthetic",
        emoji: "🎨",
        description: "Classic aesthetic usernames for Instagram with soft, poetic word pairings.",
        usernames: [
            { username: "velvet.dawn", meaning: "Luxury texture meets morning light — a classic aesthetic username.", tags: ["soft", "classic", "poetic"] },
            { username: "moonlit.petal", meaning: "Nighttime glow + floral softness — elegant and floating.", tags: ["night", "floral", "soft"] },
            { username: "pastel.noir", meaning: "Light palette with dark contrast — instantly memorable aesthetic energy.", tags: ["contrast", "pastel", "moody"] },
            { username: "cloud.silk", meaning: "Soft clouds and smooth fabric — minimal and dreamy.", tags: ["dreamy", "clean", "soft"] },
            { username: "haze.rose", meaning: "Foggy atmosphere paired with a rose — hazy beauty in two words.", tags: ["hazy", "floral", "mood"] },
            { username: "aura.fawn", meaning: "Warm glow with gentle animal color — soft, cozy, and aesthetic.", tags: ["warm", "gentle", "cozy"] },
            { username: "silk.moon", meaning: "Luxurious texture + celestial mood — graceful and elegant.", tags: ["luxury", "celestial", "elegant"] },
            { username: "luna.pearl", meaning: "Moon and gemstone together for soft, feminine aesthetic.", tags: ["moon", "gemstone", "soft"] },
        ],
    },
    {
        id: "soft",
        label: "Soft Aesthetic",
        emoji: "☁️",
        description: "Soft aesthetic usernames for Instagram with cozy, pastel, and delicate vibes.",
        usernames: [
            { username: "cotton.muse", meaning: "Fluffy softness + creativity — gentle and approachable.", tags: ["soft", "creative", "gentle"] },
            { username: "lavender.glow", meaning: "Calming purple hue + light — tranquil and aesthetic.", tags: ["calming", "purple", "tranquil"] },
            { username: "peachy.dream", meaning: "Warm fruit color + dreamlike quality — sweet and aesthetic.", tags: ["sweet", "dreamy", "aesthetic"] },
            { username: "hush.bloom", meaning: "Quiet growth — understated and pretty.", tags: ["quiet", "floral", "understated"] },
            { username: "cream.cloud", meaning: "Soft neutral tone paired with airy sky imagery.", tags: ["neutral", "airy", "cozy"] },
            { username: "satin.tea", meaning: "Smooth texture + warm comfort — cozy but polished.", tags: ["smooth", "warm", "polished"] },
            { username: "whisper.snow", meaning: "Quiet flakes in winter — soft, clean, and still.", tags: ["quiet", "winter", "clean"] },
            { username: "softy.rose", meaning: "A gentle nickname with romantic flower imagery.", tags: ["gentle", "romantic", "cute"] },
        ],
    },
    {
        id: "short",
        label: "Short Aesthetic",
        emoji: "⚡",
        description: "Short aesthetic usernames for Instagram that are punchy, memorable, and easy to tag.",
        usernames: [
            { username: "lila.x", meaning: "Short and modern with a spunky aesthetic twist.", tags: ["short", "modern", "aesthetic"] },
            { username: "muse.b", meaning: "Minimal, artistic, and easy to remember.", tags: ["short", "artistic", "memorable"] },
            { username: "sky.mo", meaning: "Open-air feeling in a simple handle.", tags: ["simple", "open", "short"] },
            { username: "soft.zi", meaning: "Cute and concise with a soft tone.", tags: ["cute", "short", "soft"] },
            { username: "pi.al", meaning: "Playfully short and aesthetic with a unique letter pair.", tags: ["unique", "short", "playful"] },
            { username: "rose.q", meaning: "Minimal floral power in one compact name.", tags: ["floral", "compact", "simple"] },
            { username: "luna.v", meaning: "Moon-inspired, small, and elegant.", tags: ["moon", "elegant", "short"] },
            { username: "belle.y", meaning: "Pretty, brief, and always aesthetic.", tags: ["pretty", "brief", "aesthetic"] },
        ],
    },
    {
        id: "girls",
        label: "Girl Aesthetic",
        emoji: "🌸",
        description: "Aesthetic username ideas for Instagram for girl accounts and feminine styles.",
        usernames: [
            { username: "luna.breeze", meaning: "Moon energy with gentle wind — soft yet distinct.", tags: ["moon", "soft", "dreamy"] },
            { username: "pearl.whisper", meaning: "Understated luxury with quiet personality.", tags: ["luxury", "quiet", "feminine"] },
            { username: "iris.mint", meaning: "Floral shape plus refreshing color — feminine and fresh.", tags: ["floral", "fresh", "feminine"] },
            { username: "rosy.halo", meaning: "Warm beauty with subtle glow.", tags: ["warm", "glow", "beautiful"] },
            { username: "aero.cherry", meaning: "Light movement and sweet fruit imagery.", tags: ["light", "sweet", "fun"] },
            { username: "daisy.cove", meaning: "Fresh flower plus hidden calm place.", tags: ["floral", "calm", "fresh"] },
            { username: "mossy.girl", meaning: "Earthy green softness with female identity.", tags: ["earthy", "soft", "girl"] },
            { username: "sugar.lilac", meaning: "Sweet tones and gentle purple shades.", tags: ["sweet", "purple", "gentle"] },
        ],
    },
    {
        id: "boys",
        label: "Boy Aesthetic",
        emoji: "🌙",
        description: "Aesthetic username ideas for Instagram for boy accounts with moody and stylish energy.",
        usernames: [
            { username: "noir.drift", meaning: "Dark polish paired with effortless motion.", tags: ["dark", "flow", "moody"] },
            { username: "ember.silk", meaning: "Warm fire energy softened by smooth texture.", tags: ["warm", "smooth", "moody"] },
            { username: "dusk.rune", meaning: "Twilight mystery with a touch of ancient symbols.", tags: ["mystery", "ancient", "stylish"] },
            { username: "lunar.ash", meaning: "Celestial and grounded — aesthetic with quiet depth.", tags: ["moon", "grounded", "aesthetic"] },
            { username: "cinder.wave", meaning: "Ashy edge meets flowing movement.", tags: ["edge", "flow", "moody"] },
            { username: "glass.noir", meaning: "Polished fragility with dark drama.", tags: ["polished", "dark", "dramatic"] },
            { username: "tide.oxide", meaning: "Ocean energy with vintage texture.", tags: ["ocean", "vintage", "aesthetic"] },
            { username: "sage.dusk", meaning: "Soft wisdom plus evening hues.", tags: ["wise", "evening", "soft"] },
        ],
    },
    {
        id: "kpop",
        label: "K-Pop Aesthetic",
        emoji: "🎤",
        description: "Aesthetic K-pop usernames for Instagram inspired by Seoul, neon lights, and soft fandom style.",
        usernames: [
            { username: "seoul.peach", meaning: "Korean city energy mixed with sweet pastel flair.", tags: ["kpop", "pastel", "city"] },
            { username: "neon.bae", meaning: "Bright neon vibe with affectionate pop culture wording.", tags: ["neon", "kpop", "sweet"] },
            { username: "dawn.chuu", meaning: "Morning light plus cute K-pop suffix for an aesthetic handle.", tags: ["cute", "kpop", "morning"] },
            { username: "plum.siren", meaning: "Rich color plus catchy performer energy.", tags: ["rich", "performance", "aesthetic"] },
            { username: "bubble.rose", meaning: "Pop sweetness with a timeless floral feel.", tags: ["sweet", "floral", "pop"] },
            { username: "lumi.muse", meaning: "Light-filled inspiration with K-pop polish.", tags: ["light", "inspiration", "kpop"] },
            { username: "rose.jeon", meaning: "Classic flower name plus Korean surname style.", tags: ["korean", "floral", "stylish"] },
            { username: "blush.talk", meaning: "Soft color with friendly energy — aesthetic and modern.", tags: ["soft", "modern", "aesthetic"] },
        ],
    },
    {
        id: "grunge",
        label: "Grunge Aesthetic",
        emoji: "🖤",
        description: "Grunge aesthetic usernames for Instagram with hazy, edgy, and alternative appeal.",
        usernames: [
            { username: "rusty.halo", meaning: "Rough edge around an otherwise soft glow.", tags: ["edgy", "contrasting", "hazy"] },
            { username: "ash.bloom", meaning: "Decay and growth at once — a moody aesthetic handle.", tags: ["moody", "contrast", "artsy"] },
            { username: "neon.grunge", meaning: "Bright lights on a dirty stage — modern and raw.", tags: ["bright", "raw", "alt"] },
            { username: "broken.petal", meaning: "Delicate beauty with a shattered edge.", tags: ["broken", "delicate", "grunge"] },
            { username: "ghost.violet", meaning: "Pale drama with nostalgic color.", tags: ["nostalgic", "dramatic", "moody"] },
            { username: "dirt.satin", meaning: "Soft texture meeting gritty reality.", tags: ["soft", "gritty", "unique"] },
            { username: "smoke.flora", meaning: "Ethereal smoke with floral undertones.", tags: ["ethereal", "floral", "edge"] },
            { username: "shadow.rose", meaning: "Dark bloom imagery for a strong grunge identity.", tags: ["dark", "floral", "alternative"] },
        ],
    },
    {
        id: "unique",
        label: "Unique Aesthetic",
        emoji: "✦",
        description: "Unique aesthetic usernames for Instagram with rare words and creative pairings.",
        usernames: [
            { username: "midnight.serein", meaning: "The rain that falls after sunset — poetic and rare.", tags: ["poetic", "rare", "unique"] },
            { username: "umbra.daisy", meaning: "Shadow and flower combined for an offbeat aesthetic.", tags: ["shadow", "floral", "unique"] },
            { username: "lucid.cotton", meaning: "Clear dreamfulness wrapped in soft texture.", tags: ["dreamy", "soft", "creative"] },
            { username: "solace.haze", meaning: "Comfort in the mist — aesthetic and introspective.", tags: ["comfort", "mist", "aesthetic"] },
            { username: "opal.nocturne", meaning: "Sparkling gem plus night music imagery.", tags: ["gemstone", "night", "artsy"] },
            { username: "tessera.dawn", meaning: "A mosaic tile at sunrise — beautifully unusual.", tags: ["mosaic", "sunrise", "rare"] },
            { username: "vellichor.rose", meaning: "The longing of used bookshops paired with romance.", tags: ["books", "romantic", "unique"] },
            { username: "solastalgia.bloom", meaning: "Longing for a changed place with floral growth.", tags: ["emotional", "rare word", "poetic"] },
        ],
    },
];

export const tips: TipCardProps[] = [
    { icon: "🎨", title: "Lean into aesthetic word pairs", desc: "Combine one evocative noun with one gentle adjective or image. Aesthetic username formulas like soft.noun, pastel.thing, or moonlit.word feel effortless and natural." },
    { icon: "✏️", title: "Keep it memorable but readable", desc: "Short aesthetic usernames are easier to type and tag. Avoid too many underscores or long invented spellings that hurt readability." },
    { icon: "💡", title: "Use gender-specific terms only when needed", desc: "If you want aesthetic usernames for Instagram for girl or for boy, add a subtle gender signal like girl, boy, gal, or lad. Otherwise keep the handle broadly aesthetic to appeal to more profiles." },
    { icon: "🧪", title: "Test multiple versions", desc: "Generate several aesthetic username ideas and compare them side by side. If one feels too generic, swap the second word for something more specific: rose → petrichor, soft → haze, girl → muse." },
    { icon: "📱", title: "Check availability across platforms", desc: "A good aesthetic username performs best when you can use it on Instagram, TikTok, and Twitter. Save your favorites and check them before committing." },
    { icon: "🌿", title: "Avoid trendy filler words", desc: "Aesthetic usernames are stronger when they rely on timeless imagery rather than current slang like vibe, aesthetic, or queen. Use a rare word instead." },
];

export const faqs: FaqItem[] = [
    { q: "What is an aesthetic username for Instagram?", a: "An aesthetic username for Instagram is a handle that feels soft, visual, and mood-driven. It often uses words like velvet, moonlit, rose, haze, or pearl and combines them in a way that creates a tiny emotional image." },
    { q: "How do I make aesthetic usernames for Instagram for girl?", a: "Start with a feminine, evocative word like blush, petal, or whisper. Pair it with a second word that adds texture or mood: blush.rose, petal.cloud, whisper.sweet. Keep the whole name under 20 characters if possible." },
    { q: "How do I make aesthetic username for Instagram for boy?", a: "Use moody, stylish words like noir, ember, dusk, sage, or stone. Combine them with soft or atmospheric imagery to keep the handle aesthetic: noir.drift, ember.silk, sage.dusk. The result is both masculine and visually appealing." },
    { q: "Are short aesthetic usernames better?", a: "Short aesthetic usernames are easier for people to remember and tag. Handles like luna.v, rose.q, or soft.zi are ideal for that reason — they keep the aesthetic but stay compact." },
    { q: "Can an aesthetic username be grunge?", a: "Yes. A grunge aesthetic username blends soft imagery with rough edge: rusty.halo, broken.petal, ash.bloom. This style feels moody and alternative while still belonging in the aesthetic category." },
    { q: "What is the best way to avoid keyword cannibalization?", a: "Focus this page on ‘aesthetic Instagram usernames’ and make the gender-specific variants supporting content rather than the main focus. That helps this page rank for broad aesthetic keyword themes while preserving separate gender-specific pages for ‘Instagram username for girls’ and ‘for boys.’" },
];

export const seoBlocks: SeoBlockItem[] = [
    {
        h2: "Aesthetic Username for Instagram — How to Build the Best Handle",
        body: "An <strong style='color:#8b5cf6'>aesthetic username for Instagram</strong> works when it feels like a tiny mood board in two words. Use one visual or tactile word (velvet, rose, cloud, moonlit) plus one atmospheric word (dawn, whisper, drift, dream) to create a handle that reads like an image. Avoid generic filler and choose words that feel specific and polished.",
    },
    {
        h2: "Aesthetic Usernames for Instagram for Girl — Soft, Stylish, and Search-Friendly",
        body: [
            "Focus on sought-after terms like aesthetic username for Instagram for girl, Instagram username for girls aesthetic, and username for Instagram for girl aesthetic.",
            "Use feminine word combinations: pastel.noir, lotus.bloom, pearl.whisper, blush.talk.",
            "If you want to rank for girls-specific aesthetic searches, keep the content on this page supportive and clearly labeled for girl accounts without copying the exact title of any separate girl-only page.",
        ],
    },
    {
        h2: "Aesthetic Username for Instagram for Boy — Moody and Modern",
        body: "Aesthetic usernames for Instagram for boy should feel sleek and stylish rather than loud. Choose moodier words like noir, ember, sage, dusk, or cinder and pair them with softer imagery. Examples: noir.drift, ember.silk, sage.dusk, tide.oxide. These handles are great for boys who still want an aesthetic but with a cool, modern edge.",
    },
    {
        h2: "Short Aesthetic Usernames for Instagram — Easy to Tag, Easy to Remember",
        body: "Short aesthetic usernames for Instagram perform best on mobile and in comments. Keep the handle compact with two words and a single dot or letter suffix. Examples: luna.v, rose.q, soft.zi, belle.y. Short names also work better across platforms, so they make excellent brandable handles.",
    },
    {
        h2: "Soft Aesthetic Usernames for Instagram — Calm, Cozy, and Curated",
        body: "Soft aesthetic usernames use gentle textures and muted imagery like cotton, lavender, cream, whisper, and blush. They are ideal for lifestyle, fashion, and slow-content profiles. Examples: cotton.muse, lavender.glow, hush.bloom, cream.cloud. These handles feel warm without being overly sweet.",
    },
];

export const relatedPages: RelatedPageItem[] = [
    { href: "/usernames/instagram-username-for-girls", title: "Instagram Username for Girls", emoji: "🌸", description: "A complete girls-focused username collection" },
    { href: "/usernames/instagram-usernames-for-boys", title: "Instagram Usernames for Boys", emoji: "🌙", description: "Stylish and attitude usernames for boys" },
    { href: "/bios/instagram-stylish-bio", title: "Instagram Stylish Bio", emoji: "✨", description: "Bios that match your aesthetic username" },
    { href: "/captions/instagram-captions-for-girls", title: "Captions for Girls", emoji: "📝", description: "Aesthetic caption ideas for girl profiles" },
    { href: "/dp/instagram-dp-for-girls", title: "Best Instagram DP", emoji: "📸", description: "Profile picture ideas that fit aesthetic handles" },
];
