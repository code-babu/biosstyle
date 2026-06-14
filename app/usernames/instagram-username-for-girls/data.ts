export interface TipCardProps { icon: string; title: string; desc: string }

export interface FaqItem { q: string; a: string }
export interface RelatedPageItem { href: string; title: string; emoji: string; description: string; }
export interface SeoBlockItem { h2: string; body: string | string[] }

export interface Username {
    username: string;
    meaning?: string;
    tags?: string[];
}

export interface UsernameCategory {
    id: string;
    label: string;
    emoji: string;
    description: string;
    usernames: Username[];
}

// ─── Page accent colors ───────────────────────────────────────────────────────
export const accent = {
    primary: "#ff4fd8",
    mid: "#8b5cf6",
    end: "#06b6d4",
};

export const ambientGlow =
    "radial-gradient(ellipse 65% 50% at 10% 5%, rgba(255,79,216,0.11) 0%, transparent 60%), radial-gradient(ellipse 60% 45% at 88% 6%, rgba(6,182,212,0.09) 0%, transparent 55%), radial-gradient(ellipse 55% 50% at 50% 97%, rgba(139,92,246,0.10) 0%, transparent 60%)";

// ─── CATEGORIES ───────────────────────────────────────────────────────────────
export const categories: UsernameCategory[] = [
    // 1. Aesthetic
    {
        id: "aesthetic",
        label: "Aesthetic",
        emoji: "🌸",
        description: "Aesthetic usernames for Instagram for girl — dreamy, soft & artistic",
        usernames: [
            { username: "velvet.aurora", meaning: "Soft luxury meets celestial light — perfect for dreamy aesthetic profiles.", tags: ["soft", "dreamy", "unique"] },
            { username: "lunette.rose", meaning: "Little moon + rose — French-inspired, romantic and soft aesthetic.", tags: ["french", "romantic", "aesthetic"] },
            { username: "cloud.petal", meaning: "Effortlessly soft — combines two universally gentle aesthetic elements.", tags: ["soft", "minimal", "gentle"] },
            { username: "seren.glow", meaning: "Serene glow — calm, aesthetic, and subtly luminous.", tags: ["calm", "glow", "peaceful"] },
            { username: "misty.verse", meaning: "Poetic and atmospheric — for creative aesthetic content.", tags: ["poetic", "creative", "misty"] },
            { username: "bloom.haze", meaning: "Flowers in soft focus — an aesthetic username that feels visual.", tags: ["floral", "dreamy", "visual"] },
            { username: "ivory.drift", meaning: "Clean whites and gentle movement — elegant aesthetic energy.", tags: ["clean", "elegant", "soft"] },
            { username: "dusk.petals", meaning: "Golden hour flowers — specific enough to feel personal.", tags: ["golden hour", "floral", "warm"] },
            { username: "flora.mist", meaning: "Nature and atmosphere — an effortlessly aesthetic combination.", tags: ["nature", "dreamy", "flora"] },
            { username: "opal.whisper", meaning: "Rare gemstone energy meets quiet personality — perfect for understated aesthetic accounts.", tags: ["gemstone", "quiet", "rare"] },
            { username: "silver.lune", meaning: "Silver moon in French — minimal, mysterious, aesthetic.", tags: ["moon", "french", "minimal"] },
            { username: "pastel.noir", meaning: "The contradiction of soft pastels with dark energy — interesting tension.", tags: ["contradiction", "pastel", "dark"] },
            { username: "aura.fern", meaning: "Energy meets nature — grounded but atmospheric.", tags: ["nature", "energy", "grounded"] },
            { username: "velour.sky", meaning: "Soft texture of velour applied to the sky — feels luxuriously dreamy.", tags: ["luxury", "sky", "texture"] },
            { username: "hush.bloom", meaning: "Quiet beauty — for girls whose aesthetic is understated and curated.", tags: ["quiet", "beauty", "curated"] },
            { username: "petal.static", meaning: "An unexpected pairing — softness with noise. Interesting and memorable.", tags: ["unexpected", "creative", "memorable"] },
            { username: "ethereal.ash", meaning: "Otherworldly lightness — for moody artistic profiles.", tags: ["moody", "artistic", "ethereal"] },
            { username: "lavande.soft", meaning: "Lavender in French — calming, purple-coded, and unmistakably aesthetic.", tags: ["lavender", "french", "calming"] },
        ],
    },

    // 2. Cute
    {
        id: "cute",
        label: "Cute",
        emoji: "🍭",
        description: "Cute Instagram usernames for girls — sweet, fun & adorable",
        usernames: [
            { username: "sugarplum.gif", meaning: "Sweet nostalgia — the .gif suffix makes it feel modern and playful.", tags: ["sweet", "playful", "modern"] },
            { username: "boba.babe", meaning: "Bubble tea culture meets personality — instantly relatable and cute.", tags: ["relatable", "fun", "trendy"] },
            { username: "sprinkle.pop", meaning: "Bursting with color and sweetness — perfectly cute username.", tags: ["colorful", "fun", "sweet"] },
            { username: "cottoncandyy", meaning: "Classic cute treat — double y is a common cute username stylization.", tags: ["sweet", "classic", "stylized"] },
            { username: "giggly.gal", meaning: "Alliteration + warmth — communicates a joyful personality instantly.", tags: ["joyful", "alliteration", "warm"] },
            { username: "peachie.pop", meaning: "Soft fruit energy meets cheerful personality — a popular cute style.", tags: ["fruit", "cheerful", "soft"] },
            { username: "lumi.bunny", meaning: "Light meets adorable — a cute username that's short and memorable.", tags: ["short", "adorable", "memorable"] },
            { username: "daisy.chuu", meaning: "Flower + the Japanese cute suffix chuu — combining cultures sweetly.", tags: ["floral", "japanese", "sweet"] },
            { username: "cupcake.aura", meaning: "Dessert sweetness with an energy quality — unique cute combination.", tags: ["dessert", "unique", "energy"] },
            { username: "cherry.puff", meaning: "Two soft, sweet, round things — maximally cute username.", tags: ["soft", "round", "sweet"] },
            { username: "mochi.gal", meaning: "The Japanese soft rice cake — a universally cute food reference.", tags: ["japanese", "food", "soft"] },
            { username: "dollie.sky", meaning: "Doll-like softness meets sky openness — cute and slightly dreamy.", tags: ["dreamy", "soft", "open"] },
            { username: "pinky.note", meaning: "Pink color meets musical note — cute for creative girl profiles.", tags: ["pink", "music", "creative"] },
            { username: "bubbly.zara", meaning: "Personality adjective + a name — personalized cute username formula.", tags: ["personal", "personality", "formula"] },
            { username: "jellybean.x", meaning: "Colorful, sweet, small — a playful cute username with a modern x suffix.", tags: ["colorful", "playful", "modern"] },
            { username: "twinkle.sip", meaning: "Stars meet drinking something cozy — unexpected cute pairing.", tags: ["unexpected", "cozy", "stars"] },
            { username: "honey.daze", meaning: "Sweet and hazy — a warm, soft cute username.", tags: ["warm", "hazy", "sweet"] },
            { username: "starry.mew", meaning: "Stars meets a gentle cat sound — adorable and slightly anime-coded.", tags: ["stars", "anime", "adorable"] },
        ],
    },

    // 3. Attitude
    {
        id: "attitude",
        label: "Attitude",
        emoji: "😤",
        description: "Username for Instagram for girl with attitude — bold, savage & queen energy",
        usernames: [
            { username: "venom.queen", meaning: "Dangerous elegance — a powerful attitude username that commands respect.", tags: ["powerful", "queen", "dangerous"] },
            { username: "unapologetic.x", meaning: "The word itself is an attitude — unapologetic presence with a modern suffix.", tags: ["bold", "direct", "modern"] },
            { username: "reign.above", meaning: "To reign means to rule — above communicates perpetual elevation.", tags: ["royal", "elevated", "powerful"] },
            { username: "cold.throne", meaning: "Emotionally selective + authority — unmistakable queen energy.", tags: ["selective", "authority", "queen"] },
            { username: "savage.petal", meaning: "The contrast of savage + petal makes it interesting — dangerous beauty.", tags: ["contrast", "dangerous", "beauty"] },
            { username: "not.urs.tho", meaning: "A complete attitude statement as a username — instantly communicates.", tags: ["statement", "direct", "savage"] },
            { username: "xo.venomous", meaning: "Affection + danger — the classic duality of attitude girl energy.", tags: ["duality", "affection", "danger"] },
            { username: "deadly.grace", meaning: "Contradiction that creates power — graceful but lethal.", tags: ["contradiction", "power", "graceful"] },
            { username: "unfiltered.she", meaning: "Raw, real, no edits — communicates authenticity and attitude.", tags: ["authentic", "raw", "bold"] },
            { username: "iron.bloom", meaning: "Hard strength with soft beauty — attitude with femininity.", tags: ["strength", "beauty", "feminine"] },
            { username: "too.rare.for.u", meaning: "A statement of self-worth — attitude without aggression.", tags: ["self-worth", "statement", "confident"] },
            { username: "zero.apology", meaning: "Zero apologies — pure attitude energy in two words.", tags: ["zero", "apology", "attitude"] },
            { username: "she.chose.her", meaning: "Independence as a username — chose herself over everything.", tags: ["independent", "choice", "strong"] },
            { username: "throne.unoccupied", meaning: "Waiting for no one — attitude through intentional emptiness.", tags: ["attitude", "independent", "regal"] },
            { username: "wild.unbothered", meaning: "Free and completely unbothered — maximum attitude in two words.", tags: ["free", "unbothered", "wild"] },
            { username: "neon.nonchalance", meaning: "Loud energy with complete indifference — an attitude contradiction.", tags: ["loud", "indifference", "neon"] },
            { username: "dark.elegance.x", meaning: "Moody sophistication — attitude through aesthetic rather than aggression.", tags: ["moody", "sophisticated", "dark"] },
            { username: "lethal.in.lace", meaning: "Deadly in something delicate — the ultimate attitude + femininity username.", tags: ["lethal", "delicate", "powerful"] },
        ],
    },

    // 4. Sad / Emotional
    {
        id: "sad",
        label: "Sad",
        emoji: "🌧️",
        description: "Sad username for Instagram for girl — emotional, melancholic & expressive",
        usernames: [
            { username: "fading.echo", meaning: "A sound disappearing — deeply evocative of something beautiful becoming absent.", tags: ["disappearing", "echo", "melancholic"] },
            { username: "hollow.moon", meaning: "Empty celestial beauty — sadness with a poetic quality.", tags: ["empty", "moon", "poetic"] },
            { username: "ache.in.bloom", meaning: "Pain during growth — acknowledges that grief and development coexist.", tags: ["pain", "growth", "complex"] },
            { username: "broken.stardust", meaning: "Even broken, she's made of something cosmic — sad but beautiful.", tags: ["broken", "cosmic", "beautiful"] },
            { username: "grey.petal", meaning: "A flower without color — beauty drained of vitality.", tags: ["colorless", "floral", "drained"] },
            { username: "silent.aching", meaning: "The pain that doesn't make noise — private grief expressed as identity.", tags: ["silent", "private", "grief"] },
            { username: "she.unravels", meaning: "Coming apart, slowly — a vulnerable, honest sad username.", tags: ["vulnerable", "unraveling", "honest"] },
            { username: "midnight.wound", meaning: "The pain that comes alive at night — deeply relatable emotional experience.", tags: ["midnight", "pain", "relatable"] },
            { username: "rain.on.repeat", meaning: "Sadness that cycles — honest about emotional patterns.", tags: ["cycle", "rain", "honest"] },
            { username: "numb.not.fine", meaning: "A direct statement of emotional truth — resonant and specific.", tags: ["direct", "emotional", "honest"] },
            { username: "ghost.of.her", meaning: "No longer fully present — the haunting quality of grief or loss.", tags: ["loss", "absent", "haunting"] },
            { username: "wilted.verse", meaning: "Beauty that has lost its vitality — a poetic sad username.", tags: ["wilted", "poetic", "beauty"] },
            { username: "the.quiet.fall", meaning: "A fall that happens without drama — quiet sadness.", tags: ["quiet", "falling", "gentle"] },
            { username: "ashes.and.still", meaning: "What remains after something burns — still existing in the aftermath.", tags: ["aftermath", "remaining", "still"] },
            { username: "between.griefs", meaning: "Not one grief but the space between them — a nuanced sad username.", tags: ["nuanced", "grief", "complex"] },
            { username: "too.soft.to.stay", meaning: "Sensitive in a world that makes that difficult.", tags: ["sensitive", "gentle", "honest"] },
            { username: "her.empty.orbit", meaning: "Circling around an absence — the loneliness of missing someone.", tags: ["orbit", "absence", "loneliness"] },
            { username: "tears.in.draft", meaning: "Emotions unsent — the grief that never got expressed.", tags: ["unsent", "unexpressed", "draft"] },
        ],
    },

    // 5. Crazy / Wild
    {
        id: "crazy",
        label: "Crazy & Wild",
        emoji: "🔥",
        description: "Crazy username for Instagram for girl — wild, fun & unpredictable",
        usernames: [
            { username: "chaos.in.heels", meaning: "Mayhem with elegance — a wild girl username with a fashion twist.", tags: ["chaos", "fashion", "wild"] },
            { username: "feral.but.cute", meaning: "The perfect crazy girl username — wild but adorable simultaneously.", tags: ["feral", "cute", "contrast"] },
            { username: "unhinged.icon", meaning: "Mentally free + cultural status — the current internet energy.", tags: ["unhinged", "icon", "internet"] },
            { username: "disaster.queen", meaning: "Owning the mess with royal confidence — a beloved personality type.", tags: ["mess", "queen", "ownership"] },
            { username: "goblin.mode.on", meaning: "The viral 2022 concept as a username — chaotic self-care energy.", tags: ["viral", "goblin mode", "chaotic"] },
            { username: "chaotic.neutral", meaning: "D&D alignment as personality — unpredictable but not malicious.", tags: ["gaming", "chaotic", "neutral"] },
            { username: "mayhem.with.gloss", meaning: "Chaos + beauty routine — wild energy with a polished edge.", tags: ["chaos", "beauty", "wild"] },
            { username: "certified.unhinged", meaning: "Official statement of mental freedom — both funny and accurate.", tags: ["funny", "certified", "unhinged"] },
            { username: "wildfire.in.lace", meaning: "Unstoppable natural force in something delicate — wildly feminine.", tags: ["wildfire", "delicate", "powerful"] },
            { username: "plot.twist.girl", meaning: "The element of surprise as a personality — unpredictable and fun.", tags: ["surprise", "fun", "unpredictable"] },
            { username: "she.snapped.again", meaning: "Recurring chaotic energy — implies a history of iconic moments.", tags: ["recurring", "iconic", "chaotic"] },
            { username: "main.character.irl", meaning: "Living like the protagonist — a very online, slightly unhinged concept.", tags: ["main character", "irl", "meta"] },
            { username: "absolutely.feral", meaning: "Complete wildness — honest and funny self-description.", tags: ["honest", "wild", "funny"] },
            { username: "controlled.chaos.x", meaning: "Organized disorder — self-aware crazy girl username.", tags: ["organized", "chaos", "self-aware"] },
            { username: "walking.red.flag", meaning: "Owns the problematic label — extremely current internet energy.", tags: ["red flag", "owns it", "internet"] },
            { username: "hot.mess.divine", meaning: "Elevated messy energy — crazy but make it spiritual.", tags: ["mess", "divine", "elevated"] },
            { username: "she.bites.back", meaning: "Reactive, wild energy — don't start what you can't finish.", tags: ["reactive", "wild", "warning"] },
            { username: "unfiltered.storm", meaning: "Raw, uncontrolled, natural force — wild girl energy at its most honest.", tags: ["raw", "storm", "honest"] },
        ],
    },

    // 6. Unique
    {
        id: "unique",
        label: "Unique",
        emoji: "✦",
        description: "Unique username for Instagram for girl — rare, one-of-a-kind & memorable",
        usernames: [
            { username: "zephyr.girl", meaning: "Zephyr is a west wind — free, rare, poetic. Very few people use this word.", tags: ["rare word", "poetic", "free"] },
            { username: "vanta.bloom", meaning: "Vantablack (darkest material) + bloom — a unique scientific-artistic fusion.", tags: ["science", "art", "unique"] },
            { username: "lucid.cipher", meaning: "Clear dream + coded message — uniquely intellectual for a girl profile.", tags: ["intellectual", "dream", "coded"] },
            { username: "selcouth.she", meaning: "Selcouth is an old word meaning 'unfamiliar and marvelous' — extremely rare.", tags: ["archaic word", "rare", "marvelous"] },
            { username: "umbral.petal", meaning: "Umbral means shadowy or of the umbra — beautiful scientific word + flower.", tags: ["science", "shadow", "floral"] },
            { username: "quasar.soft", meaning: "A quasar is the brightest object in the universe — contrasted with soft.", tags: ["astronomy", "contrast", "science"] },
            { username: "liminal.girl", meaning: "Liminal means threshold/transitional — a deeply meaningful unique username.", tags: ["liminal", "meaningful", "transitional"] },
            { username: "petrichor.she", meaning: "Petrichor is the smell of rain on earth — one of the most beautiful English words.", tags: ["beautiful word", "rain", "sensory"] },
            { username: "solastalgia.x", meaning: "The grief of environmental change — a rare, poetic, meaningful username.", tags: ["rare", "poetic", "meaningful"] },
            { username: "hiraeth.girl", meaning: "Hiraeth is a Welsh word for homesickness for a place that may not exist.", tags: ["welsh", "homesickness", "untranslatable"] },
            { username: "sonder.mode", meaning: "Sonder: realizing others have complex lives. Deeply thoughtful unique username.", tags: ["philosophical", "empathy", "deep"] },
            { username: "kalopsia.soft", meaning: "Kalopsia: seeing things as more beautiful than they are. Rare and poetic.", tags: ["greek", "rare word", "beautiful"] },
            { username: "nyctophile.x", meaning: "One who loves darkness and night — unique, honest, specific.", tags: ["night", "darkness", "specific"] },
            { username: "auric.shadow", meaning: "Auric means of gold — contrasted with shadow. Rich aesthetic tension.", tags: ["gold", "shadow", "contrast"] },
            { username: "tessera.girl", meaning: "Tessera: a small tile in a mosaic. You're one piece of a larger picture.", tags: ["mosaic", "symbolic", "small but important"] },
            { username: "vellichor.she", meaning: "Vellichor: the strange wistfulness of used bookshops. Deeply unique.", tags: ["books", "wistful", "unique word"] },
            { username: "ephemera.soft", meaning: "Things that exist briefly — a poetic username about transience.", tags: ["transient", "poetic", "brief"] },
            { username: "reverie.cast", meaning: "Daydream + casting spells — creative, unique, and slightly magical.", tags: ["daydream", "magic", "creative"] },
        ],
    },

    // 7. Savage
    {
        id: "savage",
        label: "Savage",
        emoji: "💀",
        description: "Savage username for Instagram for girl — ruthless, bold & unapologetic",
        usernames: [
            { username: "xo.ruthless", meaning: "Affection + absolute ruthlessness — the classic duality.", tags: ["duality", "ruthless", "bold"] },
            { username: "savage.serif", meaning: "Wild energy with a typographic reference — creative savage username.", tags: ["typography", "creative", "savage"] },
            { username: "she.dont.beg", meaning: "Direct, savage statement — communicates dignity and self-respect.", tags: ["dignity", "direct", "statement"] },
            { username: "politely.feral", meaning: "Savage with manners — a modern nuanced approach to wild energy.", tags: ["nuanced", "polite", "feral"] },
            { username: "knives.and.grace", meaning: "Sharp things + elegance — dangerous beauty at its most savage.", tags: ["sharp", "elegant", "dangerous"] },
            { username: "iceberg.girl", meaning: "What you see is the small part — massive depth and danger below.", tags: ["metaphor", "depth", "danger"] },
            { username: "wolf.in.bloom", meaning: "Predator + flower — nature's savage with beauty as a disguise.", tags: ["predator", "bloom", "disguise"] },
            { username: "thorned.queen", meaning: "Royalty with defenses — beautiful but absolutely will cut you.", tags: ["royal", "thorns", "defensive"] },
            { username: "eyes.like.razors", meaning: "Sharp observational presence — sees everything, forgives nothing.", tags: ["sharp", "observant", "intense"] },
            { username: "burn.to.glow", meaning: "Destruction as the path to brilliance — savage philosophy as username.", tags: ["philosophy", "destruction", "brilliance"] },
            { username: "her.own.villain", meaning: "Owns the antagonist role — darkly self-aware and savage.", tags: ["villain", "self-aware", "dark"] },
            { username: "delete.and.block", meaning: "The savage action as an identity — the internet's most decisive move.", tags: ["internet", "decisive", "action"] },
            { username: "ex.was.practice", meaning: "A savage reframe — every past relationship was training.", tags: ["reframe", "past", "growth"] },
            { username: "she.never.replies", meaning: "Unresponsiveness as power — the silence is the message.", tags: ["silence", "power", "ghosting"] },
            { username: "consequence.she", meaning: "She is the consequence of pushing too far — a warning as a username.", tags: ["warning", "consequence", "powerful"] },
            { username: "no.soft.landings", meaning: "She doesn't soften her impact — raw, savage, honest.", tags: ["honest", "raw", "no compromise"] },
            { username: "crown.and.claws", meaning: "Regal authority + fierce defense — savage queen energy precisely.", tags: ["crown", "claws", "queen"] },
            { username: "gorgeous.carnage", meaning: "Beautiful destruction — one of the most evocative savage usernames.", tags: ["beautiful", "destruction", "evocative"] },
        ],
    },

    // 8. Cool / Arabic / Punjabi / Indian
    {
        id: "cultural",
        label: "Cool & Cultural",
        emoji: "🌍",
        description: "Cool, Arabic, Punjabi & Indian username for Instagram for girl",
        usernames: [
            { username: "noor.eclipse", meaning: "Noor is Arabic/Urdu for light — contrasted with an eclipse. Beautiful tension.", tags: ["arabic", "urdu", "light"] },
            { username: "zahra.bloom", meaning: "Zahra is Arabic for flower/bright — doubled with bloom for beauty.", tags: ["arabic", "floral", "bright"] },
            { username: "amira.vibe", meaning: "Amira means princess in Arabic — with a modern vibe suffix.", tags: ["arabic", "princess", "modern"] },
            { username: "zara.noir", meaning: "Zara is a popular name across cultures — noir adds European mystery.", tags: ["cross-cultural", "mystery", "name"] },
            { username: "sofia.frequency", meaning: "Sofia means wisdom — frequency makes it feel modern and creative.", tags: ["wisdom", "modern", "creative"] },
            { username: "rani.glow", meaning: "Rani means queen in Hindi/Punjabi — glow adds a warm, luminous quality.", tags: ["hindi", "punjabi", "queen"] },
            { username: "priya.aura", meaning: "Priya means beloved in Sanskrit — aura makes it spiritual and modern.", tags: ["sanskrit", "beloved", "spiritual"] },
            { username: "ishq.mode", meaning: "Ishq is the Urdu/Punjabi word for intense love — mode makes it active.", tags: ["urdu", "punjabi", "love"] },
            { username: "desi.dreamgirl", meaning: "South Asian cultural identity + aspirational quality — proud and cool.", tags: ["south asian", "proud", "cultural"] },
            { username: "kurti.and.chaos", meaning: "Traditional clothing + modern energy — desi girl humor as username.", tags: ["humor", "traditional", "modern"] },
            { username: "gulzar.she", meaning: "Gulzar is Urdu for garden/green — poetic and culturally rich.", tags: ["urdu", "garden", "poetic"] },
            { username: "mehendi.vibes", meaning: "Henna as a lifestyle vibe — culturally proud and aesthetic.", tags: ["henna", "cultural", "aesthetic"] },
            { username: "sikh.girl.soft", meaning: "Religious and cultural identity + soft personality — proud and gentle.", tags: ["sikh", "proud", "soft"] },
            { username: "pind.to.paris", meaning: "Village to city — the South Asian diaspora journey as a username.", tags: ["diaspora", "journey", "cultural"] },
            { username: "masala.aesthetic", meaning: "Spiced aesthetic — South Asian culture meets Instagram aesthetic language.", tags: ["south asian", "spice", "aesthetic"] },
            { username: "jaan.creative", meaning: "Jaan means life/soul in Urdu/Hindi — creative makes it a brand.", tags: ["urdu", "hindi", "creative"] },
            { username: "brown.girl.bloom", meaning: "Racial and cultural identity + blooming — beautiful and empowering.", tags: ["empowering", "cultural", "bloom"] },
            { username: "chai.and.stargazing", meaning: "The most South Asian activity pair — warm, nostalgic, and uniquely specific.", tags: ["chai", "specific", "nostalgic"] },
        ],
    },

    // 9. Short & Punchy
    {
        id: "short",
        label: "Short & Punchy",
        emoji: "⚡",
        description: "Short Instagram username for girls — minimal characters, maximum impact",
        usernames: [
            { username: "lxra", meaning: "Stylized version of Lara/Laura — short, memorable, vowel-swapped.", tags: ["short", "stylized", "memorable"] },
            { username: "zxvi", meaning: "Abstract 4-letter username — mysterious and completely unique.", tags: ["abstract", "short", "unique"] },
            { username: "mxve", meaning: "Move with a stylized x — action word made into a short handle.", tags: ["action", "short", "stylized"] },
            { username: "rylu", meaning: "Invented word — short, pronounceable, and likely available.", tags: ["invented", "available", "4-letter"] },
            { username: "nova.xo", meaning: "Star explosion + affection — short, cosmic, and sweet.", tags: ["cosmic", "short", "sweet"] },
            { username: "v.elvet", meaning: "The split username style — luxury fabric hint with minimal characters.", tags: ["split", "luxury", "minimal"] },
            { username: "she.is.x", meaning: "Complete sentence as short username — ambiguous and intriguing.", tags: ["sentence", "ambiguous", "intriguing"] },
            { username: "ara.xo", meaning: "Ara is a constellation — short, astronomical, and personal.", tags: ["constellation", "short", "personal"] },
            { username: "lyra.v", meaning: "Lyra is a constellation and a harp — short, musical, cosmic.", tags: ["music", "cosmos", "short"] },
            { username: "zola.x", meaning: "Zola means earth in various languages — short, grounded, global.", tags: ["earth", "global", "short"] },
            { username: "elio.she", meaning: "Elio means sun — adding she makes it gendered and simple.", tags: ["sun", "short", "gendered"] },
            { username: "rue.xo", meaning: "Rue means street in French and regret in English — dual meaning, short.", tags: ["french", "dual meaning", "short"] },
            { username: "fey.aura", meaning: "Fey means otherworldly — with aura it stays short and ethereal.", tags: ["short", "ethereal", "otherworldly"] },
            { username: "ori.bloom", meaning: "Ori means my light in Hebrew — short, meaningful, floral.", tags: ["hebrew", "light", "short"] },
            { username: "nyx.soft", meaning: "Nyx is the Greek goddess of night — short, divine, aesthetic.", tags: ["greek", "goddess", "short"] },
            { username: "cleo.x", meaning: "Cleo is short for Cleopatra — historically powerful, short, memorable.", tags: ["historical", "short", "powerful"] },
        ],
    },
];



// ─── Tips ─────────────────────────────────────────────────────────────────────
export const tips: TipCardProps[] = [
    { icon: "📏", title: "Keep It Under 20 Characters", desc: "Instagram allows 30 characters but the best usernames are under 20. Shorter handles display fully in notifications, comments, and DMs without being cut off." },
    { icon: "🔍", title: "Make It Searchable", desc: "Your username should hint at who you are. If you're a fashion girl, words like 'style', 'mode', or 'look' help people find you. Balance personality with discoverability." },
    { icon: "✦", title: "Dots Over Underscores", desc: "Dots (velvet.aurora) read more cleanly than underscores (velvet_aurora). Underscores are harder to type on mobile and can look cluttered in longer usernames." },
    { icon: "🔄", title: "Check Availability First", desc: "Generate 10+ options before falling in love with one. Good usernames are often taken. Use variations: add a single number, swap a letter for x, or add a meaningful word suffix." },
    { icon: "🌍", title: "Consider Cross-Platform", desc: "Use the same username on Instagram, TikTok, and Twitter. Consistent handles make you easier to find and tag across platforms. Check availability everywhere before deciding." },
    { icon: "🚫", title: "Avoid Birth Years", desc: "Adding your birth year (e.g. sofia2003) immediately dates your account and can age-mark your profile in ways that limit your audience. Use a meaningful word instead." },
    { icon: "🎯", title: "Niche Signals in Your Name", desc: "If your content has a theme — fashion, travel, food, poetry — weave a subtle signal into your username. It helps the right people find and follow you organically." },
    { icon: "💎", title: "Timeless Over Trendy", desc: "Avoid usernames based on current slang or memes that will date badly. A well-chosen aesthetic or unique word will still feel fresh in 5 years. Trends won't." },
];

// ─── FAQs ─────────────────────────────────────────────────────────────────────
export const faqs: FaqItem[] = [
    { q: "What are good Instagram usernames for girls?", a: "Good Instagram usernames for girls are memorable, under 20 characters, and reflect personality. Categories that work well: aesthetic (velvet.aurora, luna.petal), attitude (venom.queen, savage.serif), cute (boba.babe, cherry.puff), and unique word-based names (petrichor.she, hiraeth.girl). The best username feels like it was made for you — not picked from a random list." },
    { q: "How do I come up with a unique username for Instagram as a girl?", a: "To create a unique Instagram username as a girl: (1) Start with a rare, beautiful word — look up 'untranslatable words', 'archaic English', or words from languages you love. (2) Combine it with a complementary word (nature term, quality, color). (3) Add a minimal connector (. or _) or no separator. (4) Check availability. (5) Repeat until you find one that feels genuinely yours." },
    { q: "What is a good aesthetic username for Instagram for a girl?", a: "Great aesthetic Instagram usernames for girls use soft, evocative words: velvet.aurora, cloud.petal, ivory.drift, dusk.petals, opal.whisper, pastel.noir. The formula: [soft texture or rare material] + [natural element] or [dreamy quality] + [nature]. French words, gemstone names, and meteorological terms all create naturally aesthetic usernames." },
    { q: "What are some sad usernames for Instagram for girls?", a: "Popular sad Instagram usernames for girls: fading.echo, hollow.moon, ache.in.bloom, broken.stardust, grey.petal, midnight.wound, rain.on.repeat, ghost.of.her. These work because they use specific, evocative imagery to communicate emotional states rather than generic sad words. 'Broken.stardust' is sadder and more beautiful than just 'sad.girl'." },
    { q: "What is the best username for Instagram for girls in India?", a: "The best Instagram usernames for Indian girls blend cultural identity with modern aesthetics: noor.eclipse (Urdu/Arabic for light), rani.glow (Hindi for queen), ishq.mode (Urdu for love), desi.dreamgirl, mehendi.vibes, chai.and.stargazing, brown.girl.bloom, pind.to.paris. These usernames are culturally specific, proud, and feel genuinely personal rather than generic." },
    { q: "How long should an Instagram username be for a girl?", a: "Instagram allows up to 30 characters, but the ideal length for a girls' Instagram username is 10–18 characters. This fits fully in notifications, DMs, and tags on mobile. Two-word combinations with a dot separator hit this range perfectly: velvet.aurora (12), boba.babe (9), venom.queen (10)." },
    { q: "Can I change my Instagram username?", a: "Yes — Instagram allows you to change your username at any time from Edit Profile. However, changing your username means anyone who had your old link (in bio, saved, tagged) will hit a broken link. If you have an established audience, plan the change carefully and announce it in your Stories before switching." },
    { q: "What are attitude usernames for Instagram for girls?", a: "Best attitude Instagram usernames for girls: venom.queen, unapologetic.x, cold.throne, deadly.grace, lethal.in.lace, she.never.replies, crown.and.claws, gorgeous.carnage. Attitude usernames work best when they use contrast — soft + dangerous, quiet + powerful, elegant + ruthless. The contradiction is what makes them memorable." },
];

// ─── SEO content blocks ───────────────────────────────────────────────────────
export const seoBlocks: SeoBlockItem[] = [
    {
        h2: "Instagram Username for Girls — The Complete 2025 Guide",
        body: "Your <strong style='color:#f9a8d4'>Instagram username for girls</strong> is the single most permanent decision you'll make on the platform. Unlike your bio, photos, or captions — your username defines your URL, your @mention, and the first impression your handle makes in every comment section, DM, and search result. Choosing the right <strong style='color:#f9a8d4'>Instagram usernames for girls</strong> is worth spending real time on.",
    },
    {
        h2: "Best Username for Instagram for Girls — What Actually Works",
        body: [
            "<strong style='color:#f9a8d4'>Aesthetic usernames</strong> — soft word combinations (velvet.aurora, ivory.drift) — perform well for fashion, lifestyle, and art profiles",
            "<strong style='color:#f9a8d4'>Attitude usernames</strong> — bold, queen-energy handles (venom.queen, lethal.in.lace) — work for confidence, motivation, and savage content",
            "<strong style='color:#f9a8d4'>Cute usernames</strong> — sweet combinations (boba.babe, cherry.puff) — best for lifestyle, food, and positive content creators",
            "<strong style='color:#f9a8d4'>Unique rare-word usernames</strong> — (petrichor.she, hiraeth.girl) — signal intelligence and depth. Stand out dramatically from generic names",
            "<strong style='color:#f9a8d4'>Cultural usernames</strong> — (noor.eclipse, rani.glow) — authentically represent identity and attract community",
            "<strong style='color:#f9a8d4'>Short punchy usernames</strong> — (nova.xo, cleo.x) — maximum memorability, easiest to type and tag",
        ],
    },
    {
        h2: "Instagram Username Ideas for Girls — The Formula That Works",
        body: "The most reliable formula for a great <strong style='color:#f9a8d4'>Instagram username for girls</strong>: [Rare or evocative word] + [.] + [Complementary quality or nature term]. Examples: velvet(luxury texture) + aurora(light phenomenon) = velvet.aurora. Petrichor(rain smell) + she(identity) = petrichor.she. The formula works because both words carry their own meaning but create a new identity when combined. Avoid: adding numbers, using basic adjectives (pretty, cute, lovely as standalone words), or copying popular username formats directly.",
    },
    {
        h2: "Aesthetic Username for Instagram for Girl — Why Word Choice Is Everything",
        body: "An <strong style='color:#f9a8d4'>aesthetic username for Instagram for girls</strong> works when both words are inherently visual and evocative. Velvet and aurora both produce mental images instantly. Cloud and petal both feel soft and weightless. The best aesthetic usernames create a tiny micro-poem in 2 words — each word amplifying the other. Avoid combining generic aesthetic words (pastel + vibes, soft + girl) that every second account uses. Reach for the less-used vocabulary: umbral, zephyr, selcouth, liminal, reverie.",
    },
];

// ─── Related pages ────────────────────────────────────────────────────────────
export const relatedPages: RelatedPageItem[] = [
    { href: "/bios/instagram-stylish-bio", title: "Instagram Stylish Bio", emoji: "✨", description: "500+ stylish bios with font generator" },
    { href: "/captions/instagram-captions-for-girls", title: "Captions for Girls", emoji: "📝", description: "500+ caption ideas for every mood" },
    { href: "/bios/instagram-bio-for-girls-attitude", title: "Attitude Bio for Girls", emoji: "👸", description: "Queen, savage & swag bios" },
    { href: "/dp/instagram-dp-for-girls", title: "Girls DP for Instagram", emoji: "📸", description: "Cute & aesthetic profile picture ideas" },
    { href: "/dp/best-dp-for-instagram-for-girls", title: "Best Instagram DP", emoji: "🌟", description: "Complete DP ideas for all styles" },
    { href: "/bios/instagram-bio-for-boys-attitude", title: "Attitude Bio for Boys", emoji: "👑", description: "Savage & king attitude bios" },
];