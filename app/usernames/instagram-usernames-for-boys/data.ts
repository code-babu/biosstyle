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

// ─── Accent palette ───────────────────────────────────────────────────────────
export const accent = {
    primary: "#06b6d4",   // cyan — distinct from girls (pink)
    mid: "#8b5cf6",       // purple
    end: "#ff4fd8",       // pink tail
};

export const ambientGlow =
    "radial-gradient(ellipse 65% 50% at 10% 5%, rgba(6,182,212,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 45% at 88% 6%, rgba(139,92,246,0.09) 0%, transparent 55%), radial-gradient(ellipse 55% 50% at 50% 97%, rgba(255,79,216,0.08) 0%, transparent 60%)";

// ─── Generator system prompt ──────────────────────────────────────────────────
export const generatorSystemPrompt = `You are an Instagram username expert. Generate 8 unique Instagram usernames for a boy based on the user's input. Each username should be creative, available-sounding, and under 30 characters.

Return ONLY valid JSON in this exact format, no markdown, no explanation:
{
  "usernames": [
    { "username": "example.name", "meaning": "Brief explanation of what it means and why it works", "tags": ["tag1", "tag2"] },
    ...
  ]
}

Rules:
- No spaces (use dots, underscores, or no separator)
- Lowercase only
- Mix styles: aesthetic, attitude, cool, unique
- Make them feel personal to the keywords given
- Each username must be different in style from the others
- Tags: 2-3 short descriptive words per username`;

// ─── CATEGORIES ───────────────────────────────────────────────────────────────
export const categories: UsernameCategory[] = [
    // 1. Attitude
    {
        id: "attitude",
        label: "Attitude",
        emoji: "😈",
        description: "Username for Instagram for boy attitude — bold, king, savage & fearless",
        usernames: [
            { username: "venom.monarch", meaning: "Dangerous royalty — combines lethal energy with natural authority.", tags: ["king", "dangerous", "bold"] },
            { username: "silent.havoc", meaning: "Quiet destruction — the most intimidating kind. Attitude through restraint.", tags: ["quiet", "destructive", "intimidating"] },
            { username: "iron.recoil", meaning: "Hard material + the kickback force — communicates resistance and power.", tags: ["hard", "resistant", "force"] },
            { username: "zero.remorse", meaning: "No apologies, no looking back — pure attitude in two words.", tags: ["no regrets", "bold", "fierce"] },
            { username: "blaze.uncut", meaning: "Fire energy, completely unfiltered — raw attitude at its most direct.", tags: ["fire", "raw", "unfiltered"] },
            { username: "apex.rogue", meaning: "Top of the food chain + operates outside the rules — apex predator energy.", tags: ["apex", "rogue", "alpha"] },
            { username: "cold.signal", meaning: "Emotionally detached + communicating clearly — cool attitude with a tech edge.", tags: ["cold", "clear", "tech"] },
            { username: "wrath.protocol", meaning: "Organized anger — attitude with discipline and structure behind it.", tags: ["disciplined", "fierce", "protocol"] },
            { username: "lethal.draft", meaning: "Dangerous but still forming — a threat in progress. Intense attitude.", tags: ["dangerous", "forming", "intense"] },
            { username: "dark.frequency", meaning: "Operating on a wavelength most can't access — mysterious attitude energy.", tags: ["dark", "mysterious", "selective"] },
            { username: "riot.noble", meaning: "Rebellion with dignity — the paradox is what makes it memorable.", tags: ["rebel", "noble", "paradox"] },
            { username: "not.urs.tho", meaning: "A complete attitude statement as a username — direct, savage, final.", tags: ["statement", "savage", "direct"] },
            { username: "wolf.without.pack", meaning: "Lone wolf taken further — not just alone, but by choice.", tags: ["lone wolf", "independent", "choice"] },
            { username: "uncrowned.king", meaning: "Royalty that doesn't need a crown to be real — attitude through confidence.", tags: ["royalty", "confident", "earned"] },
            { username: "throne.of.one", meaning: "His own empire, his own rules — king energy with zero dependence.", tags: ["king", "solo", "empire"] },
            { username: "no.mercy.mode", meaning: "Activated state where compassion is turned off — ruthless and focused.", tags: ["ruthless", "focused", "activated"] },
            { username: "born.dangerous", meaning: "Not made — born with it. Attitude as a birthright, not an act.", tags: ["born", "innate", "dangerous"] },
            { username: "scar.and.glory", meaning: "The journey from pain to achievement — attitude forged through experience.", tags: ["experienced", "achieved", "resilient"] },
        ],
    },

    // 2. Aesthetic
    {
        id: "aesthetic",
        label: "Aesthetic",
        emoji: "🎨",
        description: "Aesthetic username for Instagram for boy — dark, artistic & moody",
        usernames: [
            { username: "obsidian.drift", meaning: "Volcanic black glass + gentle movement — dark aesthetic with a fluid quality.", tags: ["dark", "fluid", "moody"] },
            { username: "noctis.serif", meaning: "Noctis means night in Latin + typography reference — dark intellectual aesthetic.", tags: ["night", "latin", "intellectual"] },
            { username: "velvet.static", meaning: "Soft luxury + electrical noise — an unexpected aesthetic tension.", tags: ["luxury", "noise", "tension"] },
            { username: "grey.axiom", meaning: "A neutral tone + a self-evident truth — understated aesthetic depth.", tags: ["neutral", "deep", "understated"] },
            { username: "mist.theory", meaning: "Atmospheric uncertainty — an aesthetic username for philosophical thinkers.", tags: ["atmospheric", "philosophical", "uncertain"] },
            { username: "lithic.glow", meaning: "Stone-like + luminous — hard surfaces that somehow emit light. Artistic.", tags: ["stone", "light", "artistic"] },
            { username: "phantom.grade", meaning: "Ghost-like + a level of quality — mysterious aesthetic with a cinematic edge.", tags: ["cinematic", "mysterious", "quality"] },
            { username: "ashen.reverie", meaning: "Grey tones + a daydream state — moody, artistic, deeply aesthetic.", tags: ["grey", "dreamy", "moody"] },
            { username: "umbra.signal", meaning: "Shadow + a transmission — dark things being communicated quietly.", tags: ["shadow", "transmission", "dark"] },
            { username: "solus.frame", meaning: "Solus means alone in Latin + a photographic reference — lone aesthetic.", tags: ["alone", "photographic", "latin"] },
            { username: "inkwell.sky", meaning: "Deep dark ink + open sky — the tension between bounded and limitless.", tags: ["ink", "sky", "tension"] },
            { username: "noir.amplitude", meaning: "Dark French aesthetic + the measure of a wave — dark but expansive.", tags: ["french", "dark", "expansive"] },
            { username: "void.pastoral", meaning: "Empty darkness + peaceful natural scenes — a contradictory aesthetic.", tags: ["void", "nature", "contradiction"] },
            { username: "cinder.verse", meaning: "What's left after fire + poetry — aesthetic born from destruction.", tags: ["fire", "poetry", "aftermath"] },
            { username: "steel.reverie", meaning: "Hard industrial material + daydreaming — tough exterior, creative mind.", tags: ["industrial", "creative", "contrast"] },
            { username: "fractal.dusk", meaning: "Infinitely complex patterns + the evening light — mathematical beauty.", tags: ["mathematical", "evening", "complex"] },
            { username: "marrow.light", meaning: "The innermost part + illumination — aesthetic about core truth.", tags: ["core", "truth", "deep"] },
            { username: "entropy.bloom", meaning: "Scientific disorder + natural growth — things falling apart beautifully.", tags: ["science", "growth", "beautiful chaos"] },
        ],
    },

    // 3. Cool & Stylish
    {
        id: "cool",
        label: "Cool & Stylish",
        emoji: "😎",
        description: "Cool username for Instagram for boy — stylish, swag & impressive",
        usernames: [
            { username: "neon.protocol", meaning: "Bright urban energy + systematic approach — cool with a technical edge.", tags: ["urban", "neon", "systematic"] },
            { username: "flux.mode", meaning: "Constant change + a state of operation — always evolving, always active.", tags: ["dynamic", "evolving", "active"] },
            { username: "chrome.standard", meaning: "Shiny metallic quality + setting the bar — cool with a premium quality.", tags: ["premium", "metallic", "standard-setter"] },
            { username: "vector.boy", meaning: "A mathematical direction + youth — cool, technical, directional.", tags: ["math", "direction", "technical"] },
            { username: "cypher.xo", meaning: "A code or zero + warmth — mysterious but approachable cool.", tags: ["code", "mystery", "warm"] },
            { username: "midnight.flux", meaning: "Late night energy + constant change — the cool of never standing still.", tags: ["night", "change", "energy"] },
            { username: "glitch.mode", meaning: "A digital error as a personality — the cool of the unexpected and broken.", tags: ["digital", "unexpected", "glitch"] },
            { username: "stealth.rx", meaning: "Invisible + a prescription — cool that treats problems quietly.", tags: ["invisible", "solution", "quiet"] },
            { username: "stark.frequency", meaning: "Sharp/bare + a wavelength — broadcasting cool on an exclusive channel.", tags: ["sharp", "exclusive", "broadcasting"] },
            { username: "kinetic.wave", meaning: "Energy in motion + a wave form — stylish, active, unstoppable.", tags: ["energy", "motion", "wave"] },
            { username: "phantom.xo", meaning: "Ghost-like + affection — the most mysterious cool username formula.", tags: ["ghost", "mystery", "affection"] },
            { username: "zero.gravity.x", meaning: "Physics defying + modern suffix — effortlessly above everything.", tags: ["physics", "effortless", "above"] },
            { username: "prism.lad", meaning: "Light-splitting optical element + casual identifier — cool and scientific.", tags: ["optics", "casual", "scientific"] },
            { username: "dusk.operative", meaning: "Evening + someone who works in the field — cool action-movie energy.", tags: ["evening", "action", "operative"] },
            { username: "lucid.surge", meaning: "Clear consciousness + a rush of power — cool with mental clarity.", tags: ["clarity", "power", "mental"] },
            { username: "signal.lost.x", meaning: "Disconnected + modern suffix — the cool of not being reachable.", tags: ["disconnected", "modern", "selective"] },
            { username: "axiom.boy", meaning: "A self-evident truth + youth — the cool of absolute certainty.", tags: ["certainty", "truth", "confident"] },
            { username: "rogue.signal", meaning: "Operating outside authority + transmitting — cool rebel with reach.", tags: ["rebel", "transmitting", "reach"] },
        ],
    },

    // 4. Unique
    {
        id: "unique",
        label: "Unique",
        emoji: "✦",
        description: "Unique username for Instagram for boy — rare, memorable & one-of-a-kind",
        usernames: [
            { username: "sonder.boy", meaning: "Sonder: realizing every stranger has a complex life. Deeply thoughtful unique username.", tags: ["philosophical", "empathetic", "rare word"] },
            { username: "hiraeth.x", meaning: "Welsh word for longing for a home that may not exist. Rare, poetic, untranslatable.", tags: ["welsh", "untranslatable", "poetic"] },
            { username: "vellichor", meaning: "The strange wistfulness of used bookshops. One of the internet's most beautiful invented words.", tags: ["books", "wistful", "invented word"] },
            { username: "zephyr.lad", meaning: "A gentle west wind — rare meteorological word used as a personality descriptor.", tags: ["wind", "rare", "meteorological"] },
            { username: "quasar.boy", meaning: "The brightest objects in the universe — astronomical scale applied to identity.", tags: ["astronomy", "scale", "bright"] },
            { username: "liminal.space.x", meaning: "Threshold states, transitional zones — for someone always between things.", tags: ["transitional", "between", "threshold"] },
            { username: "petrichor.lad", meaning: "The smell of rain on dry earth — one of the most beautiful English words.", tags: ["rain", "beautiful word", "sensory"] },
            { username: "kairos.boy", meaning: "Kairos is Greek for the right or opportune moment — rare and meaningful.", tags: ["greek", "timing", "opportunity"] },
            { username: "lucent.shade", meaning: "Giving off light + shadow — the paradox of being both luminous and dark.", tags: ["paradox", "light", "shadow"] },
            { username: "tessera.x", meaning: "A small tile in a mosaic — part of something larger than yourself.", tags: ["mosaic", "symbolic", "part of whole"] },
            { username: "ephemeron", meaning: "Something that exists for only a day — a rare word about beautiful transience.", tags: ["transience", "rare", "beautiful"] },
            { username: "bathysphere", meaning: "A deep-sea vessel — for someone who explores profound depths of thought.", tags: ["deep", "explorer", "profound"] },
            { username: "solastalgia.x", meaning: "Grief caused by environmental change — rare, meaningful, politically conscious.", tags: ["rare", "meaningful", "conscious"] },
            { username: "noctilucent", meaning: "Glowing in the dark — said of high-altitude clouds. Rare, luminous, beautiful.", tags: ["glowing", "night", "rare word"] },
            { username: "psithurism", meaning: "The sound of wind through trees — an obscure English word for a specific beauty.", tags: ["obscure word", "nature", "sound"] },
            { username: "eigengrau.x", meaning: "The dark grey color seen in complete darkness — the most unique username concept.", tags: ["german", "color theory", "unique"] },
            { username: "aphelion.boy", meaning: "The point when a planet is farthest from the sun — astronomical and meaningful.", tags: ["astronomy", "distant", "orbital"] },
            { username: "syzygy.lad", meaning: "The alignment of three celestial bodies — rare astronomical term, striking username.", tags: ["astronomy", "alignment", "rare"] },
        ],
    },

    // 5. Indian / Punjabi / Desi
    {
        id: "indian",
        label: "Indian & Desi",
        emoji: "🇮🇳",
        description: "Indian & Punjabi username for Instagram for boy — desi, stylish & proud",
        usernames: [
            { username: "arjun.voltage", meaning: "Classic Indian name + electric energy — desi identity with modern power.", tags: ["indian name", "modern", "energy"] },
            { username: "desi.monarch", meaning: "South Asian identity + royalty — proudly Indian, naturally powerful.", tags: ["desi", "proud", "royal"] },
            { username: "pind.ka.sher", meaning: "Village lion in Punjabi — celebrating rural roots with fierce pride.", tags: ["punjabi", "rural pride", "fierce"] },
            { username: "yaar.mode", meaning: "Yaar means friend in Punjabi/Hindi — relatable, warm, authentically desi.", tags: ["punjabi", "friendly", "relatable"] },
            { username: "khiladi.x", meaning: "Khiladi means player/athlete in Hindi — fun, sporty, culturally specific.", tags: ["hindi", "sporty", "player"] },
            { username: "jatt.frequency", meaning: "Jatt is a Punjabi cultural identity + broadcasting on own wavelength.", tags: ["punjabi", "jatt", "cultural"] },
            { username: "punjab.da.putt", meaning: "Son of Punjab — direct cultural identity statement, deeply rooted.", tags: ["punjabi", "roots", "identity"] },
            { username: "sherni.ka.bhai", meaning: "Lioness's brother — Punjabi cultural pride with sibling energy.", tags: ["punjabi", "family", "pride"] },
            { username: "dilli.wala.boy", meaning: "Delhi boy — regional identity as a username, specific and proud.", tags: ["delhi", "regional", "proud"] },
            { username: "chai.pe.charcha", meaning: "Discussion over chai — the most Indian concept, culturally authentic.", tags: ["chai", "discussion", "authentic"] },
            { username: "kabir.frequency", meaning: "Named after the great Indian poet + transmitting his wavelength.", tags: ["poet", "cultural", "frequency"] },
            { username: "vikram.mode", meaning: "Vikram means brave/valor in Sanskrit — on mode means actively being brave.", tags: ["sanskrit", "brave", "active"] },
            { username: "zinda.dili", meaning: "Zinda means alive, dili means heart — a spirited, vibrant Urdu username.", tags: ["urdu", "alive", "spirited"] },
            { username: "masala.flux", meaning: "The spice blend + constant change — desi aesthetic meets modern energy.", tags: ["desi", "spice", "modern"] },
            { username: "bollywood.boy.x", meaning: "Cultural industry + identity — proudly referencing Indian cinema.", tags: ["bollywood", "cinema", "proud"] },
            { username: "rajput.rise", meaning: "Historical warrior clan + rising — cultural heritage as a power statement.", tags: ["rajput", "warrior", "historical"] },
            { username: "iyer.intellect", meaning: "South Indian identity + intelligence — celebrating Brahmin cultural roots.", tags: ["south indian", "intellectual", "cultural"] },
            { username: "desi.frequency", meaning: "South Asian identity on its own broadcast — modern, proud, original.", tags: ["desi", "broadcast", "modern"] },
        ],
    },

    // 6. Bad Boy / Savage
    {
        id: "badboy",
        label: "Bad Boy",
        emoji: "🖤",
        description: "Bad boy usernames for Instagram — dark, savage & dangerous energy",
        usernames: [
            { username: "vile.virtue", meaning: "Corrupt but principled — the paradox of the bad boy with a code.", tags: ["paradox", "principled", "dark"] },
            { username: "sin.serif", meaning: "Moral transgression + typography reference — bad boy with aesthetic taste.", tags: ["sin", "aesthetic", "typography"] },
            { username: "reckless.by.choice", meaning: "Not reckless by accident — deliberately wild. Intentional bad boy energy.", tags: ["intentional", "wild", "choice"] },
            { username: "hex.on.you", meaning: "A spell cast on you — dark, flirtatious, and slightly dangerous.", tags: ["dark", "flirtatious", "spell"] },
            { username: "fallen.grace", meaning: "Something noble that chose to fall — the classic bad boy origin story.", tags: ["fallen", "origin", "noble"] },
            { username: "chaos.contractor", meaning: "Someone professionally hired to create disorder — dark humor bad boy.", tags: ["chaos", "professional", "dark humor"] },
            { username: "cruel.summer.x", meaning: "Beauty combined with harshness — bad boy summer energy.", tags: ["beautiful", "harsh", "summer"] },
            { username: "villain.origin.x", meaning: "The beginning of the antagonist's story — embracing the villain arc.", tags: ["villain", "origin", "arc"] },
            { username: "devil.adjacent", meaning: "Not fully devil — just close enough. Dark with plausible deniability.", tags: ["dark", "denial", "close"] },
            { username: "bad.karma.boy", meaning: "He IS the consequence — bad energy personified as an identity.", tags: ["karma", "consequence", "energy"] },
            { username: "smoke.and.damage", meaning: "What he leaves behind — atmospheric bad boy imagery.", tags: ["aftermath", "smoke", "imagery"] },
            { username: "cursed.by.design", meaning: "Not cursed by accident — built that way intentionally.", tags: ["cursed", "intentional", "built"] },
            { username: "thorned.halo", meaning: "Holy symbol made painful — bad boy who was once good. Fallen angel.", tags: ["fallen angel", "holy", "painful"] },
            { username: "black.market.x", meaning: "Operating outside official channels — bad boy economics as identity.", tags: ["underground", "unofficial", "bad boy"] },
            { username: "delete.the.good", meaning: "Actively removing virtue — commitment to the bad boy persona.", tags: ["removing virtue", "committed", "dark"] },
            { username: "bone.cold.signal", meaning: "Absolutely freezing transmission — the coldest bad boy energy possible.", tags: ["cold", "freezing", "signal"] },
            { username: "corruption.draft", meaning: "Moral corruption still being written — bad boy who's not done yet.", tags: ["corruption", "forming", "ongoing"] },
            { username: "menace.with.style", meaning: "A threat, but a fashionable one — bad boy who cares about aesthetics.", tags: ["menace", "fashionable", "style"] },
        ],
    },

    // 7. Professional / Royal / Classy
    {
        id: "professional",
        label: "Professional & Royal",
        emoji: "👔",
        description: "Professional & royal username for Instagram for boy — classy, smart & authoritative",
        usernames: [
            { username: "cipher.executive", meaning: "Code + leadership role — a username that signals intelligence and authority.", tags: ["intelligent", "leader", "authority"] },
            { username: "forte.advisory", meaning: "Forte means strength in music + advisory role — powerful and consultative.", tags: ["strength", "advisory", "musical"] },
            { username: "sterling.protocol", meaning: "Sterling means excellent quality + a system of rules — premium professionalism.", tags: ["quality", "system", "premium"] },
            { username: "meridian.ceo", meaning: "Highest point + CEO — a title claim that sounds both earned and aspirational.", tags: ["peak", "ceo", "aspirational"] },
            { username: "lexicon.boy", meaning: "A vocabulary or dictionary — for the man who commands language and knowledge.", tags: ["language", "knowledge", "command"] },
            { username: "boardroom.rogue", meaning: "Professional setting + non-conformist — disrupting from within.", tags: ["disruption", "professional", "non-conformist"] },
            { username: "noble.frequency", meaning: "Aristocratic quality + a broadcast wavelength — class on every channel.", tags: ["aristocratic", "class", "broadcast"] },
            { username: "imperial.draft", meaning: "Empire-level + still forming — royal authority in development.", tags: ["royal", "forming", "empire"] },
            { username: "sigma.standard", meaning: "The sigma male internet concept + setting the standard.", tags: ["sigma", "standard", "independent"] },
            { username: "silent.magnate", meaning: "A powerful business person who doesn't need to announce it.", tags: ["business", "powerful", "silent"] },
            { username: "aurum.lad", meaning: "Aurum is Latin for gold — literally golden boy with classical education.", tags: ["latin", "gold", "classical"] },
            { username: "apex.strategist", meaning: "Top of the hierarchy + someone who thinks in systems and moves.", tags: ["apex", "strategy", "systems"] },
            { username: "cardinal.mode", meaning: "Fundamental/primary + active state — operating at the most important level.", tags: ["fundamental", "active", "important"] },
            { username: "regency.boy", meaning: "Period of sophisticated governance + youth — classy historical reference.", tags: ["historical", "classy", "governance"] },
            { username: "opus.executive", meaning: "A major work + a title — someone building something important.", tags: ["work", "building", "important"] },
            { username: "patrician.x", meaning: "A member of the noble class in Rome — classical, elite, understated.", tags: ["roman", "noble", "elite"] },
            { username: "consul.mode", meaning: "Roman chief magistrate + active state — authority and leadership.", tags: ["roman", "authority", "leadership"] },
            { username: "vanguard.lad", meaning: "The foremost position in an army or movement — leadership through action.", tags: ["leader", "forefront", "movement"] },
        ],
    },

    // 8. English / Poetic / Literary
    {
        id: "english",
        label: "English & Poetic",
        emoji: "📖",
        description: "English username for Instagram for boy — literary, poetic & sophisticated",
        usernames: [
            { username: "the.unfinished.man", meaning: "Still being written — a literary username that acknowledges incompleteness as strength.", tags: ["literary", "incomplete", "honest"] },
            { username: "verso.boy", meaning: "Verso is the left page of a book, or the back of a coin — literary, specific.", tags: ["literary", "book", "specific"] },
            { username: "ellipsis.lad", meaning: "The punctuation mark meaning 'more follows' — there's always more to him.", tags: ["punctuation", "more follows", "literary"] },
            { username: "stanza.x", meaning: "A verse unit in a poem — for the boy who sees life in poetic structure.", tags: ["poetry", "structure", "verse"] },
            { username: "marginalia.boy", meaning: "Notes written in book margins — the thoughts that don't fit the main text.", tags: ["books", "marginal", "thoughtful"] },
            { username: "penultimate.x", meaning: "Second to last — the most interesting position, just before the climax.", tags: ["position", "interesting", "penultimate"] },
            { username: "caesura.lad", meaning: "A pause in the middle of a line of poetry — the significant pause.", tags: ["poetry", "pause", "significant"] },
            { username: "folio.boy", meaning: "A large format book page — literary, aged, and substantial.", tags: ["book", "substantial", "literary"] },
            { username: "coda.signal", meaning: "The concluding passage of a piece of music — the final statement.", tags: ["music", "conclusion", "final"] },
            { username: "palimpsest.x", meaning: "A manuscript overwritten but with traces of the original — layers of identity.", tags: ["layers", "history", "identity"] },
            { username: "deus.ex.mode", meaning: "Deus ex machina + active mode — the unexpected solution that arrives.", tags: ["latin", "solution", "unexpected"] },
            { username: "catharsis.boy", meaning: "The emotional release after tragedy — someone who's been through things.", tags: ["release", "tragedy", "emotional"] },
            { username: "interlude.x", meaning: "A pause between acts — for the boy who exists between big moments.", tags: ["pause", "between", "moments"] },
            { username: "leitmotif.lad", meaning: "A recurring musical theme representing a character — you're the theme.", tags: ["music", "recurring", "theme"] },
            { username: "sylvan.boy", meaning: "Sylvan means of the forest — literary, classical, and deeply rooted in nature.", tags: ["forest", "classical", "nature"] },
            { username: "the.lacuna", meaning: "A missing portion, a gap — identity built around what's absent.", tags: ["absence", "gap", "identity"] },
            { username: "requiem.soft", meaning: "A mass for the dead + softness — unexpected gentleness with darkness.", tags: ["dark", "gentle", "mass"] },
            { username: "sonnet.lad", meaning: "A 14-line poem with a specific structure — classic literary form as identity.", tags: ["poetry", "classic", "structured"] },
        ],
    },

    // 9. Short & Punchy
    {
        id: "short",
        label: "Short & Punchy",
        emoji: "⚡",
        description: "Short Instagram username for boy — minimal, memorable & available",
        usernames: [
            { username: "ryx", meaning: "3-letter invented word — abstract, short, likely available, completely unique.", tags: ["3-letter", "abstract", "available"] },
            { username: "kael.x", meaning: "Kael is a name meaning 'slender' in Gaelic — short, strong, easy to type.", tags: ["gaelic", "short", "strong"] },
            { username: "vex.lad", meaning: "Vex means to annoy or perplex — short verb as identity, slightly antagonistic.", tags: ["verb", "short", "antagonistic"] },
            { username: "drax", meaning: "4-letter invented word — powerful sound, short, completely original.", tags: ["invented", "4-letter", "powerful"] },
            { username: "zyro.x", meaning: "Stylized zero — short, modern, and visually distinctive.", tags: ["stylized", "modern", "distinctive"] },
            { username: "arc.boy", meaning: "An arc is a curved path or electrical discharge — short, directional.", tags: ["path", "electrical", "short"] },
            { username: "nox.lad", meaning: "Nox is Latin for night — 3 letters, dark, classical.", tags: ["latin", "night", "classical"] },
            { username: "flux.x", meaning: "Flux means constant change — short, meaningful, perpetually current.", tags: ["change", "short", "meaningful"] },
            { username: "ion.boy", meaning: "An ion is a charged particle — short, scientific, energetic.", tags: ["science", "charged", "short"] },
            { username: "axe.mode", meaning: "A cutting tool + active state — short, sharp, decisive.", tags: ["sharp", "decisive", "short"] },
            { username: "neo.x", meaning: "Neo means new in Greek — short, cinematic, classic (Matrix), fresh.", tags: ["greek", "cinematic", "new"] },
            { username: "lux.boy", meaning: "Lux is Latin for light — minimal, luminous, classy short username.", tags: ["latin", "light", "minimal"] },
            { username: "oryx", meaning: "An oryx is a powerful African antelope — 4 letters, animalistic, strong.", tags: ["animal", "strong", "4-letter"] },
            { username: "hex.lad", meaning: "A hex is a spell or a six-sided shape — short, dual meaning.", tags: ["dual meaning", "short", "spell"] },
            { username: "grit.x", meaning: "Grit means determination and coarse texture — short, meaningful, tough.", tags: ["determination", "tough", "short"] },
            { username: "kilo.boy", meaning: "A unit of measurement — short, systematic, precise.", tags: ["measurement", "precise", "systematic"] },
        ],
    },
];

// ─── Tips ─────────────────────────────────────────────────────────────────────
export const tips: TipCardProps[] = [
    { icon: "📏", title: "Under 20 Characters Wins", desc: "Instagram allows 30 characters, but sub-20 handles display fully in notifications and comment sections without being cut off. Shorter = more memorable." },
    { icon: "🔤", title: "Lowercase Looks Cleaner", desc: "All-lowercase usernames are easier to read, faster to type on mobile, and look more modern than mixed case. 'apex.rogue' reads better than 'Apex_Rogue'." },
    { icon: "✦", title: "Dots Over Underscores", desc: "Dots (flux.mode) are cleaner than underscores (flux_mode) on mobile keyboards. They also look more intentional and less like a default placeholder." },
    { icon: "🔄", title: "Generate 15 Before Deciding", desc: "The first username you love is usually taken. Come up with 15+ options across different styles before checking availability — this prevents falling in love with a single handle too early." },
    { icon: "🌍", title: "Reserve Cross-Platform", desc: "Check Twitter, TikTok, YouTube, and LinkedIn simultaneously. Building a consistent handle across all platforms makes you easier to find, tag, and remember." },
    { icon: "🎯", title: "Signal Your Niche Subtly", desc: "If you create content around a specific interest — gaming, fitness, music, business — weave a subtle signal into your username. It drives organic discovery from interested followers." },
    { icon: "🚫", title: "Avoid Numbers Unless Meaningful", desc: "Random numbers (ajay_1234, boy_007 unless you mean Bond) look like backup accounts. If you must use a number, make it meaningful — a year, a jersey number, a symbolic value." },
    { icon: "💎", title: "Choose Timeless Over Trendy", desc: "Avoid usernames built on current slang or memes. What's cool this year reads cringy in two. Rare words, meaningful concepts, and strong aesthetic combinations stay fresh indefinitely." },
];

// ─── FAQs ─────────────────────────────────────────────────────────────────────
export const faqs: FaqItem[] = [
    {
        q: "What are the best Instagram usernames for boys in 2025?",
        a: "The best Instagram usernames for boys in 2025 depend on the personality being projected. For attitude: venom.monarch, zero.remorse, uncrowned.king. For aesthetic: obsidian.drift, ashen.reverie, noctis.serif. For cool/stylish: neon.protocol, flux.mode, rogue.signal. For unique: sonder.boy, petrichor.lad, eigengrau.x. The best username is always the one that feels most authentically like you — not borrowed from someone else's list.",
    },
    {
        q: "What is a good attitude username for Instagram for boys?",
        a: "Great attitude usernames for Instagram for boys use contrast, power words, or direct statements: venom.monarch (dangerous royalty), zero.remorse (no apologies), wolf.without.pack (lone independence), throne.of.one (solo empire). The best attitude usernames avoid generic aggression and instead use specific, evocative combinations that communicate attitude through personality — not just violence or bravado.",
    },
    {
        q: "What are cool Instagram usernames for boys?",
        a: "Cool Instagram usernames for boys include: neon.protocol, flux.mode, chrome.standard, phantom.xo, midnight.flux, rogue.signal, zero.gravity.x, kinetic.wave. Cool usernames for boys tend to use tech/science words, urban energy, motion, and modern minimalism. Avoid anything that tries too hard — the coolest usernames feel effortless, not constructed.",
    },
    {
        q: "What are stylish attitude usernames for Instagram for Indian boys?",
        a: "Best stylish attitude usernames for Instagram for Indian boys blend cultural identity with modern cool: desi.monarch, pind.ka.sher, arjun.voltage, jatt.frequency, zinda.dili, kabir.frequency, vikram.mode, rajput.rise. These work because they project cultural pride authentically — not as a costume but as a genuine identity marker.",
    },
    {
        q: "What is a unique username for Instagram for boys?",
        a: "Truly unique Instagram usernames for boys use rare words that most people don't know: sonder (realizing others have complex lives), petrichor (smell of rain on earth), hiraeth (Welsh: longing for a home that may not exist), vellichor (wistfulness of used bookshops), eigengrau (dark grey seen in complete darkness). These create usernames that are conversation-starters in their own right.",
    },
    {
        q: "How do I make my Instagram username look stylish as a boy?",
        a: "For a stylish Instagram username as a boy: (1) Use a rare or evocative word as the base. (2) Pair it with a modern noun — mode, signal, protocol, frequency, draft, flux. (3) Use a dot separator, not underscore. (4) Keep it under 18 characters. (5) Avoid numbers unless meaningful. (6) Test how it reads when typed quickly — stylish usernames flow off the fingers.",
    },
    {
        q: "What are professional usernames for Instagram for boys?",
        a: "Professional Instagram usernames for boys use authoritative vocabulary: meridian.ceo, apex.strategist, silent.magnate, sterling.protocol, noble.frequency, sigma.standard, vanguard.lad. Professional usernames signal credibility before anyone reads your bio. They work especially well for entrepreneurship, business, finance, and career-focused Instagram accounts.",
    },
    {
        q: "Can I use a single word as my Instagram username?",
        a: "Single-word Instagram usernames for boys are among the most prestigious (and hardest to get). Words like 'flux', 'lucent', 'phantom', 'apex', 'vanguard' are likely taken by major accounts. Your best strategy: use a rare word that sounds single-word but has a character added (vellichor, noctilucent, psithurism) — these are uncommon enough to be available while feeling like single-word handles.",
    },
];

// ─── SEO content blocks ───────────────────────────────────────────────────────
export const seoBlocks: SeoBlockItem[] = [
    {
        h2: "Instagram Usernames for Boys — The Complete 2025 Guide",
        body: "Choosing the right <strong style='color:#67e8f9'>Instagram username for boys</strong> in 2025 requires balancing identity, availability, and long-term brand-building. Unlike girls' username trends which often skew aesthetic and soft, the most sought-after <strong style='color:#67e8f9'>Instagram usernames for boys</strong> span a broader range: from dark aesthetic and attitude to intellectual unique words, cultural pride, and professional authority.",
    },
    {
        h2: "Best Username for Instagram for Boys — By Profile Type",
        body: [
            "<strong style='color:#67e8f9'>Attitude & King energy profiles</strong> → venom.monarch, zero.remorse, uncrowned.king, throne.of.one — projects power before a single post is seen",
            "<strong style='color:#67e8f9'>Aesthetic & creative profiles</strong> → obsidian.drift, ashen.reverie, entropy.bloom — signals visual intentionality and artistic depth",
            "<strong style='color:#67e8f9'>Cool & lifestyle profiles</strong> → neon.protocol, flux.mode, rogue.signal — modern, energetic, always relevant",
            "<strong style='color:#67e8f9'>Intellectual & unique profiles</strong> → sonder.boy, petrichor.lad, eigengrau.x — creates curiosity and signals depth",
            "<strong style='color:#67e8f9'>Indian & Punjabi identity profiles</strong> → desi.monarch, jatt.frequency, zinda.dili — cultural pride as personal brand",
            "<strong style='color:#67e8f9'>Professional & business profiles</strong> → apex.strategist, silent.magnate, vanguard.lad — authority from the username itself",
        ],
    },
    {
        h2: "Attitude Username for Instagram for Boy — Why It Works",
        body: "An <strong style='color:#67e8f9'>attitude username for Instagram for boy</strong> is the most searched subcategory because it does more work than any other style. It filters followers (attitude usernames attract people who resonate with that energy and repel those who don't), it sets the tone for every piece of content before it's seen, and it creates a consistent identity across comments, DMs, and tags. The best <strong style='color:#67e8f9'>attitude usernames for Instagram for boys</strong> use contrast — dangerous + refined, silent + powerful, single + sovereign — because contradiction is more memorable than straight aggression.",
    },
    {
        h2: "Stylish Username for Instagram for Indian Boys — Cultural Identity as Personal Brand",
        body: "The growing search volume for <strong style='color:#67e8f9'>stylish attitude usernames for Instagram for Indian boys</strong> reflects a wider cultural shift: South Asian boys are increasingly building digital identities that are proudly specific rather than culturally neutral. Usernames like desi.monarch, jatt.frequency, or kabir.frequency work because they're culturally specific in a way that generic English usernames can never be. They signal community, heritage, and self-awareness — and they're almost always more available than English equivalents because fewer people think to combine cultural vocabulary with modern Instagram username conventions.",
    },
];

// ─── Related pages ────────────────────────────────────────────────────────────
export const relatedPages: RelatedPageItem[] = [
    { href: "/usernames/instagram-username-for-girls", title: "Username for Girls", emoji: "👸", description: "Aesthetic, cute & attitude usernames", },
    { href: "/bios/instagram-bio-for-boys-attitude", title: "Attitude Bio for Boys", emoji: "👑", description: "Savage, king & boss attitude bios", },
    { href: "/bios/instagram-stylish-bio", title: "Stylish Instagram Bio", emoji: "✨", description: "500+ stylish bios + font generator", },
    { href: "/dp/instagram-dp-for-girls", title: "Girls DP for Instagram", emoji: "📸", description: "Stylish & cool profile picture ideas", },
    { href: "/captions/instagram-captions-for-girls", title: "Instagram Captions", emoji: "📝", description: "500+ captions for every mood", },
    { href: "/dp/best-dp-for-instagram-for-girls", title: "Best Instagram DP", emoji: "🌟", description: "Complete DP guide all styles", },
];