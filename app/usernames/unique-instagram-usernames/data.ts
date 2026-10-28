import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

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

export const rawCategories: UsernameCategory[] = [
  {
    id: "girls",
    label: "Unique Girls Handles",
    emoji: "🌸",
    description:
      "Find 360+ rare unique username for Instagram ideas. Copy untranslatable words, celestial handles, and aesthetic unique usernames for Instagram for girls in 1 tap.",
    usernames: [
      {
        username: "petrichor.she",
        meaning:
          "Rain-on-dry-earth scent + feminine identity — rare and poetic unique username for instagram.",
        tags: ["girls"],
      },
      {
        username: "lune.ember",
        meaning: "Moonlight glow with a warm edge — dreamy unique instagram username.",
        tags: ["dreamy", "warm", "unique"],
      },
      {
        username: "silk.noir",
        meaning: "Soft luxury meets dark mystery — elegant yet uncommon handle.",
        tags: ["luxury", "mystery", "girl"],
      },
      {
        username: "daisy.myth",
        meaning: "Everyday flower paired with legend — memorable and distinctive.",
        tags: ["floral", "mythic", "unique"],
      },
      {
        username: "meraki.rose",
        meaning: "Doing something with soul, creativity, and love — unique username for instagram.",
        tags: ["soulful", "creative", "girl"],
      },
      {
        username: "ever.afterglow",
        meaning: "Fairytale finish with a luminous twist — charming and rare.",
        tags: ["fairytale", "glow", "unique"],
      },
      {
        username: "serene.splinter",
        meaning: "Calm energy with unexpected edge — soft yet strong.",
        tags: ["calm", "edge", "distinct"],
      },
      {
        username: "velvet.dreams",
        meaning: "Luxurious texture with a hazy imagination — uncommon and beautiful.",
        tags: ["luxury", "dreamy", "girl"],
      },
      {
        username: "aurora.solace",
        meaning: "Northern lights warmth meeting peaceful stillness.",
        tags: ["aurora", "peace", "girl"],
      },
      {
        username: "ophelia.dusk",
        meaning: "Literary classic paired with twilight shades.",
        tags: ["literary", "twilight", "girl"],
      },
      {
        username: "celeste.muse",
        meaning: "Heavenly inspiration for creative creators.",
        tags: ["celestial", "muse", "girl"],
      },
      {
        username: "mariposa.glow",
        meaning: "Spanish butterfly symbolism with vibrant radiance.",
        tags: ["butterfly", "spanish", "girl"],
      },
      {
        username: "solstice.siren",
        meaning: "The longest summer day captured in female grace.",
        tags: ["solstice", "siren", "summer"],
      },
      {
        username: "meraki.muse.x",
        meaning: "Doing everything with pure soul, creativity, and love.",
        tags: ["meraki", "soul", "muse"],
      },
      {
        username: "aurora.aether",
        meaning: "Northern lights floating on pure upper skies.",
        tags: ["aurora", "aether", "celestial"],
      },
      {
        username: "velvet.verve",
        meaning: "Lush rich texture vibrating with lively energy.",
        tags: ["velvet", "verve", "energy"],
      },
      {
        username: "lunar.lacework",
        meaning: "Intricate spiderwebs of moonlight on cold stone.",
        tags: ["lunar", "lacework", "moon"],
      },
      {
        username: "petrichor.petal",
        meaning: "The earthy scent of rain on delicate blossoms.",
        tags: ["petrichor", "rain", "petal"],
      },
      {
        username: "seraphic.glow.she",
        meaning: "Angelic purity radiating a warm golden light.",
        tags: ["seraphic", "angel", "glow"],
      },
      {
        username: "elysian.echo",
        meaning: "Heavenly sounds reverberating through sacred groves.",
        tags: ["elysian", "echo", "heavenly"],
      },
      {
        username: "halcyon.hearts",
        meaning: "Tranquil, golden, and carefree ocean memories.",
        tags: ["halcyon", "calm", "nostalgia"],
      },
      {
        username: "opaline.oracle",
        meaning: "Shifting pastel fires foretelling peaceful times.",
        tags: ["opaline", "oracle", "pastel"],
      },
      {
        username: "chrysalis.chic",
        meaning: "The transitional beauty before complete blooming.",
        tags: ["chrysalis", "bloom", "transform"],
      },
      {
        username: "luminary.lass",
        meaning: "A guiding light inspiring those who follow.",
        tags: ["luminary", "guide", "light"],
      },
      {
        username: "zephyr.zest",
        meaning: "A fresh gentle west breeze carrying joy.",
        tags: ["zephyr", "breeze", "joy"],
      },
      {
        username: "nepenthe.noir",
        meaning: "The mythical potion of complete sorrow-forgetting.",
        tags: ["nepenthe", "sorrow", "peace"],
      },
      {
        username: "sonder.sister",
        meaning: "Realizing everyone has a story as deep as yours.",
        tags: ["sonder", "empathy", "sister"],
      },
      {
        username: "ataraxia.aura",
        meaning: "Untroubled, tranquil, peaceful state of mind.",
        tags: ["ataraxia", "peace", "stoic"],
      },
      {
        username: "eudaimonia.she",
        meaning: "The highest state of human flourishing and joy.",
        tags: ["eudaimonia", "flourish", "joy"],
      },
      {
        username: "saudade.sweet",
        meaning: "A bittersweet longing for something beautiful.",
        tags: ["saudade", "longing", "beauty"],
      },
      {
        username: "komorebi.kiss",
        meaning: "Sunlight filtering through swaying green leaves.",
        tags: ["komorebi", "sunlight", "trees"],
      },
      {
        username: "selcouth.spirit",
        meaning: "Unfamiliar, rare, strange, yet wonderful.",
        tags: ["selcouth", "rare", "wonderful"],
      },
      {
        username: "vellichor.vibes",
        meaning: "The nostalgic romantic smell of old bookshops.",
        tags: ["vellichor", "books", "vintage"],
      },
      {
        username: "hanyauku.her",
        meaning: "Walking on tiptoes across warm desert sand.",
        tags: ["hanyauku", "desert", "travel"],
      },
      {
        username: "yugen.young",
        meaning: "A profound, mysterious sense of the universe.",
        tags: ["yugen", "mystery", "japan"],
      },
      {
        username: "wabi.sabi.she",
        meaning: "Finding deep beauty in natural imperfections.",
        tags: ["wabisabi", "zen", "nature"],
      },
      {
        username: "nacreous.night",
        meaning: "Mother-of-pearl clouds glowing high in the dark.",
        tags: ["nacreous", "clouds", "pearl"],
      },
      {
        username: "coruscant.core",
        meaning: "Flashing like diamonds under direct spotlight.",
        tags: ["coruscant", "glitter", "diamonds"],
      },
      {
        username: "sempiternal.soul",
        meaning: "Everlasting and eternal through endless ages.",
        tags: ["sempiternal", "eternal", "soul"],
      },
      {
        username: "luculent.lady",
        meaning: "Shining with unmistakable intellectual clarity.",
        tags: ["luculent", "clear", "shining"],
      },
      {
        username: "effulgent.eve",
        meaning: "Radiant splendor illuminating the evening dusk.",
        tags: ["effulgent", "splendor", "radiant"],
      },
      {
        username: "mellifluous.miss",
        meaning: "A voice smooth and sweet as flowing honey.",
        tags: ["mellifluous", "honey", "sweet"],
      },
      {
        username: "susurrus.song",
        meaning: "The gentle rustling of whispering wind.",
        tags: ["susurrus", "whisper", "wind"],
      },
      {
        username: "apricity.angel",
        meaning: "The warm comforting heat of the winter sun.",
        tags: ["apricity", "winter", "sun"],
      },
      {
        username: "clinquant.clara",
        meaning: "Glittering with gold leaf and metallic threads.",
        tags: ["clinquant", "gold", "glitter"],
      },
      {
        username: "diaphanous.dove",
        meaning: "Delicate, light, and almost translucent.",
        tags: ["diaphanous", "dove", "delicate"],
      },
      {
        username: "eunoia.elite",
        meaning: "Beautiful thinking and a well-intentioned mind.",
        tags: ["eunoia", "mindset", "kindness"],
      },
      {
        username: "astral.ophelia",
        meaning: "Celestial star wanderer with poetic grace.",
        tags: ["astral", "ophelia", "celestial"],
      },
      {
        username: "solaris.muse",
        meaning: "Sun goddess inspiring warmth and creativity.",
        tags: ["solaris", "muse", "sun"],
      },
      {
        username: "valeria.solace",
        meaning: "Bravery and health found in quiet moments.",
        tags: ["valeria", "solace", "bravery"],
      },
      {
        username: "thalassa.pearl",
        meaning: "Ancient primordial sea spirit guarding pearls.",
        tags: ["thalassa", "sea", "pearl"],
      },
      {
        username: "lyra.nocturne",
        meaning: "Celestial constellation playing nighttime music.",
        tags: ["lyra", "constellation", "music"],
      },
      {
        username: "maris.aurora",
        meaning: "Morning star gleaming over ocean tides.",
        tags: ["maris", "aurora", "ocean"],
      },
      {
        username: "aurelia.sonnet",
        meaning: "Golden girl immortalized in classical verses.",
        tags: ["aurelia", "golden", "sonnet"],
      },
      {
        username: "calista.reverie",
        meaning: "Most beautiful daydream resting in sunshine.",
        tags: ["calista", "reverie", "beauty"],
      },
      {
        username: "sylvia.whispers",
        meaning: "Forest nymph speaking secrets to the wind.",
        tags: ["sylvia", "whispers", "forest"],
      },
      {
        username: "dione.celeste",
        meaning: "Divine queen shining in starry orbits.",
        tags: ["dione", "celeste", "divine"],
      },
      {
        username: "helena.parchment",
        meaning: "Radiant light preserved on antique manuscripts.",
        tags: ["helena", "parchment", "light"],
      },
      {
        username: "freya.solitude",
        meaning: "Goddess of love finding joy in self-reliance.",
        tags: ["freya", "solitude", "goddess"],
      },
      {
        username: "isla.nocturne",
        meaning: "Island girl stargazing under velvet skies.",
        tags: ["isla", "island", "stars"],
      },
      {
        username: "cressida.glow",
        meaning: "Golden mythical presence glowing with hope.",
        tags: ["cressida", "glow", "myth"],
      },
      {
        username: "mirabelle.drift",
        meaning: "Wonderful plum blossom drifting on breezes.",
        tags: ["mirabelle", "drift", "blossom"],
      },
      {
        username: "selene.mariposa",
        meaning: "Moon goddess taking the form of a silver butterfly.",
        tags: ["selene", "mariposa", "moon"],
      },
      {
        username: "viona.serenade",
        meaning: "Violet spring melody played at twilight.",
        tags: ["viona", "serenade", "violet"],
      },
      {
        username: "elara.stardust",
        meaning: "Moon of Jupiter composed of cosmic stardust.",
        tags: ["elara", "stardust", "jupiter"],
      },
    ],
  },
  {
    id: "boys",
    label: "Unique Boys Handles",
    emoji: "🌙",
    description:
      "Find 360+ rare unique username for Instagram ideas. Copy untranslatable words, celestial handles, and aesthetic unique usernames for Instagram for girls in 1 tap.",
    usernames: [
      {
        username: "neon.warden",
        meaning: "Bright protector energy — strong and unusual unique instagram username.",
        tags: ["boys"],
      },
      {
        username: "echo.carve",
        meaning: "A lasting sound that leaves a mark — bold unique username for instagram.",
        tags: ["lasting", "bold", "boy"],
      },
      {
        username: "atlas.flicker",
        meaning: "World-bearing strength with a fleeting spark — memorable and layered.",
        tags: ["strong", "spark", "unique"],
      },
      {
        username: "rune.vault",
        meaning: "Hidden symbols with secure style — mysterious and uncommon.",
        tags: ["mysterious", "secure", "boy"],
      },
      {
        username: "cinder.sonnet",
        meaning: "Burned remains with poetic structure — edgy and creative.",
        tags: ["poetic", "edgy", "unique"],
      },
      {
        username: "tide.ledger",
        meaning: "Flowing motion with thoughtful notation — unusual and modern.",
        tags: ["flow", "thoughtful", "distinct"],
      },
      {
        username: "steel.dusk",
        meaning: "Hard metal paired with twilight — masculine and memorable.",
        tags: ["strong", "moody", "boy"],
      },
      {
        username: "observant.void",
        meaning: "A quiet watcher in the emptiness — unique and intriguing.",
        tags: ["watchful", "intriguing", "unique"],
      },
      {
        username: "valiant.vortex",
        meaning: "Courageous power spinning through cosmic turbulence.",
        tags: ["courage", "vortex", "boy"],
      },
      {
        username: "zenith.drift",
        meaning: "Highest peak of achievement drifting smoothly.",
        tags: ["peak", "zenith", "boy"],
      },
      {
        username: "iron.phantom",
        meaning: "Unbreakable endurance with untouchable presence.",
        tags: ["iron", "phantom", "boy"],
      },
      {
        username: "apex.wanderer",
        meaning: "Top tier traveler charting uncharted paths.",
        tags: ["apex", "wanderer", "boy"],
      },
      {
        username: "zenith.zealot",
        meaning: "Reaching the absolute pinnacle of dedication.",
        tags: ["zenith", "peak", "dedication"],
      },
      {
        username: "vortex.vanguard",
        meaning: "Leading through chaotic storms without flinching.",
        tags: ["vortex", "storm", "lead"],
      },
      {
        username: "solitary.sentry",
        meaning: "Guarding the outpost through cold midnight hours.",
        tags: ["sentry", "guard", "solitary"],
      },
      {
        username: "titan.tactics",
        meaning: "Colossal strategic planning crushing small moves.",
        tags: ["titan", "strategy", "tactics"],
      },
      {
        username: "apex.artisan",
        meaning: "A master craftsman operating at the highest level.",
        tags: ["apex", "craftsman", "master"],
      },
      {
        username: "iron.iconoclast",
        meaning: "Smashing outdated idols with factual hammers.",
        tags: ["iconoclast", "iron", "rebel"],
      },
      {
        username: "cipher.captain",
        meaning: "Deciphering secret codes of market psychology.",
        tags: ["cipher", "captain", "intellect"],
      },
      {
        username: "dreadnought.drift",
        meaning: "Heavy unshakeable battleship plowing waves.",
        tags: ["dreadnought", "waves", "naval"],
      },
      {
        username: "stealth.strategist",
        meaning: "Plans executed months before rivals notice.",
        tags: ["stealth", "chess", "strategy"],
      },
      {
        username: "phantom.pioneer",
        meaning: "Blazing trails where others claimed was impossible.",
        tags: ["phantom", "pioneer", "trail"],
      },
      {
        username: "bastion.bold",
        meaning: "The unyielding fortress protecting the brotherhood.",
        tags: ["bastion", "fortress", "brotherhood"],
      },
      {
        username: "monolith.mindset",
        meaning: "A mind carved from solid granite bedrock.",
        tags: ["monolith", "granite", "stoic"],
      },
      {
        username: "vanguard.valour",
        meaning: "Bravery on the frontline of human innovation.",
        tags: ["vanguard", "valour", "brave"],
      },
      {
        username: "glacier.grit",
        meaning: "Slow, patient, unstoppable mountain-carving force.",
        tags: ["glacier", "force", "grit"],
      },
      {
        username: "kinetic.king.boy",
        meaning: "Energy in constant purposeful forward motion.",
        tags: ["kinetic", "energy", "motion"],
      },
      {
        username: "obsidian.operator",
        meaning: "Cold black volcanic glass handling secret missions.",
        tags: ["obsidian", "black", "covert"],
      },
      {
        username: "tempest.tactician",
        meaning: "Commanding naval fleets through hurricane winds.",
        tags: ["tempest", "naval", "hurricane"],
      },
      {
        username: "sovereign.scion",
        meaning: "The rightful heir claiming his throne through work.",
        tags: ["sovereign", "scion", "heir"],
      },
      {
        username: "nomad.navigator",
        meaning: "Finding north without instruments in dark oceans.",
        tags: ["nomad", "compass", "navigator"],
      },
      {
        username: "sentinel.strike",
        meaning: "Instant counterstrike when boundaries get tested.",
        tags: ["sentinel", "strike", "defense"],
      },
      {
        username: "warlord.whisper",
        meaning: "Quiet commands that shift empires overnight.",
        tags: ["warlord", "command", "whisper"],
      },
      {
        username: "astral.architect",
        meaning: "Blueprints designed for interplanetary exploration.",
        tags: ["astral", "architect", "future"],
      },
      {
        username: "prime.precursor",
        meaning: "The original catalyst that spawned a movement.",
        tags: ["prime", "catalyst", "movement"],
      },
      {
        username: "ironclad.intellect",
        meaning: "A brain fortified against emotional bias.",
        tags: ["ironclad", "intellect", "logic"],
      },
      {
        username: "hyperion.hustle",
        meaning: "Titan of heavenly light shining through work.",
        tags: ["hyperion", "titan", "light"],
      },
      {
        username: "subzero.sentinel",
        meaning: "Guarding arctic borders in frozen silence.",
        tags: ["subzero", "arctic", "guard"],
      },
      {
        username: "phantom.pulse.boy",
        meaning: "A heartbeat felt across competitive arenas.",
        tags: ["phantom", "pulse", "arena"],
      },
      {
        username: "monarch.mechanic",
        meaning: "Fixing complex engines with royal precision.",
        tags: ["monarch", "precision", "engineer"],
      },
      {
        username: "dusk.dominion",
        meaning: "Territory claimed as the daylight recedes.",
        tags: ["dusk", "dominion", "territory"],
      },
      {
        username: "solitary.sculptor",
        meaning: "Chiseling greatness in private studios.",
        tags: ["sculptor", "art", "private"],
      },
      {
        username: "crusader.code",
        meaning: "Strict code of conduct held above personal gain.",
        tags: ["crusader", "code", "honor"],
      },
      {
        username: "titan.threshold",
        meaning: "Crossing boundaries that shattered weaker men.",
        tags: ["titan", "threshold", "limits"],
      },
      {
        username: "apex.anchor",
        meaning: "The heavy weight that keeps the ship steady in gales.",
        tags: ["apex", "anchor", "steady"],
      },
      {
        username: "vanguard.victor",
        meaning: "First to the fight, last to celebrate victory.",
        tags: ["vanguard", "victor", "champion"],
      },
      {
        username: "atlas.monolith",
        meaning: "Carrying great visions like an immovable stone pillar.",
        tags: ["atlas", "monolith", "pillar"],
      },
      {
        username: "orion.conqueror",
        meaning: "Hunter constellation claiming territory in the sky.",
        tags: ["orion", "conqueror", "stars"],
      },
      {
        username: "zephyr.rebel",
        meaning: "West wind blowing away tired conventions.",
        tags: ["zephyr", "rebel", "wind"],
      },
      {
        username: "thorne.architect",
        meaning: "Building fortress boundaries to protect peace.",
        tags: ["thorne", "architect", "boundaries"],
      },
      {
        username: "cyrus.zenith",
        meaning: "Sun king looking down from the highest peak.",
        tags: ["cyrus", "zenith", "sun"],
      },
      {
        username: "magnus.operator",
        meaning: "Great mind orchestrating complex operations.",
        tags: ["magnus", "operator", "intellect"],
      },
      {
        username: "silas.sovereign",
        meaning: "Forest lord ruling with quiet wisdom.",
        tags: ["silas", "sovereign", "forest"],
      },
      {
        username: "kallum.drift",
        meaning: "Dove of peace flying across foreign horizons.",
        tags: ["kallum", "drift", "peace"],
      },
      {
        username: "valen.sentinel",
        meaning: "Valiant protector guarding truth and honor.",
        tags: ["valen", "sentinel", "protector"],
      },
      {
        username: "torin.warlord",
        meaning: "Chief who leads through wisdom rather than violence.",
        tags: ["torin", "warlord", "chief"],
      },
      {
        username: "leander.stride",
        meaning: "Lion-man taking fearless strides forward.",
        tags: ["leander", "stride", "lion"],
      },
      {
        username: "darius.apex",
        meaning: "Wealthy king standing at the peak of success.",
        tags: ["darius", "apex", "wealth"],
      },
      {
        username: "caspian.voyager",
        meaning: "Navigating deep inland seas with courage.",
        tags: ["caspian", "voyager", "sea"],
      },
      {
        username: "soren.monarch",
        meaning: "Stern, thoughtful sovereign of northern lands.",
        tags: ["soren", "monarch", "thoughtful"],
      },
      {
        username: "evander.bow",
        meaning: "Good man whose aims hit the bullseye every time.",
        tags: ["evander", "bow", "aim"],
      },
      {
        username: "ronan.specter",
        meaning: "Little seal phantom swimming in deep waters.",
        tags: ["ronan", "specter", "water"],
      },
      {
        username: "balthazar.lux",
        meaning: "Lord of treasure illuminated by golden light.",
        tags: ["balthazar", "lux", "treasure"],
      },
      {
        username: "aurelius.conquer",
        meaning: "Philosopher emperor mastering internal battles.",
        tags: ["aurelius", "stoic", "conquer"],
      },
    ],
  },
  {
    id: "rare",
    label: "Untranslatable & Rare Words",
    emoji: "✨",
    description:
      "Find 360+ rare unique username for Instagram ideas. Copy untranslatable words, celestial handles, and aesthetic unique usernames for Instagram for girls in 1 tap.",
    usernames: [
      {
        username: "komorebi.haze",
        meaning: "Japanese: sunlight filtering through trees + morning haze.",
        tags: ["rare"],
      },
      {
        username: "ikigai.glow",
        meaning: "Japanese: reason for being + luminous warmth — unique instagram username.",
        tags: ["japanese", "purpose", "rare"],
      },
      {
        username: "hygge.muse",
        meaning: "Danish: cozy contentment paired with artistic inspiration.",
        tags: ["danish", "cozy", "rare"],
      },
      {
        username: "waldeinsamkeit.x",
        meaning: "German: the peaceful feeling of being alone in the woods.",
        tags: ["german", "forest", "rare"],
      },
      {
        username: "solivagant.soul",
        meaning: "Latin: wandering alone through the world with wonder.",
        tags: ["wanderer", "solitude", "rare"],
      },
      {
        username: "tarab.mode",
        meaning: "Arabic: enchantment and emotional ecstasy induced by music.",
        tags: ["arabic", "music", "rare"],
      },
      {
        username: "sonder.lens",
        meaning: "Realizing everyone around you has a story as deep as yours.",
        tags: ["sonder", "philosophical", "rare"],
      },
      {
        username: "hiraeth.echo",
        meaning: "Welsh: homesickness for a place that no longer exists.",
        tags: ["welsh", "nostalgia", "rare"],
      },
      {
        username: "kintsugi.heart",
        meaning: "Japanese: art of repairing broken pottery with gold.",
        tags: ["gold", "resilience", "rare"],
      },
      {
        username: "selcouth.vibe",
        meaning: "Archaic English: unfamiliar, rare, strange yet marvelous.",
        tags: ["archaic", "marvelous", "rare"],
      },
      {
        username: "yugen.subtle",
        meaning: "Japanese: profound grace and subtle beauty of the universe.",
        tags: ["grace", "universe", "rare"],
      },
      {
        username: "novaturient.mind",
        meaning: "Latin: desiring powerful change in one's life and situation.",
        tags: ["change", "mindset", "rare"],
      },
      {
        username: "kairos.moment",
        meaning: "The supreme opportune decisive moment for action.",
        tags: ["kairos", "time", "action"],
      },
      {
        username: "hiraeth.haven",
        meaning: "A homesickness for a home to which you cannot return.",
        tags: ["hiraeth", "home", "nostalgia"],
      },
      {
        username: "mangata.mood",
        meaning: "The road-like reflection of the moon on water.",
        tags: ["mangata", "moonlight", "water"],
      },
      {
        username: "forelsket.flame",
        meaning: "The euphoria of beginning to fall in deep love.",
        tags: ["forelsket", "love", "euphoria"],
      },
      {
        username: "meraki.core",
        meaning: "Pouring your soul and creativity into your craft.",
        tags: ["meraki", "soul", "craft"],
      },
      {
        username: "lagom.living",
        meaning: "Not too little, not too much; just the right balance.",
        tags: ["lagom", "balance", "sweden"],
      },
      {
        username: "hygge.haven.co",
        meaning: "Warm cozy contentment in life’s simple pleasures.",
        tags: ["hygge", "cozy", "comfort"],
      },
      {
        username: "ikigai.identity",
        meaning: "A reason for being; the intersection of joy and skill.",
        tags: ["ikigai", "purpose", "japan"],
      },
      {
        username: "waldeinsamkeit",
        meaning: "The feeling of being completely alone in the woods.",
        tags: ["forest", "solitude", "german"],
      },
      {
        username: "fernweh.footsteps",
        meaning: "An ache for distant places; farness-sickness.",
        tags: ["fernweh", "travel", "wanderlust"],
      },
      {
        username: "toska.twilight",
        meaning: "A spiritual anguish and longing with no clear cause.",
        tags: ["toska", "russian", "longing"],
      },
      {
        username: "cafune.cloud",
        meaning: "Tenderly running fingers through someone's hair.",
        tags: ["cafune", "tender", "gentle"],
      },
      {
        username: "komorebi.canopy",
        meaning: "Sunlight filtering through forest canopy leaves.",
        tags: ["komorebi", "forest", "sunlight"],
      },
      {
        username: "saudade.shore",
        meaning: "Deep nostalgic emotional state of longing.",
        tags: ["saudade", "longing", "memory"],
      },
      {
        username: "psithurism.pines",
        meaning: "The sound of wind whispering through pine trees.",
        tags: ["psithurism", "wind", "trees"],
      },
      {
        username: "resfeber.routes",
        meaning: "The restless race of the traveler’s heart before departure.",
        tags: ["resfeber", "travel", "journey"],
      },
      {
        username: "jayus.jester",
        meaning: "A joke told so poorly that you cannot help but laugh.",
        tags: ["jayus", "humor", "laughter"],
      },
      {
        username: "goya.glaze",
        meaning: "Suspension of disbelief when fantasy feels real.",
        tags: ["goya", "fantasy", "wonder"],
      },
      {
        username: "utepils.undertone",
        meaning: "Sitting outside on a sunny day enjoying a cold drink.",
        tags: ["utepils", "sun", "norway"],
      },
      {
        username: "kilig.kisses",
        meaning: "The fluttering butterflies felt during sweet romance.",
        tags: ["kilig", "butterflies", "romance"],
      },
      {
        username: "tingo.tales",
        meaning: "Borrowing objects until nothing is left in the house.",
        tags: ["tingo", "curious", "words"],
      },
      {
        username: "razbliuto.rose",
        meaning: "The nostalgic feeling you have for someone you once loved.",
        tags: ["razbliuto", "pastlove", "memory"],
      },
      {
        username: "verschlimmbessern",
        meaning: "Making something worse while trying to improve it.",
        tags: ["ironic", "effort", "words"],
      },
      {
        username: "tartle.hesitation",
        meaning: "The slight hesitation when introducing someone whose name slipped.",
        tags: ["tartle", "hesitation", "social"],
      },
      {
        username: "mamihlapinatapai",
        meaning: "A shared look between two people who both want action.",
        tags: ["connection", "sharedlook", "desire"],
      },
      {
        username: "schadenfreude.x",
        meaning: "Finding amusement in the irony of the situation.",
        tags: ["schadenfreude", "irony", "words"],
      },
      {
        username: "tretar.teatime",
        meaning: "A third cup of coffee refill in Swedish custom.",
        tags: ["tretar", "coffee", "swedish"],
      },
      {
        username: "litost.longing",
        meaning: "A state of torment created by the sudden sight of misery.",
        tags: ["litost", "czech", "torment"],
      },
      {
        username: "mono.no.aware",
        meaning: "Gentle sadness at the fleeting transience of things.",
        tags: ["transience", "sadness", "japan"],
      },
      {
        username: "yuugen.depths",
        meaning: "An awareness of the universe that triggers profound emotion.",
        tags: ["yuugen", "cosmos", "depth"],
      },
      {
        username: "kintsugi.scars",
        meaning: "Repairing broken pottery with lacquer and gold dust.",
        tags: ["kintsugi", "gold", "resilience"],
      },
      {
        username: "shouganai.zen",
        meaning: "Accepting that it cannot be helped; moving forward.",
        tags: ["acceptance", "peace", "zen"],
      },
      {
        username: "shinrin.yoku.co",
        meaning: "Taking in the forest atmosphere; forest bathing.",
        tags: ["shinrinyoku", "nature", "forest"],
      },
      {
        username: "komorebi.walk",
        meaning: "A peaceful stroll under sunlit woodland leaves.",
        tags: ["komorebi", "walk", "peace"],
      },
      {
        username: "wabi.sabi.aura",
        meaning: "Celebrating age, weathering, and authentic wear.",
        tags: ["wabisabi", "weathered", "authentic"],
      },
      {
        username: "komorebi.drifter",
        meaning: "Sunlight filtering through forest tree leaves.",
        tags: ["komorebi", "nature", "light"],
      },
      {
        username: "meraki.soul.x",
        meaning: "Doing everything with soul, creativity, and love.",
        tags: ["meraki", "creativity", "soul"],
      },
      {
        username: "saudade.echo",
        meaning: "A bittersweet longing for a memory left behind.",
        tags: ["saudade", "nostalgia", "bittersweet"],
      },
      {
        username: "eunoia.flow",
        meaning: "Beautiful, pure thinking that brings goodwill.",
        tags: ["eunoia", "kindness", "goodwill"],
      },
      {
        username: "defamiliar.eye",
        meaning: "Viewing common things as strange and wonderful.",
        tags: ["art", "perception", "wonder"],
      },
      {
        username: "nepenthe.hush",
        meaning: "A potion that makes people forget all sorrow.",
        tags: ["nepenthe", "healing", "forget"],
      },
      {
        username: "athazagoraphobia",
        meaning: "The fear of being forgotten by those you love.",
        tags: ["rare word", "memory", "love"],
      },
      {
        username: "halcyon.serenity",
        meaning: "Golden peaceful days remembered from the past.",
        tags: ["halcyon", "serenity", "peace"],
      },
      {
        username: "serendipity.box",
        meaning: "Finding valuable things not looked for.",
        tags: ["serendipity", "luck", "magic"],
      },
      {
        username: "psithurism.leaf",
        meaning: "The sound of autumn wind rustling through trees.",
        tags: ["psithurism", "wind", "trees"],
      },
      {
        username: "tarab.resonance",
        meaning: "State of musical ecstasy evoked by song.",
        tags: ["tarab", "music", "ecstasy"],
      },
      {
        username: "fernweh.nomad",
        meaning: "A homesickness for faraway unknown places.",
        tags: ["fernweh", "travel", "nomad"],
      },
      {
        username: "ikigai.pursuit",
        meaning: "A reason for being; your life's true purpose.",
        tags: ["ikigai", "purpose", "japanese"],
      },
      {
        username: "toska.nocturne",
        meaning: "Deep spiritual anguish and bittersweet longing.",
        tags: ["toska", "russian", "deep"],
      },
      {
        username: "gigil.sweetness",
        meaning: "The irresistible urge to squeeze something cute.",
        tags: ["gigil", "cute", "affection"],
      },
      {
        username: "flaneur.wander",
        meaning: "Strolling city avenues with detached appreciation.",
        tags: ["flaneur", "stroll", "paris"],
      },
    ],
  },
  {
    id: "minimalist",
    label: "Clean & Minimalist",
    emoji: "⚡",
    description:
      "Find 360+ rare unique username for Instagram ideas. Copy untranslatable words, celestial handles, and aesthetic unique usernames for Instagram for girls in 1 tap.",
    usernames: [
      {
        username: "lune.x",
        meaning: "Moon imagery in a compact five-character clean handle.",
        tags: ["minimalist"],
      },
      {
        username: "kairo.z",
        meaning: "Uncommon modern name with a sharp letter suffix.",
        tags: ["modern", "rare", "short"],
      },
      {
        username: "echo.b",
        meaning: "Resonant sound in a tiny, clean package.",
        tags: ["sound", "clean", "short"],
      },
      {
        username: "nori.v",
        meaning: "Short, modern, and distinct unique username for instagram.",
        tags: ["distinct", "modern", "short"],
      },
      {
        username: "zane.q",
        meaning: "Bold name paired with an uncommon ending letter.",
        tags: ["bold", "uncommon", "short"],
      },
      {
        username: "soleil.x",
        meaning: "Sun in French with a clean modern finish.",
        tags: ["french", "sun", "unique"],
      },
      {
        username: "pure.aura",
        meaning: "Clean unbothered presence with crystal clarity.",
        tags: ["aura", "clean", "minimal"],
      },
      {
        username: "zero.drift",
        meaning: "Effortless motion with no friction or noise.",
        tags: ["drift", "minimal", "clean"],
      },
      {
        username: "mono.shade",
        meaning: "Single-tone aesthetic for moody monochrome feeds.",
        tags: ["monochrome", "minimal", "clean"],
      },
      {
        username: "raw.vibe",
        meaning: "Authentic, unfiltered, and honest personal branding.",
        tags: ["authentic", "raw", "clean"],
      },
      {
        username: "vivid.ink",
        meaning: "Sharp expressive art and creative writing handle.",
        tags: ["ink", "art", "clean"],
      },
      {
        username: "halo.noir",
        meaning: "Luminous crown framed in sleek midnight black.",
        tags: ["halo", "noir", "clean"],
      },
      {
        username: "monad.x",
        meaning: "The indivisible ultimate unit of reality.",
        tags: ["monad", "single", "unit"],
      },
      {
        username: "datum.co",
        meaning: "A single fundamental piece of objective truth.",
        tags: ["datum", "truth", "minimal"],
      },
      {
        username: "void.st",
        meaning: "Empty space pregnant with infinite potential.",
        tags: ["void", "space", "empty"],
      },
      {
        username: "zero.raw",
        meaning: "The origin point where all coordinate axes meet.",
        tags: ["zero", "origin", "minimal"],
      },
      {
        username: "axis.hq",
        meaning: "The central line around which an entire world rotates.",
        tags: ["axis", "center", "rotate"],
      },
      {
        username: "core.ltd",
        meaning: "The irreducible center of an identity.",
        tags: ["core", "center", "minimal"],
      },
      {
        username: "node.raw",
        meaning: "A point of intersection in a vast network.",
        tags: ["node", "network", "connect"],
      },
      {
        username: "pure.st",
        meaning: "Uncontaminated by noise, drama, or excess.",
        tags: ["pure", "clean", "minimal"],
      },
      {
        username: "sine.wav",
        meaning: "The smoothest mathematical wave in physics.",
        tags: ["sine", "wave", "math"],
      },
      {
        username: "form.hq",
        meaning: "Structure following function with zero ornament.",
        tags: ["form", "function", "design"],
      },
      {
        username: "null.co",
        meaning: "The absence of value that creates breathing room.",
        tags: ["null", "clean", "code"],
      },
      {
        username: "grid.st",
        meaning: "Disciplined alignment keeping chaos ordered.",
        tags: ["grid", "swiss", "order"],
      },
      {
        username: "line.raw",
        meaning: "The shortest distance between two points.",
        tags: ["line", "vector", "direct"],
      },
      {
        username: "pale.co",
        meaning: "Subtle desaturated elegance without loud screams.",
        tags: ["pale", "subtle", "clean"],
      },
      {
        username: "raw.mode",
        meaning: "Unvarnished materials presented exactly as found.",
        tags: ["raw", "minimal", "design"],
      },
      {
        username: "sol.node",
        meaning: "Single solar connection point.",
        tags: ["solar", "node", "minimal"],
      },
      {
        username: "zen.void",
        meaning: "Meditative silence empty of racing thoughts.",
        tags: ["zen", "silence", "meditation"],
      },
      {
        username: "bare.st",
        meaning: "Stripped down to the bare, beautiful essentials.",
        tags: ["bare", "essential", "simple"],
      },
      {
        username: "mute.co",
        meaning: "Silence selected over unnecessary small talk.",
        tags: ["mute", "quiet", "minimal"],
      },
      {
        username: "base.raw",
        meaning: "The solid foundation on which towers stand.",
        tags: ["base", "foundation", "rock"],
      },
      {
        username: "echo.ltd",
        meaning: "A clean single reflection off cold stone.",
        tags: ["echo", "reflection", "stone"],
      },
      {
        username: "flux.st",
        meaning: "Constant smooth adaptation to changing reality.",
        tags: ["flux", "adapt", "flow"],
      },
      {
        username: "lens.co",
        meaning: "Focusing light into a single sharp beam.",
        tags: ["lens", "focus", "sharp"],
      },
      {
        username: "mono.raw",
        meaning: "Singular vision executing a singular priority.",
        tags: ["mono", "focus", "vision"],
      },
      {
        username: "neon.dot",
        meaning: "A single point of vibrant electric light.",
        tags: ["dot", "point", "electric"],
      },
      {
        username: "omni.st",
        meaning: "All-encompassing simplicity without clutter.",
        tags: ["omni", "clean", "minimal"],
      },
      {
        username: "peak.co",
        meaning: "The highest single coordinate on the chart.",
        tags: ["peak", "high", "simple"],
      },
      {
        username: "root.raw",
        meaning: "Underground anchor feeding the whole system.",
        tags: ["root", "anchor", "ground"],
      },
      {
        username: "slab.st",
        meaning: "A massive clean block of polished concrete.",
        tags: ["slab", "concrete", "brutalist"],
      },
      {
        username: "tide.co",
        meaning: "Predictable gravitational rise and fall.",
        tags: ["tide", "gravity", "ocean"],
      },
      {
        username: "unit.raw",
        meaning: "One complete functional component.",
        tags: ["unit", "clean", "tech"],
      },
      {
        username: "vibe.st",
        meaning: "Subtle energy felt before words are spoken.",
        tags: ["vibe", "energy", "clean"],
      },
      {
        username: "warp.co",
        meaning: "Bending space to reach goals faster.",
        tags: ["warp", "speed", "space"],
      },
      {
        username: "zone.raw",
        meaning: "A designated sector of high productivity.",
        tags: ["zone", "focus", "work"],
      },
      {
        username: "atom.st",
        meaning: "The building block of everything in the cosmos.",
        tags: ["atom", "physics", "minimal"],
      },
      {
        username: "lux.vector",
        meaning: "Directional beam of pure illumination.",
        tags: ["lux", "vector", "minimalist"],
      },
      {
        username: "zero.drift.io",
        meaning: "Moving with absolute zero friction or drag.",
        tags: ["zero drift", "frictionless", "tech"],
      },
      {
        username: "monochrome.raw",
        meaning: "Unfiltered black, white, and slate aesthetics.",
        tags: ["monochrome", "raw", "clean"],
      },
      {
        username: "axis.point.x",
        meaning: "The fixed pivot around which worlds turn.",
        tags: ["axis", "pivot", "geometry"],
      },
      {
        username: "slate.minimal",
        meaning: "Smooth dark grey stone surfaces.",
        tags: ["slate", "minimal", "texture"],
      },
      {
        username: "null.matrix",
        meaning: "An empty grid awaiting algorithmic structure.",
        tags: ["null", "matrix", "code"],
      },
      {
        username: "pure.zenith",
        meaning: "Unadorned summit point touching clear blue sky.",
        tags: ["pure", "zenith", "summit"],
      },
      {
        username: "ivory.cube",
        meaning: "Pristine white geometric precision.",
        tags: ["ivory", "cube", "geometry"],
      },
      {
        username: "void.scale",
        meaning: "Measuring the vastness of quiet empty spaces.",
        tags: ["void", "scale", "space"],
      },
      {
        username: "mono.syntax",
        meaning: "Single programming language spoken with clarity.",
        tags: ["mono", "syntax", "clarity"],
      },
      {
        username: "hollow.plane",
        meaning: "Flat architectural surface stripped of noise.",
        tags: ["hollow", "plane", "clean"],
      },
      {
        username: "static.lux",
        meaning: "Unchanging gentle illumination across rooms.",
        tags: ["static", "lux", "light"],
      },
      {
        username: "nodal.point.io",
        meaning: "Crucial connection intersection in minimal networks.",
        tags: ["nodal", "point", "network"],
      },
      {
        username: "zero.lux.raw",
        meaning: "Total pitch black minimal canvas.",
        tags: ["zero lux", "black", "canvas"],
      },
      {
        username: "stateless.io",
        meaning: "Keeping no historical baggage; starting fresh.",
        tags: ["stateless", "fresh", "tech"],
      },
      {
        username: "abstract.node",
        meaning: "Single conceptual point floating in whitespace.",
        tags: ["abstract", "node", "whitespace"],
      },
      {
        username: "delta.plane",
        meaning: "The triangular difference between two states.",
        tags: ["delta", "plane", "math"],
      },
      {
        username: "umbra.point",
        meaning: "The sharpest point of total shadow eclipse.",
        tags: ["umbra", "point", "eclipse"],
      },
    ],
  },
  {
    id: "nature",
    label: "Nature & Celestial",
    emoji: "🌿",
    description:
      "Find 360+ rare unique username for Instagram ideas. Copy untranslatable words, celestial handles, and aesthetic unique usernames for Instagram for girls in 1 tap.",
    usernames: [
      {
        username: "moss.fable",
        meaning: "Soft forest growth wrapped in a story.",
        tags: ["nature"],
      },
      {
        username: "fern.echo",
        meaning: "Ancient green leaves echoing in stillness.",
        tags: ["green", "ancient", "nature"],
      },
      {
        username: "canyon.drift",
        meaning: "Vast desert depths meeting gentle breeze.",
        tags: ["canyon", "desert", "nature"],
      },
      {
        username: "glacier.mist",
        meaning: "Frozen stillness melting into mist — unique username for instagram.",
        tags: ["glacier", "cold", "nature"],
      },
      {
        username: "willow.whisper",
        meaning: "Graceful tree with soft breeze sounds.",
        tags: ["willow", "gentle", "nature"],
      },
      {
        username: "bramble.glow",
        meaning: "Wild thorn bushes illuminated with radiant light.",
        tags: ["wild", "glow", "nature"],
      },
      {
        username: "stellar.meadow",
        meaning: "Cosmic galaxy meeting wildflower fields.",
        tags: ["stars", "meadow", "nature"],
      },
      {
        username: "ocean.solstice",
        meaning: "Deep sea tides aligned with the longest daylight.",
        tags: ["ocean", "solstice", "nature"],
      },
      {
        username: "nebula.pine",
        meaning: "Stardust blending with earthy mountain evergreen.",
        tags: ["nebula", "pine", "nature"],
      },
      {
        username: "sage.zenith",
        meaning: "Wise botanical grounding reaching highest skies.",
        tags: ["sage", "zenith", "nature"],
      },
      {
        username: "lunar.petal",
        meaning: "Delicate nocturnal flower blooming under moonlight.",
        tags: ["lunar", "petal", "nature"],
      },
      {
        username: "valley.reverie",
        meaning: "Peaceful daydreams tucked into lush green valleys.",
        tags: ["valley", "reverie", "nature"],
      },
      {
        username: "cedar.crest",
        meaning: "Ancient aromatic wood standing on mountain ridges.",
        tags: ["cedar", "mountain", "wood"],
      },
      {
        username: "boreal.breath",
        meaning: "Cold northern coniferous forests inhaling mist.",
        tags: ["boreal", "forest", "cold"],
      },
      {
        username: "solstice.sky",
        meaning: "The celestial turning point of the sun’s journey.",
        tags: ["solstice", "sun", "celestial"],
      },
      {
        username: "lichen.and.loom",
        meaning: "Symbiotic organisms painting stone in sage green.",
        tags: ["lichen", "symbiosis", "nature"],
      },
      {
        username: "canyon.creek",
        meaning: "Clear snowmelt carving red sandstone gorges.",
        tags: ["canyon", "creek", "snowmelt"],
      },
      {
        username: "wild.verbena",
        meaning: "Purple blossoms thriving in harsh rocky desert.",
        tags: ["verbena", "desert", "blossom"],
      },
      {
        username: "moss.and.marble",
        meaning: "Soft green moss slowly claiming ancient ruins.",
        tags: ["moss", "marble", "ruins"],
      },
      {
        username: "alpine.ascent",
        meaning: "Climbing past tree lines into thin holy air.",
        tags: ["alpine", "climb", "air"],
      },
      {
        username: "riverbed.runes",
        meaning: "Smooth river stones inscribed by rushing water.",
        tags: ["river", "stones", "water"],
      },
      {
        username: "fir.and.fog",
        meaning: "Pacific Northwest evergreen majesty shrouded in white.",
        tags: ["fir", "fog", "pnw"],
      },
      {
        username: "autumn.amber.co",
        meaning: "Golden maple leaves drifting into cold ponds.",
        tags: ["autumn", "maple", "amber"],
      },
      {
        username: "driftwood.dune",
        meaning: "Coastal relics resting in shifting sea sands.",
        tags: ["driftwood", "dune", "beach"],
      },
      {
        username: "starlit.spruce",
        meaning: "Conifers pointing directly toward Polaris.",
        tags: ["spruce", "stars", "polaris"],
      },
      {
        username: "wildwood.wanderer",
        meaning: "Lost happily in unmapped old-growth timber.",
        tags: ["wildwood", "forest", "explore"],
      },
      {
        username: "tidepool.treasures",
        meaning: "Tiny vibrant ocean worlds revealed at low tide.",
        tags: ["tidepool", "ocean", "marine"],
      },
      {
        username: "savanna.sunrise",
        meaning: "Acacia silhouettes against blinding orange dawns.",
        tags: ["savanna", "acacia", "sunrise"],
      },
      {
        username: "sequoia.shadow",
        meaning: "Standing in the shade of 2,000-year-old giants.",
        tags: ["sequoia", "giants", "ancient"],
      },
      {
        username: "quartz.quarry",
        meaning: "Veins of translucent crystal gleaming in granite.",
        tags: ["quartz", "crystal", "quarry"],
      },
      {
        username: "fern.frond.fairy",
        meaning: "Delicate green spirals uncurling in spring rain.",
        tags: ["fern", "spring", "rain"],
      },
      {
        username: "marshland.mist",
        meaning: "Cranes gliding silently through morning reeds.",
        tags: ["marsh", "cranes", "mist"],
      },
      {
        username: "birch.bark.books",
        meaning: "Peeling white bark carrying ancient forest poems.",
        tags: ["birch", "bark", "trees"],
      },
      {
        username: "rainforest.reverie",
        meaning: "Canopy rain dripping onto broad emerald leaves.",
        tags: ["rainforest", "emerald", "canopy"],
      },
      {
        username: "meadowlark.morn",
        meaning: "Songbirds greeting the sunrise with golden notes.",
        tags: ["meadowlark", "sunrise", "song"],
      },
      {
        username: "lichen.stone",
        meaning: "Centuries of lichen growth forming grey-green art.",
        tags: ["lichen", "stone", "art"],
      },
      {
        username: "coastal.currents",
        meaning: "Deep oceanic upwellings bringing rich life.",
        tags: ["currents", "ocean", "life"],
      },
      {
        username: "highland.heather",
        meaning: "Purple blooms blanketed across Scottish hills.",
        tags: ["heather", "highlands", "scotland"],
      },
      {
        username: "summit.serenity",
        meaning: "Complete windless silence standing atop the peak.",
        tags: ["summit", "peak", "silence"],
      },
      {
        username: "tundra.twilight",
        meaning: "Midnight sun illuminating permafrost flowers.",
        tags: ["tundra", "midnightsun", "arctic"],
      },
      {
        username: "bamboo.breeze.x",
        meaning: "Hollow stalks clattering gently in wind gusts.",
        tags: ["bamboo", "wind", "zen"],
      },
      {
        username: "desert.dewdrop",
        meaning: "Rare morning moisture caught on cactus needles.",
        tags: ["desert", "dew", "cactus"],
      },
      {
        username: "wildflower.winds",
        meaning: "Pollen and petals drifting over summer plains.",
        tags: ["wildflowers", "plains", "summer"],
      },
      {
        username: "glacier.gorge",
        meaning: "Deep blue ice crevasses carved over millennia.",
        tags: ["glacier", "ice", "blue"],
      },
      {
        username: "redwood.roots",
        meaning: "Interlocking root systems that withstand hurricanes.",
        tags: ["redwood", "roots", "community"],
      },
      {
        username: "cypress.calm",
        meaning: "Roots drinking from swamp water beneath Spanish moss.",
        tags: ["cypress", "calm", "swamp"],
      },
      {
        username: "coral.cove.co",
        meaning: "Vibrant underwater gardens teeming with life.",
        tags: ["coral", "cove", "ocean"],
      },
      {
        username: "cedar.whispers",
        meaning: "The grounding scent of tall pine needles in rain.",
        tags: ["cedar", "whispers", "forest"],
      },
      {
        username: "canyon.echo.co",
        meaning: "Deep red rock ravines reflecting sunset colors.",
        tags: ["canyon", "echo", "red rock"],
      },
      {
        username: "wildflower.meadow.x",
        meaning: "Uncultivated blossom fields swaying in wind.",
        tags: ["wildflower", "meadow", "wind"],
      },
      {
        username: "tidal.sonata",
        meaning: "Rhythmic crashing of ocean breakers against cliffs.",
        tags: ["tidal", "sonata", "ocean"],
      },
      {
        username: "fern.valley.drift",
        meaning: "Hiking misty emerald valleys full of ferns.",
        tags: ["fern", "valley", "mist"],
      },
      {
        username: "glacier.melt.co",
        meaning: "Purest mineral water trickling from snowcaps.",
        tags: ["glacier", "water", "pure"],
      },
      {
        username: "sandstone.reverie",
        meaning: "Warm orange desert cliffs carved by wind.",
        tags: ["sandstone", "desert", "wind"],
      },
      {
        username: "rainforest.canopy",
        meaning: "Lush green roof of the tropical world.",
        tags: ["rainforest", "canopy", "green"],
      },
      {
        username: "sequoia.roots",
        meaning: "Immense ancient trees anchored deep in soil.",
        tags: ["sequoia", "roots", "strength"],
      },
      {
        username: "alpine.breeze.x",
        meaning: "Crisp freezing mountain air filling the lungs.",
        tags: ["alpine", "breeze", "mountains"],
      },
      {
        username: "pebble.stream",
        meaning: "Smooth river stones polished by clear waters.",
        tags: ["pebble", "stream", "river"],
      },
      {
        username: "willow.waterfall",
        meaning: "Weeping branches dipping into crystal pools.",
        tags: ["willow", "waterfall", "crystal"],
      },
      {
        username: "amber.resin.drop",
        meaning: "Ancient golden tree sap preserving history.",
        tags: ["amber", "resin", "golden"],
      },
      {
        username: "savannah.sun",
        meaning: "Golden lion territory basking under midday heat.",
        tags: ["savannah", "sun", "golden"],
      },
      {
        username: "dune.wanderer",
        meaning: "Footprints slowly erased by shifting desert sand.",
        tags: ["dune", "wanderer", "desert"],
      },
      {
        username: "spruce.and.snow",
        meaning: "Evergreen boughs heavy with fresh winter powder.",
        tags: ["spruce", "snow", "winter"],
      },
    ],
  },
  {
    id: "mythic",
    label: "Mythic & Latin Roots",
    emoji: "🏛️",
    description:
      "Find 360+ rare unique username for Instagram ideas. Copy untranslatable words, celestial handles, and aesthetic unique usernames for Instagram for girls in 1 tap.",
    usernames: [
      {
        username: "veritas.lume",
        meaning: "Latin for truth and light — dignified unique instagram username.",
        tags: ["mythic"],
      },
      {
        username: "aeterna.vow",
        meaning: "Eternal commitment to art, discipline, and purpose.",
        tags: ["eternal", "latin", "mythic"],
      },
      {
        username: "elysian.tides",
        meaning: "Greek paradise where heroes find eternal peace.",
        tags: ["elysian", "greek", "mythic"],
      },
      {
        username: "orion.stride",
        meaning: "The cosmic hunter constellation moving forward.",
        tags: ["orion", "constellation", "mythic"],
      },
      {
        username: "chronos.echo",
        meaning: "Personification of time leaving unforgettable ripples.",
        tags: ["time", "greek", "mythic"],
      },
      {
        username: "astraea.star",
        meaning: "Goddess of innocence and starlight in Greek mythology.",
        tags: ["goddess", "stars", "mythic"],
      },
      {
        username: "solis.arch",
        meaning: "Sun gateway representing dawn and vitality.",
        tags: ["sun", "latin", "mythic"],
      },
      {
        username: "arcadia.whisper",
        meaning: "Utopian vision of pristine, untouched wilderness.",
        tags: ["arcadia", "wilderness", "mythic"],
      },
      {
        username: "nyx.illusion",
        meaning: "Goddess of night holding mystery and wonder.",
        tags: ["night", "nyx", "mythic"],
      },
      {
        username: "phoenix.cadence",
        meaning: "Reborn rhythm from the ashes of past chapters.",
        tags: ["phoenix", "rebirth", "mythic"],
      },
      {
        username: "valkyrie.veil",
        meaning: "Norse shield-maidens choosing the fallen heroes.",
        tags: ["valkyrie", "norse", "myth"],
      },
      {
        username: "chimera.core",
        meaning: "A hybrid creature possessing three distinct powers.",
        tags: ["chimera", "hybrid", "power"],
      },
      {
        username: "phoenix.pulse.x",
        meaning: "Bursting from ashes into brilliant renewed fire.",
        tags: ["phoenix", "fire", "rebirth"],
      },
      {
        username: "pegasus.path",
        meaning: "Winged stallion soaring past thunderclouds.",
        tags: ["pegasus", "wings", "sky"],
      },
      {
        username: "olympian.order",
        meaning: "Deities assembled on high mountain summits.",
        tags: ["olympus", "deities", "greek"],
      },
      {
        username: "titan.tartarus",
        meaning: "Primordial deities imprisoned in deepest depths.",
        tags: ["titan", "tartarus", "depths"],
      },
      {
        username: "valhalla.bound",
        meaning: "Destined for the grand feasting halls of Odin.",
        tags: ["valhalla", "odin", "norse"],
      },
      {
        username: "midgard.monk",
        meaning: "Guarding the earthly realm between realms.",
        tags: ["midgard", "earth", "realms"],
      },
      {
        username: "asgard.aegis",
        meaning: "The golden shield protecting the divine realm.",
        tags: ["asgard", "shield", "gold"],
      },
      {
        username: "elysian.emperor",
        meaning: "Ruler of the paradise reserved for the virtuous.",
        tags: ["elysian", "paradise", "virtue"],
      },
      {
        username: "cerberus.chain",
        meaning: "Three-headed guardian standing watch at the gate.",
        tags: ["cerberus", "guardian", "gate"],
      },
      {
        username: "hydra.head.boy",
        meaning: "Cut one head off, two more emerge stronger.",
        tags: ["hydra", "resilient", "growth"],
      },
      {
        username: "griffin.guard",
        meaning: "Eagle head, lion body: guardian of royal gold.",
        tags: ["griffin", "eagle", "lion"],
      },
      {
        username: "centaur.charge",
        meaning: "Half-man half-stallion galloping through forests.",
        tags: ["centaur", "archery", "forest"],
      },
      {
        username: "minotaur.maze",
        meaning: "Lurking in the center of the subterranean labyrinth.",
        tags: ["minotaur", "labyrinth", "maze"],
      },
      {
        username: "gorgon.gaze.she",
        meaning: "A stare so intense it turns onlookers to stone.",
        tags: ["gorgon", "medusa", "stone"],
      },
      {
        username: "kraken.keeper",
        meaning: "Summoning the tentacled terror from oceanic depths.",
        tags: ["kraken", "ocean", "terror"],
      },
      {
        username: "siren.song.she",
        meaning: "Melodies that steer ships onto rocky shores.",
        tags: ["siren", "melody", "ocean"],
      },
      {
        username: "basilisk.bite",
        meaning: "King of serpents leaving trails of venom.",
        tags: ["basilisk", "serpent", "venom"],
      },
      {
        username: "ouroboros.one",
        meaning: "The serpent eating its tail: infinity realized.",
        tags: ["ouroboros", "infinity", "cycles"],
      },
      {
        username: "anubis.archon",
        meaning: "Weighing the human heart against a feather.",
        tags: ["anubis", "egypt", "judgment"],
      },
      {
        username: "osiris.order",
        meaning: "Lord of the underworld and agricultural renewal.",
        tags: ["osiris", "egypt", "rebirth"],
      },
      {
        username: "horus.horizon",
        meaning: "The falcon eye observing all from the skies.",
        tags: ["horus", "falcon", "eye"],
      },
      {
        username: "ra.radiance",
        meaning: "The solar chariot driving across the daytime sky.",
        tags: ["ra", "sun", "egypt"],
      },
      {
        username: "odin.eye.x",
        meaning: "Sacrificing an eye for cosmic universal wisdom.",
        tags: ["odin", "wisdom", "sacrifice"],
      },
      {
        username: "thor.thunder.fit",
        meaning: "Mjolnir striking the anvil of atmospheric storms.",
        tags: ["thor", "mjolnir", "thunder"],
      },
      {
        username: "loki.logic",
        meaning: "Trickster intelligence unravelling pompous kings.",
        tags: ["loki", "trickster", "wit"],
      },
      {
        username: "freya.falcon",
        meaning: "Flying through nine worlds with feathered cloaks.",
        tags: ["freya", "falcon", "goddess"],
      },
      {
        username: "artemis.arrow",
        meaning: "Goddess of the hunt shooting silver moon arrows.",
        tags: ["artemis", "hunt", "moon"],
      },
      {
        username: "apollo.anthem",
        meaning: "God of music, truth, light, and medicine.",
        tags: ["apollo", "music", "light"],
      },
      {
        username: "athena.aegis",
        meaning: "Goddess of strategic warfare and divine wisdom.",
        tags: ["athena", "wisdom", "strategy"],
      },
      {
        username: "ares.assault",
        meaning: "Raw unbridled martial fury on the battlefield.",
        tags: ["ares", "war", "battle"],
      },
      {
        username: "poseidon.pulse",
        meaning: "Trident striking the seabed, causing tidal waves.",
        tags: ["poseidon", "trident", "ocean"],
      },
      {
        username: "hades.helm",
        meaning: "The cap of invisibility worn in subterranean halls.",
        tags: ["hades", "underworld", "helm"],
      },
      {
        username: "dionysus.dusk",
        meaning: "Wine, divine ecstasy, and theatrical abandon.",
        tags: ["dionysus", "wine", "theatre"],
      },
      {
        username: "valkyrie.flight",
        meaning: "Maidens choosing heroes to ride to Valhalla.",
        tags: ["valkyrie", "flight", "norse"],
      },
      {
        username: "hermes.sandals",
        meaning: "Winged speed traversing divine and mortal realms.",
        tags: ["hermes", "speed", "winged"],
      },
      {
        username: "apollo.chariot",
        meaning: "Pulling the golden sun across celestial skies.",
        tags: ["apollo", "chariot", "sun"],
      },
      {
        username: "artemis.quiver",
        meaning: "Silver arrows shooting with pinpoint wild accuracy.",
        tags: ["artemis", "quiver", "hunt"],
      },
      {
        username: "phoenix.pyre",
        meaning: "Rising glorious and triumphant from the ashes.",
        tags: ["phoenix", "pyre", "rebirth"],
      },
      {
        username: "ragnarok.dawn",
        meaning: "The new green world reborn after the cosmic battle.",
        tags: ["ragnarok", "dawn", "rebirth"],
      },
      {
        username: "pegasus.stride",
        meaning: "Winged horse soaring above mountain peaks.",
        tags: ["pegasus", "stride", "wings"],
      },
      {
        username: "poseidon.tide",
        meaning: "Ruling ocean depths with a golden trident.",
        tags: ["poseidon", "tide", "trident"],
      },
      {
        username: "chimera.spark",
        meaning: "Mythic hybrid beast breathing sparks of creation.",
        tags: ["chimera", "spark", "fire"],
      },
      {
        username: "valhalla.reverie",
        meaning: "Heroes resting in hall of golden shields.",
        tags: ["valhalla", "shields", "norse"],
      },
      {
        username: "hydra.resilience",
        meaning: "Sever one branch and two stronger grow back.",
        tags: ["hydra", "resilience", "growth"],
      },
      {
        username: "gryphon.talon",
        meaning: "Golden eagle and lion guarding ancient treasure.",
        tags: ["gryphon", "talon", "guard"],
      },
      {
        username: "elysium.fields.co",
        meaning: "The peaceful paradise of heroic immortal souls.",
        tags: ["elysium", "fields", "paradise"],
      },
      {
        username: "icarus.wings.gold",
        meaning: "Daring to fly close to the sun for true glory.",
        tags: ["icarus", "wings", "glory"],
      },
      {
        username: "midgard.serpent",
        meaning: "Encircling the entire mortal world with courage.",
        tags: ["midgard", "serpent", "world"],
      },
      {
        username: "cerberus.gate",
        meaning: "Loyal three-headed hound guarding underworld gates.",
        tags: ["cerberus", "guard", "loyal"],
      },
      {
        username: "olympus.crest",
        meaning: "The snow-covered throne of Greek deities.",
        tags: ["olympus", "crest", "throne"],
      },
    ],
  },
  {
    id: "attitude",
    label: "Attitude & High-Value",
    emoji: "🔥",
    description:
      "Find 360+ rare unique username for Instagram ideas. Copy untranslatable words, celestial handles, and aesthetic unique usernames for Instagram for girls in 1 tap.",
    usernames: [
      {
        username: "rebel.sovereign",
        meaning: "Ruling your own life with unyielding freedom.",
        tags: ["attitude"],
      },
      {
        username: "raw.supremacy",
        meaning: "Unfiltered confidence that needs zero external validation.",
        tags: ["confidence", "raw", "attitude"],
      },
      {
        username: "unbothered.reign",
        meaning: "Peacefully detached from drama, focused on goals.",
        tags: ["unbothered", "reign", "attitude"],
      },
      {
        username: "iron.temper",
        meaning: "Forged under pressure into unbreakable composure.",
        tags: ["iron", "composure", "attitude"],
      },
      {
        username: "velvet.savagery",
        meaning: "Polite demeanor with sharp, devastating wit.",
        tags: ["velvet", "savage", "attitude"],
      },
      {
        username: "apex.hustle",
        meaning: "Dominating your craft quietly without noise.",
        tags: ["apex", "hustle", "attitude"],
      },
      {
        username: "lethal.elegance",
        meaning: "Graceful exterior packed with unstoppable power.",
        tags: ["lethal", "elegance", "attitude"],
      },
      {
        username: "silent.dynasty",
        meaning: "Building generational success behind closed doors.",
        tags: ["silent", "dynasty", "attitude"],
      },
      {
        username: "iconic.menace",
        meaning: "Unforgettable aura that leaves competition behind.",
        tags: ["iconic", "menace", "attitude"],
      },
      {
        username: "boss.cipher",
        meaning: "High-value strategist moving with calculated precision.",
        tags: ["boss", "cipher", "attitude"],
      },
      {
        username: "apex.altitude",
        meaning: "Flying so high that ground noise is completely muted.",
        tags: ["apex", "altitude", "high"],
      },
      {
        username: "sovereign.strike",
        meaning: "Striking only when the objective changes history.",
        tags: ["sovereign", "strike", "history"],
      },
      {
        username: "unruly.regent",
        meaning: "Ruling without adhering to antiquated court customs.",
        tags: ["unruly", "regent", "modern"],
      },
      {
        username: "rebel.repertoire",
        meaning: "A toolbox of disruptions ready for every scenario.",
        tags: ["rebel", "disrupt", "toolbox"],
      },
      {
        username: "vicious.vow",
        meaning: "An oath sworn that nothing in hell can make him break.",
        tags: ["vow", "oath", "unbreakable"],
      },
      {
        username: "iron.instinct",
        meaning: "Gut feelings honed by surviving multiple crashes.",
        tags: ["instinct", "gut", "survivor"],
      },
      {
        username: "titan.tenacity",
        meaning: "Refusing to stop when the mountain gets steeper.",
        tags: ["titan", "tenacity", "mountain"],
      },
      {
        username: "savage.standard",
        meaning: "Quality bars set so high that slackers quit early.",
        tags: ["savage", "standard", "quality"],
      },
      {
        username: "bulletproof.bond",
        meaning: "Loyalty tested in fires; unshakeable forever.",
        tags: ["bulletproof", "bond", "loyalty"],
      },
      {
        username: "zero.chill.zone",
        meaning: "No compromise on speed, focus, or execution.",
        tags: ["zerochill", "speed", "focus"],
      },
      {
        username: "ruthless.remedy",
        meaning: "Painful medicine that cures institutional sickness.",
        tags: ["remedy", "cure", "ruthless"],
      },
      {
        username: "cold.conviction",
        meaning: "Beliefs backed by cash, sweat, and public skin.",
        tags: ["conviction", "skin", "sweat"],
      },
      {
        username: "feral.focus",
        meaning: "Animal concentration ignoring all shiny distractions.",
        tags: ["feral", "focus", "discipline"],
      },
      {
        username: "untamed.upgrade",
        meaning: "Upgrading personal hardware without asking permission.",
        tags: ["untamed", "upgrade", "growth"],
      },
      {
        username: "alpha.autonomy",
        meaning: "Complete self-rule over calendar, bank, and bed.",
        tags: ["alpha", "autonomy", "freedom"],
      },
      {
        username: "stealth.strike.force",
        meaning: "Appearing at the closing table with certified funds.",
        tags: ["stealth", "funds", "close"],
      },
      {
        username: "monolith.might",
        meaning: "Strength that does not need to show off muscles.",
        tags: ["monolith", "might", "quietstrength"],
      },
      {
        username: "vanguard.vitality",
        meaning: "High biological energy powering 16-hour shifts.",
        tags: ["vanguard", "vitality", "energy"],
      },
      {
        username: "unforgiving.uprising",
        meaning: "Overthrowing gatekeepers who stood in the way.",
        tags: ["uprising", "gatekeepers", "win"],
      },
      {
        username: "phantom.power.fit",
        meaning: "Power exerted through influence, not direct noise.",
        tags: ["phantom", "power", "influence"],
      },
      {
        username: "badass.blueprint",
        meaning: "The architectural plans to conquer an industry.",
        tags: ["badass", "blueprint", "conquer"],
      },
      {
        username: "lethal.lineage",
        meaning: "Generations of warriors bred to endure hardship.",
        tags: ["lethal", "lineage", "warriors"],
      },
      {
        username: "savage.sanctuary",
        meaning: "A personal fortress where weakness is prohibited.",
        tags: ["savage", "sanctuary", "fortress"],
      },
      {
        username: "cold.blood.creed",
        meaning: "Keep your word, protect the family, never complain.",
        tags: ["creed", "family", "nocomplaints"],
      },
      {
        username: "ironclad.intention",
        meaning: "Intention set like concrete before sunrise.",
        tags: ["ironclad", "intention", "sunrise"],
      },
      {
        username: "unshakable.swagger",
        meaning: "Walking into high-stakes rooms with calm smiles.",
        tags: ["swagger", "calm", "highstakes"],
      },
      {
        username: "renegade.reign",
        meaning: "Reigning through merit, not democratic consensus.",
        tags: ["renegade", "merit", "reign"],
      },
      {
        username: "tyrant.terminator",
        meaning: "The rebel who destroys monopolies for breakfast.",
        tags: ["tyrant", "monopoly", "destroy"],
      },
      {
        username: "berserker.brain",
        meaning: "High intellectual processing under combat stress.",
        tags: ["berserker", "brain", "stress"],
      },
      {
        username: "savage.status",
        meaning: "Status achieved through building, not flaunting.",
        tags: ["savage", "status", "build"],
      },
      {
        username: "untouchable.unity",
        meaning: "A core group of allies that cannot be bribed.",
        tags: ["untouchable", "unity", "allies"],
      },
      {
        username: "venom.vector",
        meaning: "Trajectory calculated to pierce directly to truth.",
        tags: ["venom", "vector", "truth"],
      },
      {
        username: "dreadnought.drive",
        meaning: "Moving forward through obstacles like wet cardboard.",
        tags: ["dreadnought", "drive", "forward"],
      },
      {
        username: "grim.gladiator.boy",
        meaning: "Standing over the fallen beast, sword sheathed.",
        tags: ["gladiator", "victory", "beast"],
      },
      {
        username: "apex.attitude.official",
        meaning: "The highest level of unapologetic masculine self-worth.",
        tags: ["apex", "attitude", "official"],
      },
      {
        username: "monarch.of.mine",
        meaning: "Absolute sovereign over personal life and choices.",
        tags: ["monarch", "sovereign", "attitude"],
      },
      {
        username: "unyielding.soul.x",
        meaning: "Spine of titanium that refuses to bend to bullies.",
        tags: ["unyielding", "titanium", "spine"],
      },
      {
        username: "rebel.nobility",
        meaning: "Classy manners paired with revolutionary boldness.",
        tags: ["rebel", "nobility", "bold"],
      },
      {
        username: "sovereign.stride.co",
        meaning: "Walking like the ground exists solely for your path.",
        tags: ["sovereign", "stride", "confidence"],
      },
      {
        username: "apex.conviction",
        meaning: "Beliefs tested in fire that emerge unbreakable.",
        tags: ["apex", "conviction", "unbreakable"],
      },
      {
        username: "cold.iron.discipline",
        meaning: "Unemotional focus delivering daily compound results.",
        tags: ["iron discipline", "focus", "results"],
      },
      {
        username: "crown.unbothered",
        meaning: "Wearing self-worth high above gossip and envy.",
        tags: ["crown", "unbothered", "dignity"],
      },
      {
        username: "silent.dictator.x",
        meaning: "Dictating personal success without asking permission.",
        tags: ["silent", "dictator", "success"],
      },
      {
        username: "untamed.destiny",
        meaning: "Forging a path that surprises all family traditions.",
        tags: ["untamed", "destiny", "pioneer"],
      },
      {
        username: "poison.filter.on",
        meaning: "Zero hesitation in cutting toxic people out of life.",
        tags: ["filter", "peace", "boundaries"],
      },
      {
        username: "iron.jawed.dreamer",
        meaning: "Dreaming big while clenching teeth through hard work.",
        tags: ["dreamer", "hard work", "teeth"],
      },
      {
        username: "savage.seraph",
        meaning: "Angelic in kindness, savage in defending values.",
        tags: ["savage", "seraph", "defense"],
      },
      {
        username: "ruthless.clarity.co",
        meaning: "Seeing situations exactly as they are without delusion.",
        tags: ["clarity", "ruthless", "truth"],
      },
      {
        username: "dusk.assassin.x",
        meaning: "Silently eliminating bad habits as darkness falls.",
        tags: ["dusk", "habits", "discipline"],
      },
      {
        username: "unfazed.monarch.99",
        meaning: "A king who doesn't panic when lightning strikes.",
        tags: ["unfazed", "monarch", "calm"],
      },
      {
        username: "titan.conviction",
        meaning: "Strength anchored in unshakable moral principles.",
        tags: ["titan", "morals", "principles"],
      },
      {
        username: "sovereign.fire.x",
        meaning: "Internal flame that burns hotter than external cold.",
        tags: ["sovereign", "fire", "passion"],
      },
      {
        username: "lone.emperor.in",
        meaning: "Leading an empire of self-mastery and peace.",
        tags: ["lone", "emperor", "self-mastery"],
      },
    ],
  },
  {
    id: "creative",
    label: "Creator & Brandable",
    emoji: "🎨",
    description:
      "Find 360+ rare unique username for Instagram ideas. Copy untranslatable words, celestial handles, and aesthetic unique usernames for Instagram for girls in 1 tap.",
    usernames: [
      {
        username: "studio.wisp",
        meaning: "Delicate creative studio with ethereal energy.",
        tags: ["creative"],
      },
      {
        username: "paper.sunset",
        meaning: "Warm stationery and visual storytelling brand.",
        tags: ["paper", "sunset", "brand"],
      },
      {
        username: "kaleido.note",
        meaning: "Shifting colorful perspectives in music or writing.",
        tags: ["kaleidoscope", "note", "brand"],
      },
      {
        username: "orbit.dream",
        meaning: "Visionary concept handle for dreamers and builders.",
        tags: ["orbit", "dream", "brand"],
      },
      {
        username: "prism.crafted",
        meaning: "Refracting creative ideas into vibrant realities.",
        tags: ["prism", "crafted", "brand"],
      },
      {
        username: "canvas.verse",
        meaning: "The poetic intersection of visual art and literature.",
        tags: ["canvas", "verse", "brand"],
      },
      {
        username: "muse.collective",
        meaning: "Curated community of artistic inspiration.",
        tags: ["muse", "collective", "brand"],
      },
      {
        username: "lumen.atelier",
        meaning: "Illuminated French workshop for bespoke creators.",
        tags: ["light", "workshop", "brand"],
      },
      {
        username: "atelier.apex",
        meaning: "The highest studio of artisanal creation.",
        tags: ["atelier", "art", "apex"],
      },
      {
        username: "canvas.and.code",
        meaning: "Fusing digital algorithms with fine oil paint.",
        tags: ["canvas", "code", "art"],
      },
      {
        username: "palette.pilot",
        meaning: "Navigating color theory through digital realms.",
        tags: ["palette", "color", "theory"],
      },
      {
        username: "syntax.sculptor",
        meaning: "Writing lines of code that behave like poetry.",
        tags: ["syntax", "sculptor", "code"],
      },
      {
        username: "vector.virtuoso",
        meaning: "Manipulating Bezier curves into iconic logos.",
        tags: ["vector", "bezier", "design"],
      },
      {
        username: "tempo.tapestry",
        meaning: "Weaving rhythm, bass, and melody into sonic art.",
        tags: ["tempo", "sound", "music"],
      },
      {
        username: "pixel.poet.co",
        meaning: "Writing miniature stories using only 16 colors.",
        tags: ["pixel", "poet", "indie"],
      },
      {
        username: "chroma.chronicle",
        meaning: "Documenting life through calibrated color palettes.",
        tags: ["chroma", "color", "photo"],
      },
      {
        username: "kinetic.kerning",
        meaning: "Typography that moves with emotional resonance.",
        tags: ["typography", "kerning", "motion"],
      },
      {
        username: "isometric.identity",
        meaning: "3D architectural perspective on clean screens.",
        tags: ["isometric", "3d", "design"],
      },
      {
        username: "voxel.visionary",
        meaning: "Building three-dimensional worlds from cubic blocks.",
        tags: ["voxel", "3d", "gaming"],
      },
      {
        username: "analog.artisan",
        meaning: "Hand-carving woodblocks for letterpress printers.",
        tags: ["analog", "letterpress", "print"],
      },
      {
        username: "audio.alchemist",
        meaning: "Turning field recordings into lush ambient albums.",
        tags: ["audio", "ambient", "sound"],
      },
      {
        username: "render.rebel",
        meaning: "Ray-tracing physics that challenge optical truth.",
        tags: ["render", "3d", "raytracing"],
      },
      {
        username: "glitch.gallery",
        meaning: "Finding aesthetic beauty in corrupted data bytes.",
        tags: ["glitch", "data", "gallery"],
      },
      {
        username: "monochrome.muse.co",
        meaning: "Black and white editorial photography curation.",
        tags: ["monochrome", "muse", "curation"],
      },
      {
        username: "focal.length.boy",
        meaning: "Seeing the world through an 85mm prime lens.",
        tags: ["lens", "photo", "optics"],
      },
      {
        username: "cmyk.creator",
        meaning: "Mixing cyan, magenta, yellow, black on heavy stock.",
        tags: ["cmyk", "print", "paper"],
      },
      {
        username: "procreate.prodigy",
        meaning: "Digital brushstrokes flowing on iPad glass.",
        tags: ["procreate", "digitalart", "illustration"],
      },
      {
        username: "stencil.syndicate",
        meaning: "Street art murals transforming concrete walls.",
        tags: ["stencil", "streetart", "mural"],
      },
      {
        username: "shader.shaman",
        meaning: "Writing GPU shader code that renders liquid light.",
        tags: ["shader", "gpu", "graphics"],
      },
      {
        username: "frequency.flow",
        meaning: "Harmonizing modular synths in live performances.",
        tags: ["synth", "modular", "frequency"],
      },
      {
        username: "composition.curator",
        meaning: "Arranging visual balance using the golden ratio.",
        tags: ["composition", "goldenratio", "balance"],
      },
      {
        username: "narrative.node",
        meaning: "Crafting branching interactive story games.",
        tags: ["narrative", "gamedesign", "story"],
      },
      {
        username: "typeface.titan",
        meaning: "Designing bespoke fonts used by global brands.",
        tags: ["typeface", "fonts", "branding"],
      },
      {
        username: "creative.catalyst.x",
        meaning: "Sparking inspiration that ignites artistic teams.",
        tags: ["catalyst", "creative", "spark"],
      },
      {
        username: "visual.voyager",
        meaning: "Traveling the globe to document rare craftspeople.",
        tags: ["voyager", "documentary", "craft"],
      },
      {
        username: "diorama.dreams",
        meaning: "Miniature physical models capturing giant worlds.",
        tags: ["diorama", "miniature", "scale"],
      },
      {
        username: "storyboard.sage",
        meaning: "Drawing cinematic camera angles before filming starts.",
        tags: ["storyboard", "cinema", "film"],
      },
      {
        username: "curator.concept",
        meaning: "Selecting only the top 1% of design artifacts.",
        tags: ["curator", "concept", "design"],
      },
      {
        username: "editorial.eye.boy",
        meaning: "Spotting alignment errors invisible to common eyes.",
        tags: ["editorial", "eye", "precision"],
      },
      {
        username: "motion.maestro",
        meaning: "Animating interface micro-interactions that delight.",
        tags: ["motion", "ui", "animation"],
      },
      {
        username: "color.consultant",
        meaning: "Choosing palette emotions for blockbuster films.",
        tags: ["colorist", "film", "mood"],
      },
      {
        username: "lightroom.luminary",
        meaning: "Grading raw sensor files into cinematic film stills.",
        tags: ["lightroom", "grading", "photo"],
      },
      {
        username: "brand.blacksmith",
        meaning: "Forging indestructible visual brand identities.",
        tags: ["branding", "identity", "design"],
      },
      {
        username: "prism.and.palette",
        meaning: "Splitting white sunlight into thousands of creative shades.",
        tags: ["prism", "palette", "artist"],
      },
      {
        username: "curator.of.curios",
        meaning: "Collecting bizarre, wonderful antique artifacts.",
        tags: ["curator", "curios", "antique"],
      },
      {
        username: "ink.and.impasto",
        meaning: "Layering thick oil paints onto textured linen canvas.",
        tags: ["ink", "impasto", "paint"],
      },
      {
        username: "blueprint.visionary",
        meaning: "Drafting cityscapes that will exist 100 years from now.",
        tags: ["blueprint", "visionary", "future"],
      },
      {
        username: "pixel.alchemist",
        meaning: "Turning digital dots into emotional masterpieces.",
        tags: ["pixel", "alchemist", "digital art"],
      },
      {
        username: "ceramic.sonnet",
        meaning: "Pottery thrown on the wheel while humming poetry.",
        tags: ["ceramic", "sonnet", "pottery"],
      },
      {
        username: "film.grain.gallery",
        meaning: "Exhibiting candid 35mm captures in open spaces.",
        tags: ["film grain", "gallery", "photography"],
      },
      {
        username: "lofi.atelier",
        meaning: "Creative loft studio playing slow dusty instrumental beats.",
        tags: ["lofi", "atelier", "studio"],
      },
      {
        username: "sculptural.silence",
        meaning: "Statues speaking louder than crowded speeches.",
        tags: ["sculptural", "silence", "sculpture"],
      },
      {
        username: "cyanotype.dreams",
        meaning: "Sun-exposed Prussian blue botanical prints.",
        tags: ["cyanotype", "blue", "botanical"],
      },
      {
        username: "kinetic.canvas",
        meaning: "Art pieces that move with ambient wind currents.",
        tags: ["kinetic", "canvas", "motion"],
      },
      {
        username: "analog.typesetter",
        meaning: "Arranging lead metal letters into printing presses.",
        tags: ["typesetter", "press", "typography"],
      },
      {
        username: "watercolor.haze.x",
        meaning: "Diluted indigo washes bleeding into handmade paper.",
        tags: ["watercolor", "haze", "indigo"],
      },
      {
        username: "spatial.composer",
        meaning: "Composing 3D soundscapes for virtual installations.",
        tags: ["spatial", "composer", "audio"],
      },
      {
        username: "found.poetry.co",
        meaning: "Finding lyrical poetry hidden in newspaper classifieds.",
        tags: ["found poetry", "words", "creative"],
      },
      {
        username: "collage.chronicle",
        meaning: "Pasting torn paper, tickets, and photos into books.",
        tags: ["collage", "chronicle", "scrapbook"],
      },
      {
        username: "creative.alchemist.in",
        meaning: "Transforming mundane daily life into golden art.",
        tags: ["creative", "alchemist", "gold"],
      },
    ],
  },
];

export const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: "purple" as AccentColor,
  items: cat.usernames.map((item, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageMetadata = {
  title: "360+ Unique Username for Instagram (2026) – Rare Ideas",
  description:
    "Find 360+ rare unique username for Instagram ideas. Copy untranslatable words, celestial handles, and aesthetic unique usernames for Instagram for girls in 1 tap.",
  canonical: "https://www.biosstyle.com/usernames/unique-instagram-usernames",
  keywords: [
    "unique instagram usernames",
    "unique username for instagram",
    "instagram username ideas",
    "best instagram handles 2026",
  ],
};

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "505+ Handles · Updated 2026",
    titlePrimary: "Unique Username for Instagram",
    titleSecondary: "Rare, Aesthetic & Creative Handles",
    subheading:
      "Stand out among a billion accounts with 360+ rare unique username for Instagram ideas. Discover untranslatable foreign concepts, Latin roots, and clean creator handles.",
    stats: [
      { value: "505+", label: "Unique Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "💎",
      title: "Explore Untranslatable Global Words",
      text: "Words like komorebi, selcouth, ikigai, or hygge add deep meaning and make your handle instantly memorable.",
    },
    {
      icon: "🌿",
      title: "Combine Tangible Nature with Abstract Concepts",
      text: "Pairing an earthy element (willow, moss, glacier) with a conceptual word (whisper, fable, drift) creates untaken gems.",
    },
    {
      icon: "⚡",
      title: "Use Clean Single-Dot Formatting",
      text: "Avoid random numbers. A clean single dot (e.g. @silk.noir) gives your handle a professional appearance on feeds.",
    },
    {
      icon: "🛡️",
      title: "Secure Availability with Subtle Tweaks",
      text: "If taken, add subtle letters like .x, .hq, or an underscore prefix rather than long numbers.",
    },
  ],

  faqs: [
    {
      question: "How do I choose the best unique instagram usernames?",
      answer:
        "Pick a handle that resonates with your personal energy and aesthetic. Tap any username card in our collection to copy it instantly and test it inside Instagram.",
    },
    {
      question: "Are these usernames available on Instagram?",
      answer:
        "With millions of active accounts, common single words may be claimed. If your favorite handle is taken, try adding a clean prefix or suffix like '.', '_', 'i', 'the', or 'official' without using random numbers.",
    },
    {
      question: "Can I use special symbols or spaces in Instagram usernames?",
      answer:
        "Instagram only permits letters, numbers, periods (.), and underscores (_). Special Unicode fancy fonts are ideal for your Profile Name field (Display Name), which supports stylized typography.",
    },
    {
      question: "How often should I change my Instagram username?",
      answer:
        "It is best to maintain a consistent handle to build recognition with your followers and search algorithm. Instagram lets you revert to your old username within 14 days if you change your mind.",
    },
    {
      question: "How do I check if a username is taken without losing my current one?",
      answer:
        "Open Instagram Settings > Accounts Center > Profiles > Username, type your desired handle, and Instagram will immediately display a green checkmark if it is free before you click Save.",
    },
  ],

  relatedPages: [
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Instagram Names for Girls",
      emoji: "🌸",
      description: "Aesthetic, cute & classy handles for girls",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Instagram Names for Boys",
      emoji: "🌙",
      description: "Attitude, sigma & cool handles for boys",
    },
    {
      href: "/usernames/attitude-instagram-usernames",
      title: "Attitude Instagram Usernames",
      emoji: "🔥",
      description: "Savage, dominant & fearless handles",
    },
    {
      href: "/usernames/aesthetic-instagram-usernames",
      title: "Aesthetic Instagram Usernames",
      emoji: "✨",
      description: "Soft, poetic & moody username ideas",
    },
    {
      href: "/usernames/unique-instagram-usernames",
      title: "Unique Instagram Usernames",
      emoji: "🌟",
      description: "Rare untranslatable words & creative handles",
    },
  ],

  seoIntro: {
    title: "360+ Unique Username for Instagram (2026) – Rare Ideas",
    paragraphs: [
      "With over a billion active users on Instagram, finding a clean unique username for instagram that isn't cluttered with awkward underscores or random birth years is a true art form. A distinctive handle makes your profile memorable across comments and Explore feeds.",
      "Explore hundreds of rare unique instagram username combinations, including poetic unique usernames for instagram for girls, mythic classical roots, and celestial word pairings that give your brand a high-end, timeless feel.",
    ],
  },
  contentType: "username",
  accentColor: "purple" as AccentColor,
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: pageMetadata.title,
  description: pageMetadata.description,
  url: pageMetadata.canonical,
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    name: "BiosStyle",
    url: "https://www.biosstyle.com",
  },
  mainEntity: {
    "@type": "ItemList",
    name: pageMetadata.title,
    numberOfItems: categories.reduce((sum, c) => sum + c.items.length, 0),
    itemListElement: categories
      .flatMap((c) => c.items)
      .map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.text,
      })),
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pageData.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
