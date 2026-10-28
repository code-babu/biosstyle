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
    id: "stylish-attitude",
    label: "Stylish Attitude Names for Instagram for Girl",
    emoji: "🔥",
    description:
      "Bold, confident, and stylish attitude names for instagram for girl handles that command instant respect and aura.",
    usernames: [
      {
        username: "savage.seraph",
        meaning:
          "Angelic exterior with fierce unyielding confidence — stylish attitude names for instagram for girl.",
        tags: ["stylish", "attitude", "savage"],
      },
      {
        username: "velvet.supremacy",
        meaning:
          "Luxurious royal dominance — perfect stylish attitude names for instagram for girl.",
        tags: ["royal", "velvet", "attitude"],
      },
      {
        username: "queen.unbothered",
        meaning: "Focused on growth and goals, totally detached from drama.",
        tags: ["queen", "unbothered", "attitude"],
      },
      {
        username: "iconic.reign",
        meaning: "High-value energy that sets trends instead of following them.",
        tags: ["iconic", "reign", "stylish"],
      },
      {
        username: "she.never.settles",
        meaning: "High standards and ambitious vision in four powerful words.",
        tags: ["ambitious", "high value", "attitude"],
      },
      {
        username: "lethal.in.stilettos",
        meaning: "Sophisticated fashion paired with sharp, devastating confidence.",
        tags: ["fashion", "confidence", "stylish"],
      },
      {
        username: "glam.venom",
        meaning: "Glitzy beauty wrapped in untouchable self-worth.",
        tags: ["glam", "venom", "attitude"],
      },
      {
        username: "raw.sovereignty",
        meaning: "Pure self-governing independence for fierce female leaders.",
        tags: ["sovereign", "independent", "stylish"],
      },
      {
        username: "diva.rebellion",
        meaning: "Glamorous diva breaking conventional rules on her own terms.",
        tags: ["diva", "rebel", "attitude"],
      },
      {
        username: "silent.majestix",
        meaning: "Quiet royalty that commands a room without speaking a word.",
        tags: ["majestic", "silent", "stylish"],
      },
      {
        username: "vamp.vogue",
        meaning: "High-fashion dark aesthetic meets bold feminine swagger.",
        tags: ["vogue", "dark feminine", "stylish"],
      },
      {
        username: "untamed.goddess",
        meaning: "Free-spirited, wild, and powerfully confident identity.",
        tags: ["goddess", "untamed", "attitude"],
      },
      {
        username: "femme.fatale.x",
        meaning: "Deadly charm and cinematic classic attitude.",
        tags: ["femme", "classic", "attitude"],
      },
      {
        username: "rebel.couture",
        meaning: "High fashion rebellion with untouchable standards.",
        tags: ["couture", "fashion", "rebel"],
      },
      {
        username: "unruly.duchess",
        meaning: "Royal lineage with a wildly independent spirit.",
        tags: ["royal", "duchess", "independent"],
      },
      {
        username: "silent.assassin.fit",
        meaning: "Quiet precision wrapped in chic streetwear.",
        tags: ["silent", "chic", "attitude"],
      },
      {
        username: "vicious.muse",
        meaning: "Artistic inspiration with a razor-sharp edge.",
        tags: ["muse", "artistic", "vicious"],
      },
      {
        username: "savage.diplomat",
        meaning: "Tactful elegance concealing unstoppable willpower.",
        tags: ["diplomat", "savage", "tact"],
      },
      {
        username: "barbie.with.fangs",
        meaning: "Sweet pastel exterior with lethal boundaries.",
        tags: ["barbie", "boundaries", "attitude"],
      },
      {
        username: "high.priestess.vibes",
        meaning: "Spiritual sovereignty and supreme intuition.",
        tags: ["spiritual", "intuition", "queen"],
      },
      {
        username: "chaos.in.cashmere",
        meaning: "Luxurious comfort paired with disruptive energy.",
        tags: ["luxury", "cashmere", "chaos"],
      },
      {
        username: "no.mercy.mona",
        meaning: "Iconic portrait grace with zero tolerance for games.",
        tags: ["iconic", "boundaries", "attitude"],
      },
      {
        username: "untouchable.era",
        meaning: "A phase of life where nobody can breach your peace.",
        tags: ["untouchable", "era", "peace"],
      },
      {
        username: "platinum.poison",
        meaning: "Rare, expensive, and dangerously confident.",
        tags: ["platinum", "expensive", "confidence"],
      },
      {
        username: "lethal.brunette",
        meaning: "Dark-haired mystery with devastating intellect.",
        tags: ["brunette", "mystery", "intellect"],
      },
      {
        username: "blondie.bulletproof",
        meaning: "Golden warmth backed by an unbreakable mindset.",
        tags: ["bulletproof", "mindset", "gold"],
      },
      {
        username: "queen.insolence",
        meaning: "Refusing to bow to arbitrary social rules.",
        tags: ["queen", "insolence", "freedom"],
      },
      {
        username: "sovereign.babe",
        meaning: "Governing her own empire with grace and style.",
        tags: ["sovereign", "empire", "stylish"],
      },
      {
        username: "velvet.rebellion",
        meaning: "Soft, plush demeanor hiding a revolutionary heart.",
        tags: ["velvet", "rebel", "soft"],
      },
      {
        username: "glam.anarchy",
        meaning: "Dressed to kill while dismantling expectations.",
        tags: ["glam", "fashion", "anarchy"],
      },
      {
        username: "cold.hearted.angel",
        meaning: "Pure intentions reserved only for those who earn it.",
        tags: ["angel", "cold", "selective"],
      },
      {
        username: "goddess.complex.xo",
        meaning: "Unapologetically aware of her divine feminine power.",
        tags: ["goddess", "divine", "power"],
      },
      {
        username: "boss.babe.blueprint",
        meaning: "The gold standard of female entrepreneurship.",
        tags: ["boss", "blueprint", "hustle"],
      },
      {
        username: "sassy.monarch",
        meaning: "Regal authority with a playful, sharp tongue.",
        tags: ["monarch", "sassy", "queen"],
      },
      {
        username: "reign.unapologetic",
        meaning: "Ruling her space without offering excuses.",
        tags: ["reign", "unapologetic", "queen"],
      },
      {
        username: "daring.duchess",
        meaning: "Aristocratic poise taking breathtaking risks.",
        tags: ["daring", "duchess", "poise"],
      },
      {
        username: "shadow.siren",
        meaning: "Mysterious alluring presence that commands attention.",
        tags: ["shadow", "siren", "allure"],
      },
      {
        username: "golden.vengeance",
        meaning: "Turning past betrayals into glowing success.",
        tags: ["golden", "success", "glow"],
      },
      {
        username: "femme.imperium",
        meaning: "Absolute supreme rule over her own life choices.",
        tags: ["imperium", "sovereign", "stylish"],
      },
      {
        username: "alpha.barbie",
        meaning: "Hyper-feminine aesthetics with sigma leadership.",
        tags: ["alpha", "barbie", "sigma"],
      },
      {
        username: "ice.queen.protocol",
        meaning: "Cool, collected, and immune to emotional manipulation.",
        tags: ["ice", "queen", "protocol"],
      },
      {
        username: "diamond.grit",
        meaning: "Pressure-forged brilliance that never cracks.",
        tags: ["diamond", "grit", "resilient"],
      },
      {
        username: "fierce.femme.fatale",
        meaning: "Dangerous allure combined with brilliant strategy.",
        tags: ["fierce", "strategy", "allure"],
      },
      {
        username: "untamed.velvet",
        meaning: "Luxuriously soft yet completely unbothered.",
        tags: ["untamed", "velvet", "attitude"],
      },
      {
        username: "rebel.royale",
        meaning: "Born into class, choosing raw authenticity.",
        tags: ["rebel", "royal", "authentic"],
      },
      {
        username: "scarlet.scandal",
        meaning: "Bold crimson confidence that sets tongues wagging.",
        tags: ["scarlet", "bold", "confidence"],
      },
      {
        username: "badass.ballerina",
        meaning: "Graceful discipline with iron-clad tenacity.",
        tags: ["ballerina", "grace", "badass"],
      },
      {
        username: "poison.ivy.glow",
        meaning: "Botanical beauty with sharp self-preservation.",
        tags: ["botanical", "glow", "attitude"],
      },
      {
        username: "vixen.virtuoso",
        meaning: "Mastering the game of life with sultry elegance.",
        tags: ["vixen", "virtuoso", "elegant"],
      },
      {
        username: "supreme.seductress",
        meaning: "Magnetic presence that leaves an indelible mark.",
        tags: ["supreme", "magnetic", "stylish"],
      },
      {
        username: "neon.nemesis",
        meaning: "Vibrant, electric personality impossible to ignore.",
        tags: ["neon", "electric", "attitude"],
      },
      {
        username: "sovereign.silence",
        meaning: "Commanding complete respect through stillness.",
        tags: ["sovereign", "silence", "respect"],
      },
      {
        username: "lethal.lullaby",
        meaning: "Sweet melody masking an iron-willed soul.",
        tags: ["lullaby", "sweet", "iron"],
      },
      {
        username: "queen.pin.vibes",
        meaning: "The mastermind behind her own thriving reality.",
        tags: ["queenpin", "mastermind", "boss"],
      },
      {
        username: "venomous.vogue",
        meaning: "High fashion aesthetics with a deadly comeback.",
        tags: ["venom", "vogue", "comeback"],
      },
      {
        username: "unfiltered.audacity",
        meaning: "The nerve to live completely without disguise.",
        tags: ["audacity", "unfiltered", "raw"],
      },
      {
        username: "savage.starlight",
        meaning: "Celestial brilliance burning too bright to touch.",
        tags: ["celestial", "savage", "starlight"],
      },
      {
        username: "untouchable.gem",
        meaning: "Priceless worth stored in an impregnable vault.",
        tags: ["gem", "worth", "untouchable"],
      },
      {
        username: "reigning.rebel",
        meaning: "Sitting on the throne while rewriting the constitution.",
        tags: ["reign", "rebel", "throne"],
      },
      {
        username: "mystic.matriarch",
        meaning: "Ancient feminine wisdom guiding modern steps.",
        tags: ["mystic", "matriarch", "wisdom"],
      },
      {
        username: "vixen.valkyrie",
        meaning: "Norse female warrior with high fashion attitude.",
        tags: ["valkyrie", "warrior", "fashion"],
      },
      {
        username: "reign.of.roses",
        meaning: "Ruling through beauty, grace, and iron spines.",
        tags: ["roses", "reign", "grace"],
      },
      {
        username: "sovereign.swan",
        meaning: "Poised gliding on water, fierce when defending.",
        tags: ["swan", "poise", "sovereign"],
      },
      {
        username: "velvet.dominion",
        meaning: "Regal presence wrapped in soft velvet elegance.",
        tags: ["velvet", "dominion", "stylish"],
      },
      {
        username: "reign.in.heels",
        meaning: "Ruling your world with high-fashion confidence.",
        tags: ["reign", "heels", "attitude"],
      },
      {
        username: "gilded.solace",
        meaning: "Golden peace with uncompromising personal standards.",
        tags: ["gilded", "solace", "luxury"],
      },
      {
        username: "savage.silhouette.x",
        meaning: "A dark chic outline that commands attention.",
        tags: ["savage", "silhouette", "chic"],
      },
      {
        username: "opal.arrogance",
        meaning: "Precious gemstone shimmer with haughty confidence.",
        tags: ["opal", "gemstone", "bold"],
      },
      {
        username: "couture.rebel",
        meaning: "Defying conventional fashion with bespoke elegance.",
        tags: ["couture", "rebel", "fashion"],
      },
      {
        username: "silent.supremacy",
        meaning: "Leading quietly without needing to raise your voice.",
        tags: ["silent", "supremacy", "leader"],
      },
      {
        username: "astral.empress",
        meaning: "Celestial authority governing personal destiny.",
        tags: ["astral", "empress", "celestial"],
      },
      {
        username: "poison.and.silk",
        meaning: "Deadly wit enveloped in luxurious grace.",
        tags: ["poison", "silk", "feisty"],
      },
      {
        username: "venom.couture",
        meaning: "High fashion aesthetic with a lethal bite.",
        tags: ["venom", "couture", "sharp"],
      },
      {
        username: "sovereign.muse",
        meaning: "Artistic inspiration governed only by yourself.",
        tags: ["sovereign", "muse", "art"],
      },
      {
        username: "luxe.defiance",
        meaning: "Refusing to compromise your refined tastes.",
        tags: ["luxe", "defiance", "refined"],
      },
      {
        username: "ivory.rebel.x",
        meaning: "Clean, pristine aesthetic with an unconventional edge.",
        tags: ["ivory", "rebel", "clean"],
      },
      {
        username: "onyx.monarch.she",
        meaning: "Black gemstone elegance symbolizing strength.",
        tags: ["onyx", "monarch", "strength"],
      },
      {
        username: "velour.venom",
        meaning: "Soft texture concealing razor-sharp assertiveness.",
        tags: ["velour", "venom", "feisty"],
      },
      {
        username: "crown.unbroken",
        meaning: "Unshakable self-esteem that never shatters.",
        tags: ["crown", "unbroken", "resilience"],
      },
      {
        username: "nocturne.reign",
        meaning: "Midnight sovereign presence shining under neon.",
        tags: ["nocturne", "reign", "midnight"],
      },
      {
        username: "auric.splendor",
        meaning: "Radiating golden splendor and untouchable poise.",
        tags: ["auric", "splendor", "golden"],
      },
      {
        username: "vogue.assassin",
        meaning: "Killing bad vibes with runway precision.",
        tags: ["vogue", "assassin", "runway"],
      },
      {
        username: "scarlet.monarchy",
        meaning: "Deep red passion backed by sovereign authority.",
        tags: ["scarlet", "monarchy", "passion"],
      },
      {
        username: "silk.strangler",
        meaning: "Subtle elegance that leaves critics breathless.",
        tags: ["silk", "subtle", "breathtaking"],
      },
      {
        username: "chiffon.fury",
        meaning: "Delicate aesthetic harboring formidable power.",
        tags: ["chiffon", "fury", "powerful"],
      },
      {
        username: "pearl.dictator",
        meaning: "Luminous white pearl with an unyielding iron will.",
        tags: ["pearl", "iron will", "dignity"],
      },
      {
        username: "regal.dissonance",
        meaning: "Standing out beautifully from ordinary crowds.",
        tags: ["regal", "dissonance", "unique"],
      },
      {
        username: "satin.imperium",
        meaning: "An empire built on smoothness and strength.",
        tags: ["satin", "imperium", "empire"],
      },
    ],
  },
  {
    id: "aesthetic",
    label: "Aesthetic & Soft Girl",
    emoji: "🌸",
    description:
      "Dreamy, pastel, and poetic instagram names for girls who love golden hour, journaling, and soft aesthetics.",
    usernames: [
      {
        username: "velvet.aurora",
        meaning: "Soft luxury meets celestial light — top aesthetic instagram names for girls.",
        tags: ["soft", "dreamy", "unique"],
      },
      {
        username: "lunette.rose",
        meaning: "Little moon + rose — French-inspired, romantic instagram names for girls.",
        tags: ["french", "romantic", "aesthetic"],
      },
      {
        username: "cloud.petal",
        meaning: "Effortlessly soft — combines gentle visual elements.",
        tags: ["soft", "minimal", "gentle"],
      },
      {
        username: "seren.glow",
        meaning: "Serene glow — calm, aesthetic, and luminous handle for girls.",
        tags: ["calm", "glow", "peaceful"],
      },
      {
        username: "misty.verse",
        meaning: "Poetic and atmospheric — for creative female creators.",
        tags: ["poetic", "creative", "misty"],
      },
      {
        username: "bloom.haze",
        meaning: "Flowers in soft focus — an aesthetic username that feels visual.",
        tags: ["floral", "dreamy", "visual"],
      },
      {
        username: "ivory.drift",
        meaning: "Clean whites and gentle movement — elegant aesthetic energy.",
        tags: ["clean", "elegant", "soft"],
      },
      {
        username: "dusk.petals",
        meaning: "Golden hour flowers — specific enough to feel personal.",
        tags: ["golden hour", "floral", "warm"],
      },
      {
        username: "flora.mist",
        meaning: "Nature and atmosphere — effortless aesthetic instagram names for girls.",
        tags: ["nature", "dreamy", "flora"],
      },
      {
        username: "opal.whisper",
        meaning: "Rare gemstone energy meets quiet understated beauty.",
        tags: ["gemstone", "quiet", "rare"],
      },
      {
        username: "silver.lune",
        meaning: "Silver moon in French — minimal, mysterious, aesthetic.",
        tags: ["moon", "french", "minimal"],
      },
      {
        username: "pastel.noir",
        meaning: "Contradiction of soft pastels with dark moody tension.",
        tags: ["contradiction", "pastel", "dark"],
      },
      {
        username: "misty.petrichor",
        meaning: "The damp, earthy fragrance of rain on cedar.",
        tags: ["petrichor", "mist", "rain"],
      },
      {
        username: "peachy.reverie",
        meaning: "Sun-warmed peach tones and soft afternoon daydreams.",
        tags: ["peach", "reverie", "soft"],
      },
      {
        username: "lunar.poetess",
        meaning: "Verses written by the cool luminescence of the moon.",
        tags: ["lunar", "poetess", "night"],
      },
      {
        username: "honeyed.solitude",
        meaning: "Sweet, golden moments spent in quiet peaceful bliss.",
        tags: ["honey", "solitude", "peace"],
      },
      {
        username: "celestial.gossamer",
        meaning: "Delicate as spun cobwebs under morning stars.",
        tags: ["celestial", "gossamer", "stars"],
      },
      {
        username: "lavender.sigh",
        meaning: "A fragrant breath of calm amidst daily chaos.",
        tags: ["lavender", "calm", "fragrant"],
      },
      {
        username: "cloud.whisperer",
        meaning: "Gentle thoughts floating across pastel skies.",
        tags: ["cloud", "whisper", "sky"],
      },
      {
        username: "amber.serenade",
        meaning: "Warm, honeyed melodies of sunset golden hour.",
        tags: ["amber", "serenade", "sunset"],
      },
      {
        username: "vintage.cameo",
        meaning: "Antique porcelain beauty with timeless charm.",
        tags: ["vintage", "cameo", "porcelain"],
      },
      {
        username: "rosewater.relic",
        meaning: "Fragrant memories bottled in hand-blown glass.",
        tags: ["rosewater", "relic", "fragrant"],
      },
      {
        username: "opaline.drift",
        meaning: "Iridescent shifting light over calm coastal water.",
        tags: ["opaline", "drift", "iridescent"],
      },
      {
        username: "silk.sonnet",
        meaning: "Poetic stanzas woven into flowing mulberry fabric.",
        tags: ["silk", "sonnet", "poetry"],
      },
      {
        username: "fawn.freckles",
        meaning: "Gentle woodland innocence and natural charm.",
        tags: ["fawn", "freckles", "woodland"],
      },
      {
        username: "lilac.lullaby",
        meaning: "Soft floral lullaby soothing tired evening thoughts.",
        tags: ["lilac", "lullaby", "floral"],
      },
      {
        username: "cotton.candor",
        meaning: "Honest, sweet simplicity wrapped in white clouds.",
        tags: ["cotton", "candor", "white"],
      },
      {
        username: "cinnamon.muse",
        meaning: "Warm spice and cozy knit sweater aesthetics.",
        tags: ["cinnamon", "spice", "sweater"],
      },
      {
        username: "dewdrop.diaries",
        meaning: "Morning reflections captured on fresh spring leaves.",
        tags: ["dewdrop", "journal", "spring"],
      },
      {
        username: "paper.cranes.xo",
        meaning: "A thousand folded wishes flying toward the sun.",
        tags: ["paper", "crane", "wishes"],
      },
      {
        username: "porcelain.petal",
        meaning: "Fragile botanical art displayed in warm light.",
        tags: ["porcelain", "petal", "art"],
      },
      {
        username: "tea.and.tapestry",
        meaning: "Slow afternoons surrounded by books and weaving.",
        tags: ["tea", "tapestry", "books"],
      },
      {
        username: "sunlit.haze",
        meaning: "Dreamy golden hour rays filtering through linen.",
        tags: ["sunlit", "haze", "linen"],
      },
      {
        username: "cherry.blossom.drift",
        meaning: "Pink sakura petals dancing in the April breeze.",
        tags: ["sakura", "drift", "spring"],
      },
      {
        username: "almond.milk.glow",
        meaning: "Creamy neutral minimalism with a soft inner glow.",
        tags: ["almond", "cream", "minimal"],
      },
      {
        username: "starling.flight",
        meaning: "A murmuration of dark wings across dusky sky.",
        tags: ["starling", "flight", "dusk"],
      },
      {
        username: "vanilla.nocturne",
        meaning: "Sweet late-night thoughts whispered in bed.",
        tags: ["vanilla", "nocturne", "midnight"],
      },
      {
        username: "cozy.cardigan.club",
        meaning: "Oversized knitted comfort and steaming mugs.",
        tags: ["cardigan", "knit", "cozy"],
      },
      {
        username: "meadow.whisper",
        meaning: "Wild grasses murmuring secrets to summer winds.",
        tags: ["meadow", "whisper", "summer"],
      },
      {
        username: "sage.and.starlight",
        meaning: "Herbal clarity combined with celestial beauty.",
        tags: ["sage", "starlight", "herbal"],
      },
      {
        username: "dahlia.dreaming",
        meaning: "Vibrant autumn blossoms lost in gentle thought.",
        tags: ["dahlia", "autumn", "blossom"],
      },
      {
        username: "pearl.reverie",
        meaning: "Lustrous ocean treasure formed from patient time.",
        tags: ["pearl", "ocean", "lustre"],
      },
      {
        username: "driftwood.dreams",
        meaning: "Weathered sea wood resting on peaceful shores.",
        tags: ["driftwood", "coastal", "calm"],
      },
      {
        username: "misty.meadowlark",
        meaning: "Singing sweet songs in the early dawn mist.",
        tags: ["misty", "songbird", "dawn"],
      },
      {
        username: "chiffon.cloud",
        meaning: "Sheer airy fabric floating on gentle thermals.",
        tags: ["chiffon", "cloud", "air"],
      },
      {
        username: "golden.glaze",
        meaning: "Warm afternoon glaze poured over honeyed memories.",
        tags: ["golden", "glaze", "warmth"],
      },
      {
        username: "blushing.peony",
        meaning: "Soft ruffled pink petals opening to sunlight.",
        tags: ["peony", "blushing", "pink"],
      },
      {
        username: "seashell.sonnet",
        meaning: "Echoes of the vast ocean held in a spiral shell.",
        tags: ["seashell", "ocean", "sonnet"],
      },
      {
        username: "whimsical.willow",
        meaning: "Graceful branches trailing in crystal clear brooks.",
        tags: ["willow", "graceful", "brook"],
      },
      {
        username: "linen.and.lunar",
        meaning: "Clean bedsheets under the watchful night moon.",
        tags: ["linen", "lunar", "clean"],
      },
      {
        username: "buttercup.bloom",
        meaning: "Cheerful yellow wildflower glowing with joy.",
        tags: ["buttercup", "yellow", "joy"],
      },
      {
        username: "hazel.hymn",
        meaning: "Warm earthy tones singing a sacred nature hymn.",
        tags: ["hazel", "hymn", "earth"],
      },
      {
        username: "violet.vow",
        meaning: "A quiet promise made under early spring twilight.",
        tags: ["violet", "twilight", "spring"],
      },
      {
        username: "cashmere.clouds",
        meaning: "Soft luxurious warmth floating above the horizon.",
        tags: ["cashmere", "cloud", "luxury"],
      },
      {
        username: "apricot.afternoon",
        meaning: "Sweet sunlit fruit savored in a quiet orchard.",
        tags: ["apricot", "orchard", "fruit"],
      },
      {
        username: "starlit.sanctuary",
        meaning: "A sacred haven guarded by constellations.",
        tags: ["starlit", "sanctuary", "stars"],
      },
      {
        username: "moonstone.mist",
        meaning: "Milky blue opalescence shimmering in moonlight.",
        tags: ["moonstone", "mist", "blue"],
      },
      {
        username: "blossom.breeze",
        meaning: "Sweet floral air announcing the arrival of spring.",
        tags: ["blossom", "breeze", "spring"],
      },
      {
        username: "quiet.quartz",
        meaning: "Clear crystal energy focusing pure light.",
        tags: ["quartz", "crystal", "clarity"],
      },
      {
        username: "saffron.sunset",
        meaning: "Warm golden rays over mountain horizons.",
        tags: ["saffron", "sunset", "golden"],
      },
      {
        username: "whimsical.wren",
        meaning: "Tiny songbird singing through spring rain.",
        tags: ["wren", "songbird", "rain"],
      },
      {
        username: "lunar.lagoon.xo",
        meaning: "Calm midnight waters reflecting star clusters.",
        tags: ["lagoon", "lunar", "stars"],
      },
      {
        username: "sepia.whispers",
        meaning: "Nostalgic warm tones echoing through old books.",
        tags: ["sepia", "whispers", "nostalgia"],
      },
      {
        username: "lunar.haze.x",
        meaning: "Dreamy moonlit mist over quiet lavender fields.",
        tags: ["lunar", "haze", "dreamy"],
      },
      {
        username: "poetic.solitude.she",
        meaning: "Finding peace and rhythm in quiet afternoon tea.",
        tags: ["poetic", "solitude", "tea"],
      },
      {
        username: "petal.drift.co",
        meaning: "Sakura blossoms drifting on gentle autumn breezes.",
        tags: ["petal", "drift", "sakura"],
      },
      {
        username: "dusk.and.poetry",
        meaning: "The intersection of twilight colors and deep verses.",
        tags: ["dusk", "poetry", "twilight"],
      },
      {
        username: "linen.and.light",
        meaning: "Sunlight falling softly on freshly ironed cotton sheets.",
        tags: ["linen", "light", "morning"],
      },
      {
        username: "candid.reverie",
        meaning: "Unrehearsed daydream caught on 35mm film.",
        tags: ["candid", "reverie", "film"],
      },
      {
        username: "meadow.sonnet",
        meaning: "A wildflower field whispering rhythmic music.",
        tags: ["meadow", "sonnet", "nature"],
      },
      {
        username: "pastel.horizon.x",
        meaning: "Soft sherbet sunsets dissolving into pastel dusk.",
        tags: ["pastel", "horizon", "sunset"],
      },
      {
        username: "vintage.marigold",
        meaning: "Golden retro blossoms preserved between diary pages.",
        tags: ["vintage", "marigold", "diary"],
      },
      {
        username: "wistful.willow",
        meaning: "Gentle weeping willow branches swaying over water.",
        tags: ["wistful", "willow", "calm"],
      },
      {
        username: "amber.nostalgia",
        meaning: "Warm late afternoon sun reflecting on antique mirrors.",
        tags: ["amber", "nostalgia", "antique"],
      },
      {
        username: "lavender.sonata",
        meaning: "Soft calming melodies played at twilight.",
        tags: ["lavender", "sonata", "peaceful"],
      },
      {
        username: "golden.reverie.she",
        meaning: "A dreamy girl enveloped in golden hour illumination.",
        tags: ["golden", "reverie", "golden hour"],
      },
      {
        username: "porcelain.dusk",
        meaning: "Fragile, porcelain twilight before the stars wake up.",
        tags: ["porcelain", "dusk", "evening"],
      },
      {
        username: "hazel.sonnet",
        meaning: "Warm brown eye reflections captured in verse.",
        tags: ["hazel", "sonnet", "eyes"],
      },
      {
        username: "velvet.cider",
        meaning: "Cozy autumn beverage sipped by open rain windows.",
        tags: ["velvet", "cider", "autumn"],
      },
      {
        username: "seraphic.echo",
        meaning: "Angelic resonance lingering in quiet spaces.",
        tags: ["seraphic", "echo", "ethereal"],
      },
      {
        username: "sunlit.mariposa",
        meaning: "Butterfly basking in early morning sunbeams.",
        tags: ["sunlit", "mariposa", "butterfly"],
      },
      {
        username: "cloud.calligraphy",
        meaning: "Wind drawing cursive shapes in white clouds.",
        tags: ["cloud", "calligraphy", "sky"],
      },
      {
        username: "dewy.aurora",
        meaning: "Morning dew catching the first pink rays of dawn.",
        tags: ["dewy", "aurora", "dawn"],
      },
      {
        username: "moonflower.hush",
        meaning: "Night-blooming flower opening in complete silence.",
        tags: ["moonflower", "hush", "night"],
      },
      {
        username: "rosy.tinted.days",
        meaning: "Seeing the sweetness and kindness in everyday moments.",
        tags: ["rosy", "kindness", "gentle"],
      },
      {
        username: "silken.nocturne",
        meaning: "Smooth nighttime lullaby drifting through cedar trees.",
        tags: ["silken", "nocturne", "night"],
      },
      {
        username: "ethereal.dandelion",
        meaning: "Wishes blowing across green grassy hills.",
        tags: ["ethereal", "dandelion", "wishes"],
      },
    ],
  },
  {
    id: "classy",
    label: "Classy & Luxury Parisian",
    emoji: "💎",
    description:
      "Sophisticated, high-fashion, and elegant instagram names for girls with luxury lifestyle feeds.",
    usernames: [
      {
        username: "luxe.mademoiselle",
        meaning: "French elegance meets luxury — reads like a high-fashion magazine.",
        tags: ["french", "luxury", "fashion"],
      },
      {
        username: "chic.monochrome",
        meaning: "Minimal, sophisticated, Parisian-coded fashion aesthetic.",
        tags: ["chic", "minimal", "parisian"],
      },
      {
        username: "haute.reverie",
        meaning: "High fashion + daydream in French — stylish and poetic.",
        tags: ["fashion", "dreamy", "french"],
      },
      {
        username: "satin.silhouette",
        meaning: "Smooth fabric and sharp lines — beautifully visual and classy.",
        tags: ["classy", "visual", "fabric"],
      },
      {
        username: "couture.muse",
        meaning: "Fashion inspiration personified — perfect for style influencers.",
        tags: ["fashion", "muse", "couture"],
      },
      {
        username: "velour.editorial",
        meaning: "Rich texture meets magazine polish — sophisticated lifestyle handle.",
        tags: ["magazine", "polish", "luxury"],
      },
      {
        username: "maison.aurielle",
        meaning: "Golden fashion house persona with high-end European appeal.",
        tags: ["gold", "house", "luxury"],
      },
      {
        username: "charlotte.vogue",
        meaning: "Classic timeless name paired with modern fashion editorial authority.",
        tags: ["classic", "vogue", "fashion"],
      },
      {
        username: "silken.atelier",
        meaning: "Artisanal silk workshop aesthetic for luxury lifestyle creators.",
        tags: ["silk", "atelier", "luxury"],
      },
      {
        username: "parisian.pearl",
        meaning: "Understated vintage luxury reflecting French minimalism.",
        tags: ["pearl", "parisian", "classy"],
      },
      {
        username: "mademoiselle.luxe",
        meaning: "Refined Parisian luxury with an effortless wave.",
        tags: ["parisian", "luxury", "classy"],
      },
      {
        username: "haute.heritage",
        meaning: "Old-money pedigree and classical aesthetic values.",
        tags: ["heritage", "old money", "classy"],
      },
      {
        username: "monochrome.muse",
        meaning: "Timeless black and white high-fashion elegance.",
        tags: ["monochrome", "muse", "fashion"],
      },
      {
        username: "vogue.silhouette",
        meaning: "Clean structural lines worthy of magazine covers.",
        tags: ["vogue", "silhouette", "chic"],
      },
      {
        username: "palais.de.rose",
        meaning: "Palatial rose gardens blooming in historic Paris.",
        tags: ["palais", "rose", "french"],
      },
      {
        username: "couture.chronicle",
        meaning: "A journal documenting timeless fashion mastery.",
        tags: ["couture", "journal", "fashion"],
      },
      {
        username: "atelier.elena",
        meaning: "Crafted with artisanal care in a sunlit atelier.",
        tags: ["atelier", "artisan", "classy"],
      },
      {
        username: "chambord.chic",
        meaning: "Renaissance chateau grandeur meets modern styling.",
        tags: ["chateau", "grandeur", "chic"],
      },
      {
        username: "riviera.radiance",
        meaning: "Sunbathing on the French Riviera in oversized shades.",
        tags: ["riviera", "coastal", "luxury"],
      },
      {
        username: "bourgeois.babe",
        meaning: "Sophisticated urban elegance with cultural depth.",
        tags: ["bourgeois", "urban", "elegance"],
      },
      {
        username: "sartorial.sophie",
        meaning: "Tailored perfection in bespoke tweed and silk.",
        tags: ["sartorial", "tailored", "classy"],
      },
      {
        username: "vendome.velvet",
        meaning: "Jeweled luxury from the heart of Place Vendôme.",
        tags: ["vendome", "jewelry", "luxury"],
      },
      {
        username: "elysee.grace",
        meaning: "Presidential poise and impeccable diplomatic grace.",
        tags: ["elysee", "grace", "poise"],
      },
      {
        username: "maison.celeste",
        meaning: "A celestial fashion house founded on pure elegance.",
        tags: ["maison", "celeste", "chic"],
      },
      {
        username: "rue.saint.honore",
        meaning: "The pinnacle of Parisian luxury shopping streets.",
        tags: ["parisian", "street", "luxury"],
      },
      {
        username: "classic.camellia",
        meaning: "Coco’s favorite white blossom of pure perfection.",
        tags: ["camellia", "chanel", "classic"],
      },
      {
        username: "grand.duchess.vibes",
        meaning: "Aristocratic elegance with sovereign charm.",
        tags: ["duchess", "aristocracy", "classy"],
      },
      {
        username: "tweed.and.tiaras",
        meaning: "Savile row tailoring crowned with royal sparkle.",
        tags: ["tweed", "tiara", "royal"],
      },
      {
        username: "belle.epoque.muse",
        meaning: "The golden age of European art and optimism.",
        tags: ["belle epoque", "art", "muse"],
      },
      {
        username: "cannes.cinema",
        meaning: "Red carpet glamour along the Mediterranean shore.",
        tags: ["cannes", "glamour", "cinema"],
      },
      {
        username: "champagne.chiffon",
        meaning: "Effervescent golden joy draped in flowing silk.",
        tags: ["champagne", "chiffon", "luxury"],
      },
      {
        username: "ritz.and.roses",
        meaning: "Five-star hotel luxury and fragrant morning blooms.",
        tags: ["ritz", "roses", "hotel"],
      },
      {
        username: "silhouette.sophia",
        meaning: "Graceful curves outlined against grand salon light.",
        tags: ["silhouette", "salon", "grace"],
      },
      {
        username: "soiree.sovereign",
        meaning: "Commanding every gala and dinner party with charm.",
        tags: ["soiree", "gala", "charm"],
      },
      {
        username: "opera.garnier.x",
        meaning: "Gilded balconies and soaring classical melodies.",
        tags: ["opera", "garnier", "culture"],
      },
      {
        username: "cashmere.colonnade",
        meaning: "Walking past classical marble pillars in knit luxury.",
        tags: ["cashmere", "marble", "classy"],
      },
      {
        username: "monaco.muse",
        meaning: "Grand prix excitement paired with yacht elegance.",
        tags: ["monaco", "yacht", "elegance"],
      },
      {
        username: "haute.horology",
        meaning: "Appreciating mechanical perfection in Swiss watches.",
        tags: ["watches", "precision", "luxury"],
      },
      {
        username: "baroque.bliss",
        meaning: "Ornate golden frames and deep velvet upholstery.",
        tags: ["baroque", "ornate", "art"],
      },
      {
        username: "sorbonne.sophisticate",
        meaning: "Ivy-league intellect paired with runway styling.",
        tags: ["intellect", "sorbonne", "chic"],
      },
      {
        username: "caviar.and.couture",
        meaning: "Fine dining and front-row fashion week seats.",
        tags: ["caviar", "couture", "exclusive"],
      },
      {
        username: "versailles.veil",
        meaning: "Gilded mirrors, fountains, and royal mystique.",
        tags: ["versailles", "royal", "gilded"],
      },
      {
        username: "chic.chignon",
        meaning: "Neatly pinned hair and pearls on the collarbone.",
        tags: ["chignon", "pearls", "chic"],
      },
      {
        username: "parisian.pave",
        meaning: "Cobblestones glistening after light afternoon rain.",
        tags: ["parisian", "cobblestones", "rain"],
      },
      {
        username: "la.femme.moderne",
        meaning: "The progressive woman defined by grace and power.",
        tags: ["moderne", "woman", "grace"],
      },
      {
        username: "regal.reminiscence",
        meaning: "Fond memories of chandeliers and ballgowns.",
        tags: ["regal", "ballgown", "memory"],
      },
      {
        username: "diamond.debonair",
        meaning: "Polished brilliance that illuminates high society.",
        tags: ["diamond", "brilliance", "classy"],
      },
      {
        username: "emerald.estate",
        meaning: "Vast manicured gardens and ancestral stone manors.",
        tags: ["emerald", "estate", "manor"],
      },
      {
        username: "saint.tropez.sun",
        meaning: "Sun-kissed luxury along exclusive private beaches.",
        tags: ["st tropez", "beach", "sun"],
      },
      {
        username: "bourbon.blossom",
        meaning: "Historic royal blooms from an ancient dynasty.",
        tags: ["bourbon", "royal", "history"],
      },
      {
        username: "couture.curator",
        meaning: "Collecting exquisite vintage garments and jewelry.",
        tags: ["curator", "vintage", "fashion"],
      },
      {
        username: "haute.hostess",
        meaning: "Welcoming society with Michelin-grade warmth.",
        tags: ["hostess", "dinner", "hospitality"],
      },
      {
        username: "tuxedo.tales",
        meaning: "Evening galas and timeless black-tie silhouettes.",
        tags: ["tuxedo", "black tie", "gala"],
      },
      {
        username: "lux.limousine",
        meaning: "Gliding silently through nocturnal city avenues.",
        tags: ["luxury", "limo", "city"],
      },
      {
        username: "chateau.charm",
        meaning: "Vintage wine cellars, stone hearths, and grace.",
        tags: ["chateau", "wine", "vintage"],
      },
      {
        username: "parisian.patina",
        meaning: "The dignified aging of bronze statues and stone.",
        tags: ["patina", "bronze", "paris"],
      },
      {
        username: "imperial.iris",
        meaning: "The royal flower of French monarchs and queens.",
        tags: ["iris", "flower", "imperial"],
      },
      {
        username: "majestic.mannequin",
        meaning: "Flawless runway poise in every public step.",
        tags: ["runway", "mannequin", "poise"],
      },
      {
        username: "parisian.poise",
        meaning: "Timeless grace walking along the Seine at dusk.",
        tags: ["parisian", "poise", "seine"],
      },
      {
        username: "monaco.mistress",
        meaning: "Yacht club luxury and champagne sunsets.",
        tags: ["monaco", "luxury", "sunset"],
      },
      {
        username: "dior.dreaming",
        meaning: "Vintage new-look silhouettes in grand ballrooms.",
        tags: ["dior", "fashion", "vintage"],
      },
      {
        username: "atelier.noor",
        meaning: "Creative designer studio radiating pure inner light.",
        tags: ["atelier", "noor", "designer"],
      },
      {
        username: "genevieve.rose",
        meaning: "Historic French nobility paired with blooming charm.",
        tags: ["genevieve", "rose", "french"],
      },
      {
        username: "haute.aurora",
        meaning: "High couture sunrise illuminating city penthouses.",
        tags: ["haute", "aurora", "couture"],
      },
      {
        username: "chiffon.athena",
        meaning: "Wise goddess wrapped in delicate designer fabrics.",
        tags: ["athena", "chiffon", "wisdom"],
      },
      {
        username: "belgravia.belle",
        meaning: "London high-society elegance with quiet charm.",
        tags: ["belgravia", "belle", "london"],
      },
      {
        username: "parisian.pearls",
        meaning: "Classic strand of pearls worn with tailored blazers.",
        tags: ["parisian", "pearls", "classic"],
      },
      {
        username: "couture.camellia",
        meaning: "The iconic luxury flower representing perfection.",
        tags: ["couture", "camellia", "luxury"],
      },
      {
        username: "elegance.unveiled",
        meaning: "Natural beauty that requires zero loud makeup.",
        tags: ["elegance", "natural", "poise"],
      },
      {
        username: "duchess.silhouette",
        meaning: "Regal posture that commands respect effortlessly.",
        tags: ["duchess", "silhouette", "regal"],
      },
      {
        username: "venetian.velvet",
        meaning: "Gondola reflections under historic Italian lanterns.",
        tags: ["venetian", "velvet", "italy"],
      },
      {
        username: "saint.germain.girl",
        meaning: "Philosophical cafe conversations in Saint-Germain.",
        tags: ["saint germain", "cafe", "intellect"],
      },
      {
        username: "cashmere.poise",
        meaning: "Softest pure cashmere worn with supreme confidence.",
        tags: ["cashmere", "poise", "soft"],
      },
      {
        username: "soho.monarch",
        meaning: "Artistic neighborhood ruler with discerning aesthetic taste.",
        tags: ["soho", "monarch", "taste"],
      },
      {
        username: "royale.ophelia",
        meaning: "Noble heroine possessing deep emotional wisdom.",
        tags: ["royale", "ophelia", "heroine"],
      },
      {
        username: "boulevard.noor",
        meaning: "Luminous city strolls along wide tree-lined avenues.",
        tags: ["boulevard", "noor", "avenue"],
      },
      {
        username: "palais.madame",
        meaning: "Lady of the palace who oversees cultural salons.",
        tags: ["palais", "madame", "salon"],
      },
      {
        username: "elysee.elegance",
        meaning: "Presidential grade refinement and impeccable manners.",
        tags: ["elysee", "elegance", "refinement"],
      },
      {
        username: "symphony.de.luxe",
        meaning: "Harmonious blend of opulence, music, and art.",
        tags: ["symphony", "luxe", "harmony"],
      },
      {
        username: "astor.heritage",
        meaning: "Old-money pedigree defined by quiet philanthropy.",
        tags: ["astor", "heritage", "old money"],
      },
      {
        username: "cambridge.couture",
        meaning: "Academic intellect combined with stylish fashion.",
        tags: ["cambridge", "couture", "intellect"],
      },
      {
        username: "vanderbilt.vibe",
        meaning: "Grand historic luxury carried with relaxed modern ease.",
        tags: ["vanderbilt", "luxury", "ease"],
      },
    ],
  },
  {
    id: "cute",
    label: "Cute & Sweet Bubbly",
    emoji: "🧸",
    description:
      "Charming, cute, and sweet instagram names for girls that radiate friendly positivity.",
    usernames: [
      {
        username: "boba.babe",
        meaning: "Trendy, sweet, universally loved — cute lifestyle handle.",
        tags: ["cute", "trendy", "lifestyle"],
      },
      {
        username: "cherry.puff",
        meaning: "Fruity and light — brings to mind pastel aesthetics and sweetness.",
        tags: ["sweet", "pastel", "light"],
      },
      {
        username: "honey.bunny.x",
        meaning: "Classic cute terms with modern clean suffix.",
        tags: ["classic cute", "playful", "sweet"],
      },
      {
        username: "peachy.keen.co",
        meaning: "Vintage phrase turned fresh — happy, bright, friendly.",
        tags: ["happy", "vintage", "bright"],
      },
      {
        username: "matcha.mochi",
        meaning: "Japanese dessert aesthetic — trendy, green-coded, very cute.",
        tags: ["japanese", "trendy", "cute"],
      },
      {
        username: "daisy.doodle",
        meaning: "Playful, lighthearted, artistic — friendly creative girl handle.",
        tags: ["creative", "playful", "friendly"],
      },
      {
        username: "bunny.bliss",
        meaning: "Playful warmth and pure joy in a soft, memorable handle.",
        tags: ["bunny", "bliss", "cute"],
      },
      {
        username: "cookie.crumble.x",
        meaning: "Sweet bakery-inspired aesthetic handle for foodies and vloggers.",
        tags: ["bakery", "sweet", "cute"],
      },
      {
        username: "angelic.sprinkles",
        meaning: "Wholesome innocence paired with colorful sparkle.",
        tags: ["angel", "sprinkles", "cute"],
      },
      {
        username: "strawberry.glow",
        meaning: "Fresh summer berry freshness with healthy radiant skin vibes.",
        tags: ["strawberry", "glow", "cute"],
      },
      {
        username: "honey.bunny.co",
        meaning: "Sweet hopping joy and warm clover fields.",
        tags: ["bunny", "honey", "cute"],
      },
      {
        username: "sugar.plum.fairy",
        meaning: "Dancing through winter daydreams on light toes.",
        tags: ["sugarplum", "fairy", "sweet"],
      },
      {
        username: "mochi.munchkin",
        meaning: "Soft, chewy sweetness wrapped in powdered sugar.",
        tags: ["mochi", "sweet", "kawaii"],
      },
      {
        username: "boba.bliss.xo",
        meaning: "Tapioca pearls, sweet milk tea, and pure smile.",
        tags: ["boba", "milktea", "bliss"],
      },
      {
        username: "pudding.pop.x",
        meaning: "Creamy sweet treat that brightens any rainy day.",
        tags: ["pudding", "sweet", "fun"],
      },
      {
        username: "cutie.clementine",
        meaning: "Citrus sunshine in a tiny, sweet package.",
        tags: ["clementine", "citrus", "cute"],
      },
      {
        username: "strawberry.swirl.xo",
        meaning: "Ribbons of ruby berries folded into vanilla cream.",
        tags: ["strawberry", "vanilla", "sweet"],
      },
      {
        username: "dimple.doll",
        meaning: "Cheeks that crater into smiles at the slightest joke.",
        tags: ["dimple", "doll", "smile"],
      },
      {
        username: "button.nose.babe",
        meaning: "Adorable features and a heart full of sunshine.",
        tags: ["button", "nose", "adorable"],
      },
      {
        username: "pixie.paws",
        meaning: "Tiny magical footprints through morning dew.",
        tags: ["pixie", "magic", "tiny"],
      },
      {
        username: "biscuit.baby",
        meaning: "Warm, golden, buttery comfort fresh from the oven.",
        tags: ["biscuit", "warm", "cozy"],
      },
      {
        username: "cuddle.cupcake",
        meaning: "Frosted sweetness made for warm comforting hugs.",
        tags: ["cupcake", "cuddle", "frosting"],
      },
      {
        username: "marshmallow.muse",
        meaning: "Fluffy white clouds toasted over golden campfires.",
        tags: ["marshmallow", "fluffy", "toasted"],
      },
      {
        username: "sparkle.sprout",
        meaning: "A tiny green shoot reaching eagerly for sunshine.",
        tags: ["sprout", "sparkle", "green"],
      },
      {
        username: "gummy.bear.glow",
        meaning: "Colorful, bouncy positivity that brightens moods.",
        tags: ["gummybear", "candy", "bright"],
      },
      {
        username: "polka.dot.princess",
        meaning: "Vintage playful patterns and swirling summer skirts.",
        tags: ["polkadot", "princess", "patterns"],
      },
      {
        username: "sprinkle.squad",
        meaning: "Rainbow sugar grains making everything a party.",
        tags: ["sprinkles", "rainbow", "party"],
      },
      {
        username: "peachy.puff",
        meaning: "Pastel clouds of sweet peach fuzz in the sun.",
        tags: ["peach", "puff", "soft"],
      },
      {
        username: "twinkle.toes.x",
        meaning: "Dancing around the kitchen in fuzzy pink slippers.",
        tags: ["twinkle", "slippers", "dance"],
      },
      {
        username: "bubblegum.bae",
        meaning: "Sweet pink bubbles popped with a cheeky grin.",
        tags: ["bubblegum", "pink", "cheeky"],
      },
      {
        username: "lollipop.lane",
        meaning: "A cobblestone street paved with fruit candies.",
        tags: ["lollipop", "candy", "sweet"],
      },
      {
        username: "fudge.fairy",
        meaning: "Crafting decadent chocolate miracles in secret.",
        tags: ["fudge", "chocolate", "fairy"],
      },
      {
        username: "caramel.kiss",
        meaning: "Warm liquid gold dripped over ice cream sundaes.",
        tags: ["caramel", "kiss", "gold"],
      },
      {
        username: "macaron.magic",
        meaning: "Delicate almond meringues filled with ganache.",
        tags: ["macaron", "french", "baking"],
      },
      {
        username: "butterscotch.baby",
        meaning: "Old-fashioned sweetness that melts on your tongue.",
        tags: ["butterscotch", "candy", "comfort"],
      },
      {
        username: "toffee.twinkle",
        meaning: "Crunchy roasted sweetness catching candle rays.",
        tags: ["toffee", "crunch", "sweet"],
      },
      {
        username: "cherry.cheeks",
        meaning: "Natural rosy blush from brisk winter breezes.",
        tags: ["cherry", "cheeks", "blush"],
      },
      {
        username: "dolly.daydream",
        meaning: "Porcelain innocence lost in pleasant memories.",
        tags: ["dolly", "daydream", "innocent"],
      },
      {
        username: "sunflower.sweetie",
        meaning: "Turning yellow petals toward the warm afternoon.",
        tags: ["sunflower", "sweetie", "yellow"],
      },
      {
        username: "cotton.tail.club",
        meaning: "Gentle woodland bunnies rustling through clover.",
        tags: ["bunny", "cotton", "nature"],
      },
      {
        username: "waffle.warmth",
        meaning: "Crisp golden grids filled with pure maple syrup.",
        tags: ["waffle", "maple", "brunch"],
      },
      {
        username: "cookie.crumb.co",
        meaning: "Sweet evidence of midnight baking adventures.",
        tags: ["cookie", "baking", "sweet"],
      },
      {
        username: "berry.blush",
        meaning: "Wild blackberries staining fingertips in August.",
        tags: ["berry", "blush", "summer"],
      },
      {
        username: "honeycomb.heart",
        meaning: "Hexagonal architecture filled with amber gold.",
        tags: ["honeycomb", "heart", "amber"],
      },
      {
        username: "jellybean.joy",
        meaning: "A handful of colorful flavors bringing big smiles.",
        tags: ["jellybean", "candy", "joy"],
      },
      {
        username: "angel.fluff",
        meaning: "Soft white angel feathers floating on warm breezes.",
        tags: ["angel", "fluff", "white"],
      },
      {
        username: "kitten.whisker",
        meaning: "Gentle tickles and soft purrs on sleepy afternoons.",
        tags: ["kitten", "whisker", "purr"],
      },
      {
        username: "panda.paws.x",
        meaning: "Clumsy black and white hugs and bamboo crunches.",
        tags: ["panda", "clumsy", "cute"],
      },
      {
        username: "teddy.bear.tea",
        meaning: "Holding tea parties with beloved childhood plushies.",
        tags: ["teddy", "teaparty", "plush"],
      },
      {
        username: "snowdrop.sweet",
        meaning: "The first brave white flower poking through snow.",
        tags: ["snowdrop", "winter", "brave"],
      },
      {
        username: "sugar.dust.fairy",
        meaning: "Icing sugar drifting over warm holiday pastries.",
        tags: ["sugar", "pastry", "holiday"],
      },
      {
        username: "cinnamon.swirl.bae",
        meaning: "Spicy warmth baked into golden breakfast dough.",
        tags: ["cinnamon", "swirl", "breakfast"],
      },
      {
        username: "peppermint.pop",
        meaning: "Crisp cooling sweetness waking up the morning.",
        tags: ["peppermint", "crisp", "fresh"],
      },
      {
        username: "raspberry.ripple",
        meaning: "Vibrant crimson ribbons swirling through ice cream.",
        tags: ["raspberry", "icecream", "red"],
      },
      {
        username: "cloudlet.cute",
        meaning: "A tiny solitary white cloud drifting over hills.",
        tags: ["cloudlet", "sky", "tiny"],
      },
      {
        username: "tulip.twirl",
        meaning: "Bright spring cups dancing in fresh rain showers.",
        tags: ["tulip", "spring", "rain"],
      },
      {
        username: "blossom.baby.xo",
        meaning: "A gentle petal unfolding with morning gratitude.",
        tags: ["blossom", "petal", "gratitude"],
      },
      {
        username: "pixie.puff.xo",
        meaning: "Tiny sweet magical dust floating on breezes.",
        tags: ["pixie", "magic", "sweet"],
      },
      {
        username: "cinnamon.cub",
        meaning: "Warm cozy hugs and autumn apple cider.",
        tags: ["cinnamon", "cozy", "autumn"],
      },
      {
        username: "sugar.sprout",
        meaning: "Sweet little blossom greeting the warm morning.",
        tags: ["sugar", "blossom", "morning"],
      },
      {
        username: "honey.blossom.x",
        meaning: "Sweet clover honey drizzled over fresh flower petals.",
        tags: ["honey", "blossom", "sweet"],
      },
      {
        username: "boba.and.blushes",
        meaning: "Sharing brown sugar boba tea while blushing sweetly.",
        tags: ["boba", "blush", "cute"],
      },
      {
        username: "peachy.snuggles",
        meaning: "Warm flannel blankets on chilly Sunday mornings.",
        tags: ["peachy", "snuggles", "cozy"],
      },
      {
        username: "marshmallow.puff.she",
        meaning: "Puffy, soft, sweet treat that brightens every mood.",
        tags: ["marshmallow", "puff", "soft"],
      },
      {
        username: "strawberry.twinkle",
        meaning: "Sparkling sweet berry smiles catching the light.",
        tags: ["strawberry", "twinkle", "smile"],
      },
      {
        username: "cherry.mochi.box",
        meaning: "Chewy pink rice cake with sweet cherry surprise.",
        tags: ["cherry", "mochi", "kawaii"],
      },
      {
        username: "cookie.dough.fairy",
        meaning: "Whimsical baker sharing sweet sprinkles of joy.",
        tags: ["cookie dough", "fairy", "baker"],
      },
      {
        username: "vanilla.bean.cuddle",
        meaning: "Warm vanilla scent on oversized soft hoodies.",
        tags: ["vanilla", "cuddle", "hoodie"],
      },
      {
        username: "buttercup.giggles",
        meaning: "Golden cheerful laughter ringing through gardens.",
        tags: ["buttercup", "giggles", "cheerful"],
      },
      {
        username: "sugarplum.petal",
        meaning: "Delicate winter candy sweet and sparkling.",
        tags: ["sugarplum", "petal", "candy"],
      },
      {
        username: "cloudberry.kisses",
        meaning: "Rare arctic berry bringing tender sweetness.",
        tags: ["cloudberry", "kisses", "sweet"],
      },
      {
        username: "pudding.pop.girl",
        meaning: "Joyful sweet snack personality that everyone loves.",
        tags: ["pudding", "pop", "joyful"],
      },
      {
        username: "sparkle.bunny.x",
        meaning: "Adorable energetic bunny hopping through daisies.",
        tags: ["sparkle", "bunny", "playful"],
      },
      {
        username: "cotton.candy.whisper",
        meaning: "Pastel carnival confection dissolving on tongue.",
        tags: ["cotton candy", "whisper", "carnival"],
      },
      {
        username: "daisy.freckles",
        meaning: "Sun-kissed summer freckles sprinkled across cheeks.",
        tags: ["daisy", "freckles", "summer"],
      },
      {
        username: "cupcake.cutie.in",
        meaning: "Frosted mini cake decorated with colorful sprinkles.",
        tags: ["cupcake", "cutie", "frosting"],
      },
      {
        username: "bambi.winks",
        meaning: "Wide gentle fawn eyes blinking with innocence.",
        tags: ["bambi", "winks", "gentle"],
      },
      {
        username: "peaches.and.posies",
        meaning: "Sweet orchard fruit paired with springtime bouquets.",
        tags: ["peaches", "posies", "spring"],
      },
      {
        username: "pixie.dust.dreams",
        meaning: "Tiny magical sparkles turning wishes into reality.",
        tags: ["pixie dust", "dreams", "magic"],
      },
      {
        username: "bubblegum.tiara",
        meaning: "Fun-loving candy princess blowing cheerful bubbles.",
        tags: ["bubblegum", "tiara", "cheerful"],
      },
      {
        username: "cinnamon.button",
        meaning: "Warm, spicy, and cute as a tiny button.",
        tags: ["cinnamon", "button", "warm"],
      },
      {
        username: "honeycomb.hearts",
        meaning: "Hexagonal sweet cells brimming with golden love.",
        tags: ["honeycomb", "hearts", "golden"],
      },
      {
        username: "sweetpea.smiles",
        meaning: "Delicate climbing blossom that brings fragrant joy.",
        tags: ["sweetpea", "smiles", "fragrant"],
      },
      {
        username: "lollipop.lullaby",
        meaning: "Sweet bedtime melodies that inspire happy dreams.",
        tags: ["lollipop", "lullaby", "dreamy"],
      },
      {
        username: "doodle.darling",
        meaning: "Heart drawings in notebook margins during study hall.",
        tags: ["doodle", "darling", "study"],
      },
    ],
  },
  {
    id: "desi",
    label: "Desi & Indian Princess",
    emoji: "👑",
    description:
      "Culturally rich, royal, and modern instagram names for girls celebrating Desi heritage and swag.",
    usernames: [
      {
        username: "noor.eclipse",
        meaning: "Arabic/Urdu for divine light + cosmic event — stunning cultural blend.",
        tags: ["urdu", "cultural", "light"],
      },
      {
        username: "rani.glow",
        meaning:
          "Hindi for queen + modern luminous finish — stylish attitude names for instagram for girl.",
        tags: ["hindi", "queen", "desi"],
      },
      {
        username: "ishq.mode",
        meaning: "Urdu for profound love + modern digital term — culturally rich.",
        tags: ["urdu", "love", "rich"],
      },
      {
        username: "desi.dreamgirl",
        meaning: "Proud of heritage, romantic, instantly recognizable to South Asian audience.",
        tags: ["desi", "proud", "heritage"],
      },
      {
        username: "kudiyee.swag",
        meaning: "Punjabi girl swag — bold, vibrant, and full of festive energy.",
        tags: ["punjabi", "swag", "attitude"],
      },
      {
        username: "mehendi.vibes",
        meaning: "Celebratory, cultural, visual — great for fashion and wedding content.",
        tags: ["cultural", "fashion", "wedding"],
      },
      {
        username: "brown.girl.bloom",
        meaning: "Representation and growth in one inspiring three-word combination.",
        tags: ["desi", "growth", "empowering"],
      },
      {
        username: "zoya.reign",
        meaning: "Loving life and ruling with grace and poise.",
        tags: ["zoya", "reign", "desi"],
      },
      {
        username: "afreen.glam",
        meaning: "Praise and beauty in Urdu with chic modern makeup finish.",
        tags: ["afreen", "glam", "desi"],
      },
      {
        username: "nazaakat.x",
        meaning: "Delicacy, elegance, and refined Royal Awadhi charm.",
        tags: ["elegance", "urdu", "desi"],
      },
      {
        username: "noor.e.jahan",
        meaning: "The illuminating light of the entire cosmos.",
        tags: ["noor", "urdu", "desi"],
      },
      {
        username: "rani.sahiba.x",
        meaning: "Regal title of respected Indian queenhood.",
        tags: ["rani", "royal", "queen"],
      },
      {
        username: "gulabi.aankhen",
        meaning: "Poetic rose-tinted eyes celebrated in retro songs.",
        tags: ["gulabi", "retro", "song"],
      },
      {
        username: "jhumka.wali.she",
        meaning: "Dancing silver earrings framing a radiant smile.",
        tags: ["jhumka", "silver", "desi"],
      },
      {
        username: "bindi.and.braids",
        meaning: "Traditional round forehead art and woven locks.",
        tags: ["bindi", "braids", "culture"],
      },
      {
        username: "roop.ki.rani",
        meaning: "The queen of natural beauty and poise.",
        tags: ["roop", "rani", "beauty"],
      },
      {
        username: "chaandni.raat",
        meaning: "Silver moonlight bathing historic palace courtyards.",
        tags: ["chaandni", "moonlight", "palace"],
      },
      {
        username: "kundan.princess",
        meaning: "Pure gold and gem craftsmanship fit for a bride.",
        tags: ["kundan", "jewelry", "bridal"],
      },
      {
        username: "zardozi.zoya",
        meaning: "Intricate gold thread embroidery on royal velvet.",
        tags: ["zardozi", "embroidery", "luxury"],
      },
      {
        username: "chand.ka.tukda",
        meaning: "A glowing slice of the moon brought down to earth.",
        tags: ["chand", "moon", "poetry"],
      },
      {
        username: "ghunghroo.magic",
        meaning: "Musical bell chimes with every classical Kathak step.",
        tags: ["ghunghroo", "kathak", "dance"],
      },
      {
        username: "sundari.swag",
        meaning: "Classic Indian feminine grace mixed with swagger.",
        tags: ["sundari", "swag", "grace"],
      },
      {
        username: "mehendi.madam",
        meaning: "Dark henna patterns telling stories on palms.",
        tags: ["mehendi", "henna", "culture"],
      },
      {
        username: "nazakat.noor",
        meaning: "Exquisite delicate refinement in movement and voice.",
        tags: ["nazakat", "refinement", "urdu"],
      },
      {
        username: "reshmi.zulfen",
        meaning: "Silken black tresses blowing in the monsoon air.",
        tags: ["reshmi", "silk", "monsoon"],
      },
      {
        username: "palkon.ki.chhaon",
        meaning: "The gentle, protective shade of dark eyelashes.",
        tags: ["palkon", "shade", "eyes"],
      },
      {
        username: "afsana.ki.rani",
        meaning: "The leading lady of an enchanting romantic tale.",
        tags: ["afsana", "story", "romance"],
      },
      {
        username: "dulhan.diaries",
        meaning: "Documenting wedding grandeur, silks, and tears of joy.",
        tags: ["dulhan", "wedding", "silk"],
      },
      {
        username: "payal.ki.jhankar",
        meaning: "The gentle musical melody of silver anklets.",
        tags: ["payal", "anklet", "melody"],
      },
      {
        username: "sharma.ki.shaan",
        meaning: "The pride, dignity, and heritage of her lineage.",
        tags: ["shaan", "pride", "dignity"],
      },
      {
        username: "anarkali.aura",
        meaning: "Flared silhouette twirling in Mughal palace halls.",
        tags: ["anarkali", "mughal", "flair"],
      },
      {
        username: "chashmish.queen",
        meaning: "Spectacled beauty with deep intellectual depth.",
        tags: ["chashmish", "intellect", "queen"],
      },
      {
        username: "nawabzadi.x",
        meaning: "Daughter of nawabs carrying timeless courtesy.",
        tags: ["nawab", "heritage", "courtesy"],
      },
      {
        username: "khwaab.e.kash",
        meaning: "A breathtaking vision that captivates the dreamer.",
        tags: ["khwaab", "dream", "vision"],
      },
      {
        username: "marigold.maiden",
        meaning: "Fragrant yellow blossoms strung for festive doors.",
        tags: ["marigold", "festive", "culture"],
      },
      {
        username: "gajra.glow",
        meaning: "Jasmine flower wreaths tucked into braided hair.",
        tags: ["gajra", "jasmine", "fragrant"],
      },
      {
        username: "choli.chic",
        meaning: "Embroidered ethnic blouses paired with flared skirts.",
        tags: ["choli", "ethnic", "fashion"],
      },
      {
        username: "dupattowali",
        meaning: "Swirling colorful silk veils catching wind.",
        tags: ["dupatta", "silk", "color"],
      },
      {
        username: "kashmir.ki.kali",
        meaning: "The rare, delicate blossom of snow-capped valleys.",
        tags: ["kashmir", "snow", "flower"],
      },
      {
        username: "banaras.ki.shaan",
        meaning: "Woven golden borders from ancient holy looms.",
        tags: ["banaras", "silk", "looms"],
      },
      {
        username: "rajasthani.roop",
        meaning: "Mirror work and vibrant desert colors.",
        tags: ["rajasthani", "mirror", "desert"],
      },
      {
        username: "shahi.shringar",
        meaning: "Royal sixteen adornments of traditional beauty.",
        tags: ["shahi", "royal", "adornment"],
      },
      {
        username: "begum.sahiba",
        meaning: "Dignified Muslim noblewoman with graceful poise.",
        tags: ["begum", "noble", "dignity"],
      },
      {
        username: "sitara.e.subah",
        meaning: "The bright morning star welcoming the sunrise.",
        tags: ["sitara", "star", "morning"],
      },
      {
        username: "surma.nain",
        meaning: "Kohl-lined eyes holding oceans of unspoken depth.",
        tags: ["surma", "kohl", "eyes"],
      },
      {
        username: "tamanna.e.dil",
        meaning: "The deepest cherished longing of the heart.",
        tags: ["tamanna", "longing", "heart"],
      },
      {
        username: "jannat.ki.pari",
        meaning: "An angelic creature hailing from celestial gardens.",
        tags: ["jannat", "angel", "celestial"],
      },
      {
        username: "parveen.princess",
        meaning: "Pleiades star cluster shining with royal grace.",
        tags: ["parveen", "stars", "princess"],
      },
      {
        username: "alizeh.airs",
        meaning: "Gentle sacred winds carrying prayers of joy.",
        tags: ["alizeh", "wind", "prayer"],
      },
      {
        username: "zohra.jabeen",
        meaning: "Forehead that radiates the bright light of Venus.",
        tags: ["zohra", "venus", "light"],
      },
      {
        username: "fiza.ki.khushbu",
        meaning: "The fresh, rejuvenating scent of spring breezes.",
        tags: ["fiza", "spring", "scent"],
      },
      {
        username: "shehnai.shades",
        meaning: "Festive celebration sounds echoing through homes.",
        tags: ["shehnai", "festive", "music"],
      },
      {
        username: "heer.e.ranjha",
        meaning: "The immortal legendary heroine of eternal Punjabi love.",
        tags: ["heer", "punjabi", "love"],
      },
      {
        username: "banno.ki.saheli",
        meaning: "The bride's closest confidante and party soul.",
        tags: ["banno", "bestie", "shaadi"],
      },
      {
        username: "rangoli.reign",
        meaning: "Geometric colored powders welcoming prosperity.",
        tags: ["rangoli", "festive", "art"],
      },
      {
        username: "diya.ki.roshni",
        meaning: "Clay lamp flame banishing all dark corners.",
        tags: ["diya", "light", "diwali"],
      },
      {
        username: "soorma.wali",
        meaning: "Bold kohl-rimmed eyes ready to conquer the world.",
        tags: ["soorma", "bold", "eyes"],
      },
      {
        username: "dastaan.e.noor",
        meaning: "An epic tale written in beams of golden sunlight.",
        tags: ["dastaan", "noor", "epic"],
      },
      {
        username: "kundan.kali",
        meaning: "Uncut diamond blossom shining in palace halls.",
        tags: ["kundan", "diamond", "palace"],
      },
      {
        username: "nazm.e.jahan",
        meaning: "A poetic stanza celebrating celestial beauty.",
        tags: ["nazm", "poetry", "urdu"],
      },
      {
        username: "shahi.sitara",
        meaning: "Royal star illuminating the evening sky.",
        tags: ["shahi", "sitara", "royal"],
      },
      {
        username: "gulabi.noor.she",
        meaning: "Pink radiant glow celebrating Indian feminine grace.",
        tags: ["gulabi", "noor", "desi"],
      },
      {
        username: "jhumka.and.dreams",
        meaning: "Traditional silver bell earrings chiming with aspirations.",
        tags: ["jhumka", "dreams", "traditional"],
      },
      {
        username: "banno.re.swag",
        meaning: "Traditional wedding bride swagger that outshines everyone.",
        tags: ["banno", "swag", "bride"],
      },
      {
        username: "kajal.and.confidence",
        meaning: "Deep kohl-rimmed eyes backed by fearless ambition.",
        tags: ["kajal", "confidence", "kohl"],
      },
      {
        username: "kesari.kudi",
        meaning: "Saffron-spirited Punjabi girl with golden heart.",
        tags: ["kesari", "kudi", "punjabi"],
      },
      {
        username: "chandni.chowk.chic",
        meaning: "Old Delhi traditional vibrant fashion meets modern chic.",
        tags: ["chandni chowk", "chic", "delhi"],
      },
      {
        username: "payal.ki_jhankar",
        meaning: "Silver anklet bells making musical steps.",
        tags: ["payal", "jhankar", "anklet"],
      },
      {
        username: "mehendi.musings",
        meaning: "Intricate henna patterns holding secret bridal stories.",
        tags: ["mehendi", "henna", "stories"],
      },
      {
        username: "marigold.rani",
        meaning: "Queen crowned with sacred festive genda phool.",
        tags: ["marigold", "rani", "festive"],
      },
      {
        username: "chunari.chills",
        meaning: "Flying crimson dupatta catching the mountain breeze.",
        tags: ["chunari", "dupatta", "crimson"],
      },
      {
        username: "desi.ghungroo.groove",
        meaning: "Classical Kathak dance ankle bells in rhythm.",
        tags: ["ghungroo", "kathak", "dance"],
      },
      {
        username: "banarasi.glow",
        meaning: "Golden zari thread reflections of handwoven silk sarees.",
        tags: ["banarasi", "silk", "glow"],
      },
      {
        username: "roohani.kudi",
        meaning: "Soulful, deeply spiritual girl with loving manners.",
        tags: ["roohani", "soulful", "spiritual"],
      },
      {
        username: "kundan.kisses",
        meaning: "Precious uncut gemstone jewelry reflecting regal pride.",
        tags: ["kundan", "jewelry", "regal"],
      },
      {
        username: "chanderi.charm",
        meaning: "Lightweight sheer fabric elegance from Madhya Pradesh.",
        tags: ["chanderi", "charm", "fabric"],
      },
      {
        username: "sufi.shehzadi",
        meaning: "Mystic poetic soul singing devotional melodies.",
        tags: ["sufi", "shehzadi", "poetic"],
      },
      {
        username: "resham.ki.dori",
        meaning: "Unbreakable bond of pure silk thread and loyalty.",
        tags: ["resham", "silk", "loyalty"],
      },
      {
        username: "morni.banki",
        meaning: "Graceful peacock gait celebrating Indian beauty.",
        tags: ["morni", "peacock", "grace"],
      },
      {
        username: "bindi.and.bliss",
        meaning: "Small red forehead dot symbolizing third-eye intuition.",
        tags: ["bindi", "bliss", "intuition"],
      },
      {
        username: "zafrani.tevar",
        meaning: "Saffron-rich royal attitude that warms every soul.",
        tags: ["zafrani", "tevar", "saffron"],
      },
      {
        username: "phulkari.princess",
        meaning: "Embroidered flower gardens blooming on Punjabi shawls.",
        tags: ["phulkari", "princess", "punjabi"],
      },
      {
        username: "sharbati.nain",
        meaning: "Sweet golden syrup eyes filled with poetry.",
        tags: ["sharbati", "nain", "eyes"],
      },
      {
        username: "ittar.and.adaab",
        meaning: "Fragrant rose perfume paired with respectful greetings.",
        tags: ["ittar", "adaab", "manners"],
      },
      {
        username: "heer.di.shaan",
        meaning: "The immortal romantic pride of Punjab.",
        tags: ["heer", "shaan", "romance"],
      },
    ],
  },
  {
    id: "short",
    label: "Short & Punchy Handles",
    emoji: "⚡",
    description:
      "Ultra-short, high-impact instagram names for girls under 8 characters for clean branding.",
    usernames: [
      {
        username: "nova.xo",
        meaning: "Exploding star + sweet signoff — 7 characters, unforgettable.",
        tags: ["short", "space", "punchy"],
      },
      {
        username: "cleo.x",
        meaning: "Cleopatra-coded, bold, 6 characters. Instant authority.",
        tags: ["short", "regal", "bold"],
      },
      {
        username: "luna.z",
        meaning: "Moon imagery with rare letter suffix — 6 characters.",
        tags: ["short", "moon", "modern"],
      },
      {
        username: "zoe.co",
        meaning: "Short name + co — sounds like a personal brand or studio.",
        tags: ["brand", "clean", "short"],
      },
      {
        username: "mia.lune",
        meaning: "Short name + French moon — 8 characters, perfectly balanced.",
        tags: ["french", "short", "balanced"],
      },
      {
        username: "aya.raw",
        meaning: "Aya + raw authenticity — 7 characters, artistic edge.",
        tags: ["artistic", "raw", "short"],
      },
      {
        username: "eva.st",
        meaning: "Compact minimalist handle for creators and photographers.",
        tags: ["minimal", "short", "clean"],
      },
      {
        username: "kai.femme",
        meaning: "Modern unisex front paired with French feminine elegance.",
        tags: ["modern", "femme", "short"],
      },
      {
        username: "ria.xo",
        meaning: "Three letters, infinite chic charm.",
        tags: ["short", "chic", "clean"],
      },
      {
        username: "ivy.co",
        meaning: "Botanical evergreen climbing clean walls.",
        tags: ["botanical", "clean", "short"],
      },
      {
        username: "mia.art",
        meaning: "Artistic creative profile suffix.",
        tags: ["art", "creative", "short"],
      },
      {
        username: "zoe.hq",
        meaning: "Headquarters of a modern visionary.",
        tags: ["hq", "modern", "visionary"],
      },
      {
        username: "lux.she",
        meaning: "Light, luxury, and female sovereignty.",
        tags: ["light", "luxury", "she"],
      },
      {
        username: "noor.x",
        meaning: "Single word meaning divine celestial light.",
        tags: ["noor", "light", "divine"],
      },
      {
        username: "ava.luxe",
        meaning: "Timeless bird-like grace in four letters.",
        tags: ["ava", "luxe", "grace"],
      },
      {
        username: "liv.raw",
        meaning: "Living life with zero filters or pretenses.",
        tags: ["live", "raw", "clean"],
      },
      {
        username: "tea.babe",
        meaning: "Simple, sweet, and comforting.",
        tags: ["tea", "babe", "sweet"],
      },
      {
        username: "sol.fem",
        meaning: "Sunlight radiating from female energy.",
        tags: ["sun", "female", "energy"],
      },
      {
        username: "rue.mode",
        meaning: "Street fashion distilled into seven letters.",
        tags: ["mode", "fashion", "street"],
      },
      {
        username: "faye.xo",
        meaning: "Fairy-like magic signing off with hugs.",
        tags: ["fairy", "magic", "short"],
      },
      {
        username: "jade.co",
        meaning: "Precious green gemstone bringing luck.",
        tags: ["jade", "gem", "luck"],
      },
      {
        username: "luna.st",
        meaning: "Moon goddess governing nocturnal tides.",
        tags: ["moon", "goddess", "lunar"],
      },
      {
        username: "rose.xo",
        meaning: "The queen of flowers in four letters.",
        tags: ["rose", "flower", "queen"],
      },
      {
        username: "iris.co",
        meaning: "Goddess of the rainbow and eye beauty.",
        tags: ["iris", "rainbow", "beauty"],
      },
      {
        username: "dawn.she",
        meaning: "The first light of a brand-new day.",
        tags: ["dawn", "light", "morning"],
      },
      {
        username: "star.xo",
        meaning: "A celestial point of navigation.",
        tags: ["star", "celestial", "point"],
      },
      {
        username: "gem.luxe",
        meaning: "Cut and polished to brilliant perfection.",
        tags: ["gem", "polished", "luxe"],
      },
      {
        username: "sky.raw",
        meaning: "Boundless open horizons with no ceiling.",
        tags: ["sky", "open", "raw"],
      },
      {
        username: "ora.st",
        meaning: "Prayer and gold in ancient Latin roots.",
        tags: ["gold", "prayer", "latin"],
      },
      {
        username: "dia.mode",
        meaning: "Daylight fashion and sparkling clarity.",
        tags: ["day", "clarity", "fashion"],
      },
      {
        username: "elys.x",
        meaning: "Paradise on earth in four letters.",
        tags: ["paradise", "earth", "short"],
      },
      {
        username: "belle.st",
        meaning: "Beautiful French feminine presence.",
        tags: ["belle", "french", "beautiful"],
      },
      {
        username: "chlo.xo",
        meaning: "Blooming green sprout of new life.",
        tags: ["bloom", "green", "life"],
      },
      {
        username: "vera.co",
        meaning: "Truth, faith, and authentic reality.",
        tags: ["truth", "faith", "authentic"],
      },
      {
        username: "mira.she",
        meaning: "Wonderful peace gazing into the mirror.",
        tags: ["wonder", "peace", "mirror"],
      },
      {
        username: "nora.luxe",
        meaning: "Light honor and modern Scandinavian chic.",
        tags: ["light", "honor", "chic"],
      },
      {
        username: "tara.st",
        meaning: "Star guiding ships across dark oceans.",
        tags: ["star", "ocean", "guide"],
      },
      {
        username: "maya.raw",
        meaning: "Illusion, magic, and boundless creativity.",
        tags: ["magic", "illusion", "art"],
      },
      {
        username: "zara.co",
        meaning: "Princess and radiant dawn in Arabic roots.",
        tags: ["princess", "dawn", "radiant"],
      },
      {
        username: "kiwi.xo",
        meaning: "Zesty, sweet, and playfully unconventional.",
        tags: ["fruit", "zesty", "fun"],
      },
      {
        username: "leia.she",
        meaning: "Beloved royal leader among the stars.",
        tags: ["leader", "stars", "royal"],
      },
      {
        username: "cleo.co",
        meaning: "Pride of the father, legacy of Egypt.",
        tags: ["pride", "legacy", "egypt"],
      },
      {
        username: "suki.st",
        meaning: "Beloved sweetheart in Japanese aesthetics.",
        tags: ["beloved", "sweetheart", "japan"],
      },
      {
        username: "aria.raw",
        meaning: "A soaring operatic melody sung solo.",
        tags: ["melody", "opera", "music"],
      },
      {
        username: "freya.x",
        meaning: "Norse goddess of love, beauty, and gold.",
        tags: ["norse", "gold", "goddess"],
      },
      {
        username: "yuki.co",
        meaning: "Snow and happiness in clean kanji roots.",
        tags: ["snow", "happiness", "clean"],
      },
      {
        username: "tess.luxe",
        meaning: "Harvester of abundance and joy.",
        tags: ["harvest", "abundance", "joy"],
      },
      {
        username: "mila.she",
        meaning: "Gracious and dear to all who meet her.",
        tags: ["gracious", "dear", "kind"],
      },
      {
        username: "kaia.raw",
        meaning: "Pure sea earth in Hawaiian roots.",
        tags: ["sea", "earth", "pure"],
      },
      {
        username: "lila.st",
        meaning: "Night beauty and delicate lilac blooms.",
        tags: ["night", "lilac", "beauty"],
      },
      {
        username: "nina.co",
        meaning: "Little girl with immense inner strength.",
        tags: ["strength", "little", "power"],
      },
      {
        username: "elba.she",
        meaning: "Historic island sovereignty.",
        tags: ["island", "sovereign", "history"],
      },
      {
        username: "fleur.xo",
        meaning: "A single perfect flower of French charm.",
        tags: ["flower", "french", "charm"],
      },
      {
        username: "clio.luxe",
        meaning: "The muse of history and celebration.",
        tags: ["muse", "history", "celebration"],
      },
      {
        username: "gigi.mode",
        meaning: "Playful high-fashion runway energy.",
        tags: ["runway", "fashion", "energy"],
      },
      {
        username: "ada.luxe",
        meaning: "Noble beauty in three letters.",
        tags: ["ada", "noble", "luxe"],
      },
      {
        username: "sky.xo",
        meaning: "Infinite open blue ceiling.",
        tags: ["sky", "blue", "short"],
      },
      {
        username: "rio.she",
        meaning: "Rushing river finding freedom.",
        tags: ["rio", "river", "freedom"],
      },
      {
        username: "zara.raw",
        meaning: "Blooming blossom in her most authentic natural state.",
        tags: ["zara", "raw", "short"],
      },
      {
        username: "mira.fit",
        meaning: "Admirable, prosperous girl focused on health and vigor.",
        tags: ["mira", "fit", "healthy"],
      },
      {
        username: "tara.lux",
        meaning: "Shining celestial star emitting pure high luxury.",
        tags: ["tara", "lux", "star"],
      },
      {
        username: "neha.hq",
        meaning: "Loving dew drop running her personal headquarters.",
        tags: ["neha", "hq", "dew"],
      },
      {
        username: "ria.vibe",
        meaning: "River singer whose chill frequencies attract good vibes.",
        tags: ["ria", "vibe", "river"],
      },
      {
        username: "zia.glow",
        meaning: "Splendor and radiance lighting up dark rooms.",
        tags: ["zia", "glow", "light"],
      },
      {
        username: "dia.aura",
        meaning: "Daylight candle aura that dispels confusion.",
        tags: ["dia", "aura", "daylight"],
      },
      {
        username: "eva.pure",
        meaning: "The giver of life living with transparent purity.",
        tags: ["eva", "pure", "life"],
      },
      {
        username: "aya.bold",
        meaning: "Bird in flight making courageous life leaps.",
        tags: ["aya", "bold", "flight"],
      },
      {
        username: "kia.mode",
        meaning: "Season of joy operating at top executive mode.",
        tags: ["kia", "mode", "joy"],
      },
      {
        username: "lea.wild",
        meaning: "Lioness running free through open wild plains.",
        tags: ["lea", "wild", "lioness"],
      },
      {
        username: "nia.glow",
        meaning: "Purposeful ambition radiating outward.",
        tags: ["nia", "glow", "purpose"],
      },
      {
        username: "ria.silk",
        meaning: "Smooth flowing river stream of luxury.",
        tags: ["ria", "silk", "smooth"],
      },
      {
        username: "tia.luxe",
        meaning: "Aunt or princess carrying herself with high nobility.",
        tags: ["tia", "luxe", "noble"],
      },
      {
        username: "uma.calm",
        meaning: "Bright tranquil peace anchored in inner strength.",
        tags: ["uma", "calm", "strength"],
      },
      {
        username: "pia.soft",
        meaning: "Beloved companion bringing soft comfort.",
        tags: ["pia", "soft", "beloved"],
      },
      {
        username: "mia.edge",
        meaning: "Rebel sea child who dares to walk the outer line.",
        tags: ["mia", "edge", "rebel"],
      },
      {
        username: "sia.zen",
        meaning: "Victory won through serene meditation and silence.",
        tags: ["sia", "zen", "peace"],
      },
      {
        username: "ria.chic",
        meaning: "Effortlessly stylish girl on the move.",
        tags: ["ria", "chic", "style"],
      },
      {
        username: "liv.pure",
        meaning: "Life and protection cherished above gold.",
        tags: ["liv", "pure", "protection"],
      },
      {
        username: "ivy.lone",
        meaning: "Evergreen vine thriving independently on stone walls.",
        tags: ["ivy", "lone", "independent"],
      },
      {
        username: "ava.void",
        meaning: "Free bird gliding through the silent blue ether.",
        tags: ["ava", "void", "free"],
      },
      {
        username: "zoe.radiant",
        meaning: "Vibrant living heartbeat glowing with optimism.",
        tags: ["zoe", "radiant", "optimism"],
      },
      {
        username: "fay.wild",
        meaning: "Magical fairy spirit dancing with wild wind.",
        tags: ["fay", "wild", "magical"],
      },
      {
        username: "joy.echo",
        meaning: "Resounding happiness that bounces across communities.",
        tags: ["joy", "echo", "happy"],
      },
    ],
  },
];

export const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: "pink" as AccentColor,
  items: cat.usernames.map((item, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageMetadata = {
  title: "360+ Instagram Names for Girls (2026) – Aesthetic & Cute Ideas",
  description:
    "Find 360+ best Instagram names for girls and aesthetic Instagram username for girls. Copy cute, classy, and stylish Instagram ID names for girls in 1 click.",
  canonical: "https://www.biosstyle.com/usernames/instagram-username-for-girls",
  keywords: [
    "instagram username for girls",
    "instagram names for girls",
    "instagram username ideas",
    "best instagram handles 2026",
  ],
};

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "510+ Handles · Updated 2026",
    titlePrimary: "Instagram Names for Girls",
    titleSecondary: "Aesthetic, Cute & Classy Handles",
    subheading:
      "Discover 360+ handpicked Instagram names for girls. From dreamy soft girl vibes to classy Parisian handles, copy your favorite identity in 1 tap.",
    stats: [
      { value: "510+", label: "Girls Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "💅",
      title: "Combine Luxury with Fierce Words",
      text: "When selecting stylish attitude names for instagram for girl profiles, combine luxurious terms (velvet, silk, satin) with fierce words for unforgettable impact.",
    },
    {
      icon: "🌸",
      title: "Use Single-Dot Separators",
      text: "Top instagram names for girls use single-dot separators (e.g. @velvet.aurora) rather than multiple random digits for clean readability.",
    },
    {
      icon: "👑",
      title: "Desi & Cultural Elegance",
      text: "For Indian accounts, stylish attitude names for instagram for girl profiles like @rani.glow blend cultural pride with modern aesthetics.",
    },
    {
      icon: "⚡",
      title: "Subtle Clean Modifiers",
      text: "If your chosen handle is taken, add a clean suffix like .xo, .co, or .art to claim a unique identity without compromising elegance.",
    },
  ],

  faqs: [
    {
      question: "How do I choose the best instagram username for girls?",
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
    title: "360+ Instagram Names for Girls (2026) – Aesthetic & Cute Ideas",
    paragraphs: [
      "Your profile handle is the very first touchpoint when someone discovers your feed, visits your profile, or sees your comments. Choosing the right instagram names for girls establishes an effortless aesthetic tone that reflects your grace, charm, and unique personality.",
      "Our curated collection features hundreds of verified instagram username for girls options, ranging from poetic golden-hour combinations to clean instagram id names for girls formatted with single dots and clean letters for maximum mobile readability.",
    ],
  },
  contentType: "username",
  accentColor: "pink" as AccentColor,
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
