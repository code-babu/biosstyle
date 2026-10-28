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
    id: "classic",
    label: "Classic Aesthetic",
    emoji: "🎨",
    description: "Timeless aesthetic usernames blending vintage film, golden hour, and poetry.",
    usernames: [
      {
        username: "velvet.dawn",
        meaning: "Luxury texture meets morning light — a classic aesthetic username.",
        tags: ["soft", "classic", "poetic"],
      },
      {
        username: "lunar.solace",
        meaning: "Peace found in the quiet glow of moonlight.",
        tags: ["moon", "calm", "night"],
      },
      {
        username: "golden.wisp",
        meaning: "Delicate and warm, like sunlight through morning mist.",
        tags: ["gold", "warm", "morning"],
      },
      {
        username: "amber.reverie",
        meaning: "Dreamy nostalgic energy glowing with golden hues.",
        tags: ["amber", "dreamy", "vintage"],
      },
      {
        username: "petrichor.vibe",
        meaning: "The pleasant, earthy scent of rain on warm ground.",
        tags: ["rain", "nature", "earthy"],
      },
      {
        username: "solstice.whisper",
        meaning: "Deep seasonal magic with a quiet, poetic cadence.",
        tags: ["celestial", "magic", "poetic"],
      },
      {
        username: "opalescent.soul",
        meaning: "Shifting colors like an opal gemstone in soft light.",
        tags: ["gem", "aesthetic", "shimmer"],
      },
      {
        username: "celestial.drift",
        meaning: "Floating through stars with serene, effortless grace.",
        tags: ["space", "stars", "floating"],
      },
      {
        username: "velvet.reverie",
        meaning: "Rich, plush textures lost in afternoon daydreams.",
        tags: ["velvet", "reverie", "classic"],
      },
      {
        username: "amber.solace",
        meaning: "Warm golden solace found in quiet tea moments.",
        tags: ["amber", "solace", "peace"],
      },
      {
        username: "vintage.cameo.x",
        meaning: "An antique carved stone portrait from the Victorian era.",
        tags: ["vintage", "cameo", "antique"],
      },
      {
        username: "golden.glaze.she",
        meaning: "Afternoon honey light streaming across wood floors.",
        tags: ["golden", "glaze", "light"],
      },
      {
        username: "porcelain.poetry",
        meaning: "Fragile white ceramic elegance inscribed with verses.",
        tags: ["porcelain", "poetry", "fragile"],
      },
      {
        username: "chiffon.cloud.co",
        meaning: "Airy sheer fabric catching gentle summer breezes.",
        tags: ["chiffon", "cloud", "breeze"],
      },
      {
        username: "silk.sonnet.x",
        meaning: "Lines of poetry flowing like pure spun silk.",
        tags: ["silk", "sonnet", "words"],
      },
      {
        username: "seashell.serenade",
        meaning: "Listening to the distant tide held inside shells.",
        tags: ["seashell", "tide", "serenade"],
      },
      {
        username: "opal.orchard",
        meaning: "Iridescent shifting light through blooming apple trees.",
        tags: ["opal", "orchard", "trees"],
      },
      {
        username: "linen.and.lace",
        meaning: "Clean white bedsheets with antique hand-crocheted trim.",
        tags: ["linen", "lace", "clean"],
      },
      {
        username: "tea.and.tapestry.x",
        meaning: "Old stone castles, warm herbal tea, and loom art.",
        tags: ["tea", "tapestry", "castle"],
      },
      {
        username: "peony.patina",
        meaning: "Soft ruffled pink petals against weathered copper.",
        tags: ["peony", "patina", "blush"],
      },
      {
        username: "dahlia.dusk",
        meaning: "Late autumn blooms glowing in the twilight cold.",
        tags: ["dahlia", "dusk", "autumn"],
      },
      {
        username: "lavender.lore",
        meaning: "Ancient folklore passed down through herb gardens.",
        tags: ["lavender", "lore", "garden"],
      },
      {
        username: "misty.meadow.co",
        meaning: "Fog clinging to tall summer wild grasses.",
        tags: ["mist", "meadow", "grass"],
      },
      {
        username: "almond.bloom",
        meaning: "Pale fragrant petals opening on early spring branches.",
        tags: ["almond", "bloom", "spring"],
      },
      {
        username: "buttercup.breeze",
        meaning: "Wild yellow flowers dancing on sunny hillsides.",
        tags: ["buttercup", "yellow", "hill"],
      },
      {
        username: "celestial.gossamer.x",
        meaning: "Spiderwebs spun with morning dew and starlight.",
        tags: ["gossamer", "dew", "stars"],
      },
      {
        username: "rosemary.relic",
        meaning: "Fragrant memories kept alive through wild herbs.",
        tags: ["rosemary", "relic", "fragrant"],
      },
      {
        username: "whimsical.willow.x",
        meaning: "Graceful branches trailing into calm river pools.",
        tags: ["willow", "river", "peace"],
      },
      {
        username: "apricot.afternoon.x",
        meaning: "Golden fruit savored in the shade of orchards.",
        tags: ["apricot", "orchard", "sun"],
      },
      {
        username: "moonstone.mist.she",
        meaning: "Milky blue reflections on calm midnight lakes.",
        tags: ["moonstone", "mist", "blue"],
      },
      {
        username: "fawn.forest",
        meaning: "Gentle woodland creature resting in pine needles.",
        tags: ["fawn", "forest", "woodland"],
      },
      {
        username: "honeycomb.hymn",
        meaning: "Sacred geometry built by golden bees.",
        tags: ["honeycomb", "sacred", "golden"],
      },
      {
        username: "cotton.cloudlet",
        meaning: "A tiny puffy cloud floating across azure sky.",
        tags: ["cotton", "cloud", "sky"],
      },
      {
        username: "starlit.sanctuary.x",
        meaning: "A haven guarded by eternal planetary orbits.",
        tags: ["starlit", "sanctuary", "haven"],
      },
      {
        username: "violet.vow.co",
        meaning: "Gentle devotion sworn beneath spring twilight.",
        tags: ["violet", "vow", "twilight"],
      },
      {
        username: "dewdrop.dusk",
        meaning: "Evening moisture collecting on fragile rose petals.",
        tags: ["dewdrop", "dusk", "rose"],
      },
      {
        username: "hazel.harmony",
        meaning: "Warm brown eyes and soft acoustic guitar songs.",
        tags: ["hazel", "acoustic", "harmony"],
      },
      {
        username: "sepia.sonnet",
        meaning: "Old love letters preserved in antique cedar boxes.",
        tags: ["sepia", "sonnet", "letters"],
      },
      {
        username: "cashmere.calm",
        meaning: "Wrapping yourself in pure soft winter warmth.",
        tags: ["cashmere", "calm", "winter"],
      },
      {
        username: "sunlit.silhouette",
        meaning: "Outlined in radiant gold against the setting sun.",
        tags: ["sunlit", "silhouette", "gold"],
      },
      {
        username: "petal.and.parchment",
        meaning: "Dried wildflowers pressed between library books.",
        tags: ["petal", "parchment", "books"],
      },
      {
        username: "vintage.monolith",
        meaning: "Timeless architectural beauty preserved in amber.",
        tags: ["vintage", "monolith", "classic"],
      },
      {
        username: "sepia.silhouette",
        meaning: "Warm antique silhouette caught in afternoon light.",
        tags: ["sepia", "silhouette", "antique"],
      },
      {
        username: "heritage.echo",
        meaning: "Generational stories resounding in wooden halls.",
        tags: ["heritage", "echo", "history"],
      },
      {
        username: "antique.reverie",
        meaning: "Daydreaming surrounded by grandfather clocks and books.",
        tags: ["antique", "reverie", "nostalgia"],
      },
      {
        username: "quill.and.inkwell",
        meaning: "Writing slow handwritten letters by candlelight.",
        tags: ["quill", "inkwell", "writing"],
      },
      {
        username: "classical.serenade",
        meaning: "String quartet melodies echoing through courtyards.",
        tags: ["classical", "serenade", "music"],
      },
      {
        username: "marble.sonnet",
        meaning: "Sculpted poetry etched permanently into stone.",
        tags: ["marble", "sonnet", "poetry"],
      },
      {
        username: "vintage.chronicle",
        meaning: "Old newspaper archives recording forgotten miracles.",
        tags: ["vintage", "chronicle", "newspaper"],
      },
      {
        username: "golden.parchment",
        meaning: "Sun-bleached yellow pages holding secret wisdom.",
        tags: ["parchment", "golden", "wisdom"],
      },
      {
        username: "historic.solace",
        meaning: "Finding peace in ancient stone cathedral gardens.",
        tags: ["historic", "solace", "cathedral"],
      },
      {
        username: "retro.cartography",
        meaning: "Hand-drawn maps charting unexplored seas.",
        tags: ["cartography", "maps", "adventure"],
      },
      {
        username: "baroque.harmony",
        meaning: "Elaborate classical beauty in architecture and sound.",
        tags: ["baroque", "harmony", "ornate"],
      },
      {
        username: "sepia.nocturne",
        meaning: "Warm dark lullaby played on an old upright piano.",
        tags: ["sepia", "nocturne", "piano"],
      },
      {
        username: "renaissance.muse",
        meaning: "Inspiration that birthed historical masterpieces.",
        tags: ["renaissance", "muse", "art"],
      },
      {
        username: "analog.memorabilia",
        meaning: "Keepsakes, dried flowers, and ticket stubs saved.",
        tags: ["analog", "memorabilia", "nostalgia"],
      },
      {
        username: "vintage.compass.x",
        meaning: "Brass navigational compass pointing towards truth.",
        tags: ["compass", "vintage", "truth"],
      },
    ],
  },
  {
    id: "soft",
    label: "Soft Aesthetic",
    emoji: "🌸",
    description: "Pastel, sweet, and gentle aesthetic username for instagram ideas.",
    usernames: [
      {
        username: "peachy.cloud",
        meaning: "Sweet, pastel, and effortlessly gentle.",
        tags: ["peach", "pastel", "cute"],
      },
      {
        username: "honeyed.glow",
        meaning: "Warm, sweet radiance that draws people in naturally.",
        tags: ["honey", "warm", "glow"],
      },
      {
        username: "vanilla.haze",
        meaning: "Soft, creamy aesthetic with a dreamy, relaxed tempo.",
        tags: ["vanilla", "cozy", "soft"],
      },
      {
        username: "blushing.meadow",
        meaning: "Gentle pink blooms under open spring skies.",
        tags: ["nature", "pink", "floral"],
      },
      {
        username: "cotton.serene",
        meaning: "Light as air with an unbothered, calm interior.",
        tags: ["cotton", "peaceful", "clean"],
      },
      {
        username: "marshmallow.sky",
        meaning: "Puffy white clouds on a warm, pastel afternoon.",
        tags: ["cloud", "sky", "cute"],
      },
      {
        username: "dewdrop.fairy",
        meaning: "Tiny glistening drops in morning gardens.",
        tags: ["garden", "morning", "delicate"],
      },
      {
        username: "velvet.blossom",
        meaning: "Soft petals that feel rich and comforting to touch.",
        tags: ["floral", "velvet", "gentle"],
      },
      {
        username: "softie.peach",
        meaning: "Sun-ripened pastel peach tones and warm smiles.",
        tags: ["softie", "peach", "pastel"],
      },
      {
        username: "marshmallow.mist",
        meaning: "Fluffy white clouds over sweet warm cocoa.",
        tags: ["marshmallow", "fluffy", "cocoa"],
      },
      {
        username: "vanilla.velour",
        meaning: "Creamy, smooth comfort on cozy Sunday mornings.",
        tags: ["vanilla", "velour", "cozy"],
      },
      {
        username: "pastel.pixie.she",
        meaning: "Fairy dust sprinkled over mint green daydreams.",
        tags: ["pastel", "pixie", "magic"],
      },
      {
        username: "cloudlet.kiss",
        meaning: "A feather-light touch like morning mist on cheeks.",
        tags: ["cloudlet", "kiss", "feather"],
      },
      {
        username: "sugar.sprout.co",
        meaning: "A sweet tender green leaf greeting the light.",
        tags: ["sugar", "sprout", "tender"],
      },
      {
        username: "honey.drizzle.xo",
        meaning: "Golden sweetness poured over warm oatmeal.",
        tags: ["honey", "drizzle", "sweet"],
      },
      {
        username: "peachy.puff.she",
        meaning: "Delicate chiffon clouds in warm strawberry milk.",
        tags: ["peach", "chiffon", "strawberry"],
      },
      {
        username: "bubblegum.breeze",
        meaning: "Sweet playful scent drifting through carnival air.",
        tags: ["bubblegum", "sweet", "playful"],
      },
      {
        username: "cuddle.core",
        meaning: "The aesthetic of oversized hoodies and warm blankets.",
        tags: ["cuddle", "hoodie", "blanket"],
      },
      {
        username: "almond.aura",
        meaning: "Warm, nutty, creamy minimalism and calmness.",
        tags: ["almond", "cream", "calm"],
      },
      {
        username: "strawberry.sigh",
        meaning: "Gentle contentment savored with fresh sweet berries.",
        tags: ["strawberry", "gentle", "berries"],
      },
      {
        username: "daisy.drift",
        meaning: "Floating daisy heads in a bowl of clear rain.",
        tags: ["daisy", "drift", "rain"],
      },
      {
        username: "cozy.cardigan.she",
        meaning: "Soft knit wool keeping autumn breezes away.",
        tags: ["cardigan", "knit", "autumn"],
      },
      {
        username: "cherry.blossom.co",
        meaning: "Sakura petals swirling in the April breeze.",
        tags: ["sakura", "cherry", "spring"],
      },
      {
        username: "butterscotch.baby.x",
        meaning: "Nostalgic sweetness melting slowly on tongue.",
        tags: ["butterscotch", "sweet", "candy"],
      },
      {
        username: "toffee.twilight",
        meaning: "Rich golden caramel hues as the sun sets.",
        tags: ["toffee", "caramel", "sunset"],
      },
      {
        username: "mochi.muse.xo",
        meaning: "Soft, sweet, chewy perfection in pastel pink.",
        tags: ["mochi", "sweet", "pink"],
      },
      {
        username: "pudding.pop.she",
        meaning: "A cool sweet treat that brings childish delight.",
        tags: ["pudding", "sweet", "joy"],
      },
      {
        username: "dimple.darling",
        meaning: "Deep smiling cheeks that make the whole room warm.",
        tags: ["dimple", "smile", "warm"],
      },
      {
        username: "button.nose.xo",
        meaning: "Cute, adorable features and a heart of gold.",
        tags: ["button", "cute", "gold"],
      },
      {
        username: "fawn.freckles.she",
        meaning: "Natural sun kisses scattered across the nose.",
        tags: ["fawn", "freckles", "sun"],
      },
      {
        username: "lilac.lullaby.x",
        meaning: "Soft lavender melodies putting tired eyes to sleep.",
        tags: ["lilac", "lullaby", "sleep"],
      },
      {
        username: "cotton.candor.she",
        meaning: "Pure, gentle honesty wrapped in fluffy white.",
        tags: ["cotton", "candor", "white"],
      },
      {
        username: "cinnamon.muse.x",
        meaning: "Warm comforting aroma of autumn bakeries.",
        tags: ["cinnamon", "baking", "autumn"],
      },
      {
        username: "dewdrop.diaries.she",
        meaning: "Writing secret wishes on morning rose leaves.",
        tags: ["dewdrop", "journal", "wishes"],
      },
      {
        username: "paper.cranes.she",
        meaning: "A thousand folded wishes flying toward heaven.",
        tags: ["paper", "crane", "wishes"],
      },
      {
        username: "velvet.aurora.xo",
        meaning: "Soft warm northern lights dancing in pastel sky.",
        tags: ["velvet", "aurora", "pastel"],
      },
      {
        username: "porcelain.petal.x",
        meaning: "Delicate ceramic blossom made with master care.",
        tags: ["porcelain", "blossom", "art"],
      },
      {
        username: "tea.and.tapestry.she",
        meaning: "Quiet afternoons reading novels by stone hearths.",
        tags: ["tea", "novel", "hearth"],
      },
      {
        username: "sunlit.haze.she",
        meaning: "Dreamy golden beams cutting through sheer drapes.",
        tags: ["sunlit", "haze", "drapes"],
      },
      {
        username: "almond.milk.glow.x",
        meaning: "Nutritious creamy calm radiating through skin.",
        tags: ["almond", "cream", "glow"],
      },
      {
        username: "starling.flight.she",
        meaning: "A thousand dark wings wheeling across amber dusk.",
        tags: ["starling", "amber", "flight"],
      },
      {
        username: "cotton.cloud.drift",
        meaning: "Fluffy white clouds floating across azure sky.",
        tags: ["cotton", "cloud", "soft"],
      },
      {
        username: "pastel.lullaby",
        meaning: "Gentle whispers putting restless thoughts to sleep.",
        tags: ["pastel", "lullaby", "calm"],
      },
      {
        username: "vanilla.haze.x",
        meaning: "Sweet comforting haze over morning tea mugs.",
        tags: ["vanilla", "haze", "comfort"],
      },
      {
        username: "tender.aurora",
        meaning: "First delicate pink rays breaking over mountains.",
        tags: ["tender", "aurora", "dawn"],
      },
      {
        username: "cashmere.hush",
        meaning: "Silence as soft and luxurious as pure cashmere.",
        tags: ["cashmere", "hush", "luxury"],
      },
      {
        username: "blush.petrichor",
        meaning: "Sweet scent of gentle rain falling on rose petals.",
        tags: ["blush", "petrichor", "rain"],
      },
      {
        username: "honey.dewdrop",
        meaning: "Sweet morning droplet clinging to green leaves.",
        tags: ["honey", "dewdrop", "nature"],
      },
      {
        username: "seraphic.glow.she",
        meaning: "Gentle halo of kindness and understanding.",
        tags: ["seraphic", "glow", "kindness"],
      },
      {
        username: "milky.way.soft",
        meaning: "The velvet expanse of stars viewed from blankets.",
        tags: ["milky way", "soft", "stars"],
      },
      {
        username: "feather.drift.co",
        meaning: "A white swan feather descending on calm lake water.",
        tags: ["feather", "drift", "lake"],
      },
      {
        username: "sugar.frosting.x",
        meaning: "Delicate dusting of powdered sugar on pastries.",
        tags: ["sugar", "frosting", "sweet"],
      },
      {
        username: "peachy.reverie",
        meaning: "Warm gentle daydreams on a sunny balcony.",
        tags: ["peachy", "reverie", "balcony"],
      },
      {
        username: "linen.breeze.x",
        meaning: "White linen curtains billowing in spring air.",
        tags: ["linen", "breeze", "spring"],
      },
      {
        username: "gentle.echoes.co",
        meaning: "Kind words that reverberate through lifetimes.",
        tags: ["gentle", "echoes", "kindness"],
      },
      {
        username: "velvet.petal.glow",
        meaning: "Rose petals catching soft golden lamp light.",
        tags: ["velvet", "petal", "golden"],
      },
      {
        username: "warm.hazelnut.sip",
        meaning: "Taking comforting sips of hot hazelnut cocoa.",
        tags: ["hazelnut", "warmth", "cozy"],
      },
    ],
  },
  {
    id: "short",
    label: "Short Aesthetic",
    emoji: "⚡",
    description: "Minimalist 3 to 5 letter aesthetic usernames for sleek profiles.",
    usernames: [
      {
        username: "lumi.x",
        meaning: "Luminous and bright in just four letters.",
        tags: ["bright", "light", "minimal"],
      },
      {
        username: "aeva.co",
        meaning: "Life and breath distilled to pure modern sound.",
        tags: ["modern", "life", "clean"],
      },
      {
        username: "sol.st",
        meaning: "Sun-drenched minimalist handle with quiet impact.",
        tags: ["sun", "warm", "short"],
      },
      {
        username: "iris.vibe",
        meaning: "Rainbow goddess and delicate purple bloom.",
        tags: ["purple", "flower", "mythic"],
      },
      {
        username: "nova.st",
        meaning: "A brilliant new star in the celestial expanse.",
        tags: ["star", "space", "bright"],
      },
      {
        username: "cleo.xo",
        meaning: "Pride, glory, and ancient royal mystery.",
        tags: ["royal", "short", "bold"],
      },
      {
        username: "kora.co",
        meaning: "Maiden of earth and spring with modern punch.",
        tags: ["earth", "spring", "fresh"],
      },
      {
        username: "mira.st",
        meaning: "Peace, wonder, and ocean depths in four letters.",
        tags: ["peace", "ocean", "wonder"],
      },
      {
        username: "eva.xo",
        meaning: "Life, living, and breathing in three letters.",
        tags: ["eva", "life", "short"],
      },
      {
        username: "luz.st",
        meaning: "Pure clear light in Latin European roots.",
        tags: ["luz", "light", "clean"],
      },
      {
        username: "sol.xo",
        meaning: "The sun shining warm on open meadows.",
        tags: ["sol", "sun", "meadow"],
      },
      {
        username: "rue.st",
        meaning: "Chic Parisian alleyways in three letters.",
        tags: ["rue", "paris", "chic"],
      },
      {
        username: "nia.co",
        meaning: "Radiant aim and purposeful ambition.",
        tags: ["nia", "purpose", "clean"],
      },
      {
        username: "uma.st",
        meaning: "Bright tranquility and flaxen beauty.",
        tags: ["uma", "bright", "flax"],
      },
      {
        username: "lea.raw",
        meaning: "Grassy meadow open to the high blue sky.",
        tags: ["lea", "meadow", "sky"],
      },
      {
        username: "ada.co",
        meaning: "Noble, graceful, and historically timeless.",
        tags: ["ada", "noble", "grace"],
      },
      {
        username: "zoe.st",
        meaning: "Life in Greek roots, vibrant and energetic.",
        tags: ["zoe", "life", "greek"],
      },
      {
        username: "mia.xo",
        meaning: "Beloved mine in Italian and Slavic hearts.",
        tags: ["mia", "beloved", "italian"],
      },
      {
        username: "ivy.st",
        meaning: "Faithful evergreen climbing ancient towers.",
        tags: ["ivy", "evergreen", "tower"],
      },
      {
        username: "kia.co",
        meaning: "Season’s first blooming flower.",
        tags: ["kia", "season", "bloom"],
      },
      {
        username: "fia.raw",
        meaning: "Wild flame burning quietly without smoke.",
        tags: ["fia", "flame", "wild"],
      },
      {
        username: "tia.luxe",
        meaning: "Joyful aunt, beloved princess in Spanish.",
        tags: ["tia", "princess", "spanish"],
      },
      {
        username: "pia.st",
        meaning: "Pious, peaceful, and devoted to truth.",
        tags: ["pia", "peace", "truth"],
      },
      {
        username: "ria.raw",
        meaning: "A small flowing river finding its way.",
        tags: ["ria", "river", "flow"],
      },
      {
        username: "gia.co",
        meaning: "God is gracious in Italian elegance.",
        tags: ["gia", "italian", "grace"],
      },
      {
        username: "ana.st",
        meaning: "Grace, favor, and timeless simplicity.",
        tags: ["ana", "grace", "favor"],
      },
      {
        username: "ina.raw",
        meaning: "Pure home-loving light and calm.",
        tags: ["ina", "home", "pure"],
      },
      {
        username: "ola.co",
        meaning: "Ocean wave cresting on sandy shores.",
        tags: ["ola", "wave", "ocean"],
      },
      {
        username: "ura.st",
        meaning: "The gentle heart in Basque mountain roots.",
        tags: ["ura", "heart", "basque"],
      },
      {
        username: "bea.raw",
        meaning: "Bringer of immense happiness and joy.",
        tags: ["bea", "joy", "happy"],
      },
      {
        username: "cora.x",
        meaning: "The core maiden of spring and harvest.",
        tags: ["cora", "maiden", "spring"],
      },
      {
        username: "dora.st",
        meaning: "A precious divine gift to be cherished.",
        tags: ["dora", "gift", "precious"],
      },
      {
        username: "faye.st",
        meaning: "Fairy enchantment woven in four letters.",
        tags: ["faye", "fairy", "magic"],
      },
      {
        username: "gwen.co",
        meaning: "White circle of protection and blessing.",
        tags: ["gwen", "white", "blessing"],
      },
      {
        username: "hope.st",
        meaning: "The anchor of the soul during dark nights.",
        tags: ["hope", "anchor", "soul"],
      },
      {
        username: "iris.st",
        meaning: "Messenger of the rainbow bridge.",
        tags: ["iris", "rainbow", "bridge"],
      },
      {
        username: "jade.st",
        meaning: "Imperial green stone of healing wisdom.",
        tags: ["jade", "stone", "healing"],
      },
      {
        username: "kate.co",
        meaning: "Pure and clear as glacial mountain melt.",
        tags: ["kate", "pure", "glacial"],
      },
      {
        username: "lane.raw",
        meaning: "A quiet path winding through shaded trees.",
        tags: ["lane", "path", "trees"],
      },
      {
        username: "mira.st",
        meaning: "Peaceful wonder looking into clear glass.",
        tags: ["mira", "peace", "wonder"],
      },
      {
        username: "nell.co",
        meaning: "Bright shining lantern guiding travelers.",
        tags: ["nell", "lantern", "guide"],
      },
      {
        username: "luz.pure",
        meaning: "Pure light illuminating dark shadows.",
        tags: ["luz", "pure", "light"],
      },
      {
        username: "sol.drift",
        meaning: "The warm sun drifting across quiet skies.",
        tags: ["sol", "drift", "sun"],
      },
      {
        username: "uma.zen",
        meaning: "Tranquil peace anchored in deep wisdom.",
        tags: ["uma", "zen", "peace"],
      },
      {
        username: "rya.glow",
        meaning: "A blooming dream radiating soft warmth.",
        tags: ["rya", "glow", "dream"],
      },
      {
        username: "kai.soft",
        meaning: "Gentle ocean waves lapping on sand.",
        tags: ["kai", "soft", "ocean"],
      },
      {
        username: "dia.pure",
        meaning: "Daylight clearness without distortion.",
        tags: ["dia", "pure", "daylight"],
      },
      {
        username: "eva.lush",
        meaning: "Life brimming with lush natural beauty.",
        tags: ["eva", "lush", "life"],
      },
      {
        username: "lea.zen",
        meaning: "Meadow peace where thoughts rest.",
        tags: ["lea", "zen", "meadow"],
      },
      {
        username: "noa.calm",
        meaning: "Restful motion bringing quiet comfort.",
        tags: ["noa", "calm", "rest"],
      },
      {
        username: "pia.luxe",
        meaning: "Devoted companion living with refined grace.",
        tags: ["pia", "luxe", "grace"],
      },
      {
        username: "sia.glow",
        meaning: "Bright illumination lighting up gardens.",
        tags: ["sia", "glow", "light"],
      },
      {
        username: "tia.pure",
        meaning: "Princess carrying herself with transparent honesty.",
        tags: ["tia", "pure", "honesty"],
      },
      {
        username: "via.soft",
        meaning: "The gentle path winding through cedar woods.",
        tags: ["via", "soft", "path"],
      },
      {
        username: "zia.luxe",
        meaning: "Splendor and brilliance in a 3-letter form.",
        tags: ["zia", "luxe", "splendor"],
      },
      {
        username: "fay.calm",
        meaning: "Fairy spirit resting on forest moss.",
        tags: ["fay", "calm", "moss"],
      },
      {
        username: "liv.glow",
        meaning: "Living vitality shining brightly.",
        tags: ["liv", "glow", "vitality"],
      },
    ],
  },
  {
    id: "girls",
    label: "Girl Aesthetic",
    emoji: "👸",
    description: "Dreamy, floral, and elegant aesthetic usernames for instagram for girl.",
    usernames: [
      {
        username: "seraphina.glow",
        meaning: "Angel-like elegance and ethereal inner warmth.",
        tags: ["angel", "warm", "girls"],
      },
      {
        username: "aurora.muse",
        meaning: "Northern lights dancing across twilight skies.",
        tags: ["lights", "creative", "dreamy"],
      },
      {
        username: "dahlia.reign",
        meaning: "Dramatic bloom ruling gardens with proud elegance.",
        tags: ["flower", "bold", "classy"],
      },
      {
        username: "isla.solace",
        meaning: "Island calm surrounded by gentle ocean waters.",
        tags: ["island", "ocean", "peace"],
      },
      {
        username: "ophelia.mist",
        meaning: "Poetic tragedy transformed into haunting aesthetic beauty.",
        tags: ["poetic", "vintage", "drama"],
      },
      {
        username: "florence.fable",
        meaning: "Italian storybook charm with artistic depth.",
        tags: ["art", "travel", "story"],
      },
      {
        username: "sienna.dusk",
        meaning: "Warm reddish-brown hues glowing at sunset.",
        tags: ["sunset", "earthy", "warm"],
      },
      {
        username: "freya.velvet",
        meaning: "Norse goddess of love wrapped in plush luxury.",
        tags: ["goddess", "luxury", "nordic"],
      },
      {
        username: "aurora.muse.she",
        meaning: "Dawn light inspiring poetry and gentle art.",
        tags: ["aurora", "muse", "dawn"],
      },
      {
        username: "celestial.clara",
        meaning: "Clear stargazing thoughts on quiet evenings.",
        tags: ["celestial", "clara", "stars"],
      },
      {
        username: "dahlia.duchess",
        meaning: "Regal purple petals blooming in royal gardens.",
        tags: ["dahlia", "duchess", "royal"],
      },
      {
        username: "eleanor.echo",
        meaning: "Shining light echoing through ancestral halls.",
        tags: ["eleanor", "echo", "light"],
      },
      {
        username: "florence.fable",
        meaning: "A Renaissance fairytale set in Tuscan hills.",
        tags: ["florence", "fable", "tuscany"],
      },
      {
        username: "genevieve.glow",
        meaning: "Tribe woman radiating warmth and security.",
        tags: ["genevieve", "glow", "warmth"],
      },
      {
        username: "helena.haven",
        meaning: "The brightest beacon shining across stormy seas.",
        tags: ["helena", "beacon", "haven"],
      },
      {
        username: "isolda.iris",
        meaning: "Fair lady admiring rainbow blooms in spring.",
        tags: ["isolda", "iris", "fair"],
      },
      {
        username: "juliette.joy",
        meaning: "Youthful romantic passion celebrated in verses.",
        tags: ["juliette", "joy", "romance"],
      },
      {
        username: "katerina.kiss",
        meaning: "Pure aristocratic grace in eastern palaces.",
        tags: ["katerina", "grace", "palace"],
      },
      {
        username: "lorelei.luna",
        meaning: "Enchanting rock siren singing to the night moon.",
        tags: ["lorelei", "luna", "siren"],
      },
      {
        username: "marcelle.mist",
        meaning: "Warlike strength cloaked in soft morning fog.",
        tags: ["marcelle", "mist", "strength"],
      },
      {
        username: "nadia.nocturne",
        meaning: "Hope whispered under starlit midnight skies.",
        tags: ["nadia", "nocturne", "hope"],
      },
      {
        username: "ophelia.ocean",
        meaning: "Helpful water nymph resting on sea lilies.",
        tags: ["ophelia", "ocean", "nymph"],
      },
      {
        username: "penelope.peace",
        meaning: "Weaving tapestries of faithful devotion.",
        tags: ["penelope", "peace", "devotion"],
      },
      {
        username: "quintessa.queen",
        meaning: "The essence of beauty sitting on her throne.",
        tags: ["quintessa", "queen", "essence"],
      },
      {
        username: "rosalind.reverie",
        meaning: "Gentle horse lost in pleasant pasture thoughts.",
        tags: ["rosalind", "reverie", "gentle"],
      },
      {
        username: "seraphina.sky",
        meaning: "Fiery angel soaring through morning sunrise.",
        tags: ["seraphina", "angel", "sky"],
      },
      {
        username: "tatiana.twilight",
        meaning: "Fairy queen presiding over the purple dusk.",
        tags: ["tatiana", "twilight", "fairy"],
      },
      {
        username: "ursula.undertone",
        meaning: "Little bear possessing deep oceanic wisdom.",
        tags: ["ursula", "ocean", "wisdom"],
      },
      {
        username: "valentina.veil",
        meaning: "Strong and healthy love protected by grace.",
        tags: ["valentina", "veil", "love"],
      },
      {
        username: "willemina.wind",
        meaning: "Resolute protector walking in wild breezes.",
        tags: ["willemina", "wind", "protector"],
      },
      {
        username: "xanthe.xanadu",
        meaning: "Golden-haired goddess in an idyllic paradise.",
        tags: ["xanthe", "xanadu", "golden"],
      },
      {
        username: "yvaine.evening",
        meaning: "The evening star falling to earth in love.",
        tags: ["yvaine", "evening", "star"],
      },
      {
        username: "zenobia.zenith",
        meaning: "Empress of Palmyra standing at the peak.",
        tags: ["zenobia", "zenith", "empress"],
      },
      {
        username: "amethyst.aura.she",
        meaning: "Protective purple crystal warding off anxiety.",
        tags: ["amethyst", "aura", "crystal"],
      },
      {
        username: "belladonna.bloom",
        meaning: "Beautiful lady with dark mysterious allure.",
        tags: ["belladonna", "bloom", "allure"],
      },
      {
        username: "cordelia.calm",
        meaning: "Jewel of the sea possessing deep filial truth.",
        tags: ["cordelia", "sea", "truth"],
      },
      {
        username: "delphine.dove",
        meaning: "Dolphin grace paired with gentle bird peace.",
        tags: ["delphine", "dove", "peace"],
      },
      {
        username: "evangeline.eve",
        meaning: "Bearer of good news under twilight stars.",
        tags: ["evangeline", "goodnews", "stars"],
      },
      {
        username: "felicity.feather",
        meaning: "Great happiness floating light on thermals.",
        tags: ["felicity", "feather", "joy"],
      },
      {
        username: "gwendolyn.grace",
        meaning: "Blessed white ring of feminine sovereignty.",
        tags: ["gwendolyn", "grace", "white"],
      },
      {
        username: "hyacinth.haven",
        meaning: "Blue spring flowers blooming in safe courtyards.",
        tags: ["hyacinth", "haven", "blue"],
      },
      {
        username: "clara.moonlit",
        meaning: "Clear, bright spirit walking under midnight skies.",
        tags: ["clara", "moonlit", "bright"],
      },
      {
        username: "charlotte.muse",
        meaning: "Artistic muse inspiring Parisian poets.",
        tags: ["charlotte", "muse", "paris"],
      },
      {
        username: "ophelia.dusk",
        meaning: "Romantic heroine looking at twilight stars.",
        tags: ["ophelia", "dusk", "romance"],
      },
      {
        username: "penelope.rain",
        meaning: "Weaving quiet thoughts while rainfall taps glass.",
        tags: ["penelope", "rain", "patience"],
      },
      {
        username: "beatrix.sonnet",
        meaning: "She who brings happiness immortalized in verse.",
        tags: ["beatrix", "sonnet", "happiness"],
      },
      {
        username: "mariposa.dusk",
        meaning: "Butterfly finding rest on evening wildflowers.",
        tags: ["mariposa", "dusk", "butterfly"],
      },
      {
        username: "seraphina.rose",
        meaning: "Fiery angel wrapped in soft rose petals.",
        tags: ["seraphina", "rose", "angel"],
      },
      {
        username: "cordelia.hush",
        meaning: "Jewel of the sea whispering soothing ocean sounds.",
        tags: ["cordelia", "hush", "ocean"],
      },
      {
        username: "isolde.solace",
        meaning: "Romantic legend finding comfort in classical art.",
        tags: ["isolde", "solace", "art"],
      },
      {
        username: "eleanor.velvet",
        meaning: "Shining light dressed in midnight velvet.",
        tags: ["eleanor", "velvet", "light"],
      },
      {
        username: "valeria.haze",
        meaning: "Strength and health veiled in dreamy soft focus.",
        tags: ["valeria", "haze", "strength"],
      },
      {
        username: "rosalind.echo",
        meaning: "Gentle rose whose kindness echoes forever.",
        tags: ["rosalind", "echo", "kindness"],
      },
      {
        username: "celeste.nocturne",
        meaning: "Heavenly night sky with silver moonbeams.",
        tags: ["celeste", "nocturne", "heavenly"],
      },
      {
        username: "aurora.solitude",
        meaning: "Dawn sunrise enjoyed in sacred quiet morning.",
        tags: ["aurora", "solitude", "dawn"],
      },
    ],
  },
  {
    id: "boys",
    label: "Boy Aesthetic",
    emoji: "🌙",
    description: "Moody, celestial, and dark aesthetic usernames for boys.",
    usernames: [
      {
        username: "zenith.pulse",
        meaning: "Reaching the absolute highest point of personal mastery.",
        tags: ["high", "energy", "boys"],
      },
      {
        username: "atlas.drift",
        meaning: "Carrying the weight of worlds with effortless ease.",
        tags: ["mythic", "strength", "cool"],
      },
      {
        username: "orion.shade",
        meaning: "Constellation warrior moving through dark night skies.",
        tags: ["stars", "warrior", "dark"],
      },
      {
        username: "vance.aura",
        meaning: "Forward momentum with cool, detached charisma.",
        tags: ["cool", "motion", "attitude"],
      },
      {
        username: "solomon.echo",
        meaning: "Ancient wisdom that echoes through modern spaces.",
        tags: ["wisdom", "deep", "ancient"],
      },
      {
        username: "kieran.dusk",
        meaning: "Dark-haired traveler navigating sunset horizons.",
        tags: ["sunset", "traveler", "calm"],
      },
      {
        username: "ronan.frost",
        meaning: "Little seal of strength in freezing winter winds.",
        tags: ["winter", "strong", "cold"],
      },
      {
        username: "cassian.void",
        meaning: "Hollow night courage with loyal, protective edge.",
        tags: ["protect", "night", "courage"],
      },
      {
        username: "orion.orbit",
        meaning: "The celestial hunter striding through nebulae.",
        tags: ["orion", "hunter", "stars"],
      },
      {
        username: "phoenix.pulse.boy",
        meaning: "Heart beating with the fire of rebirth.",
        tags: ["phoenix", "fire", "rebirth"],
      },
      {
        username: "quinn.quiet",
        meaning: "Wise counsel spoken in measured, calm tones.",
        tags: ["quinn", "wise", "quiet"],
      },
      {
        username: "rowan.relic",
        meaning: "Sacred mountain ash tree warding off storm clouds.",
        tags: ["rowan", "ash", "sacred"],
      },
      {
        username: "stirling.steel",
        meaning: "Pure high-grade silver forged into useful blades.",
        tags: ["stirling", "silver", "steel"],
      },
      {
        username: "tristan.twilight",
        meaning: "Bold knight riding into purple evening valleys.",
        tags: ["tristan", "knight", "twilight"],
      },
      {
        username: "ulysses.under",
        meaning: "The epic wanderer navigating oceanic monsters.",
        tags: ["ulysses", "odyssey", "wanderer"],
      },
      {
        username: "vance.vanguard",
        meaning: "Living near the marshes, leading the brigade.",
        tags: ["vance", "vanguard", "marsh"],
      },
      {
        username: "wilder.woods",
        meaning: "Untamed spirit roaming old-growth timber.",
        tags: ["wilder", "woods", "untamed"],
      },
      {
        username: "xavier.xylon",
        meaning: "A bright new house carved from forest wood.",
        tags: ["xavier", "house", "wood"],
      },
      {
        username: "york.yarn",
        meaning: "Historic stone city spinning tales of old kings.",
        tags: ["york", "history", "kings"],
      },
      {
        username: "zephyr.zenith",
        meaning: "The west wind blowing across the mountain summit.",
        tags: ["zephyr", "wind", "summit"],
      },
      {
        username: "alden.ancient",
        meaning: "Old wise friend who has seen empires fall.",
        tags: ["alden", "friend", "wise"],
      },
      {
        username: "blake.blackout",
        meaning: "Pale skin against deep dark nocturnal leather.",
        tags: ["blake", "leather", "dark"],
      },
      {
        username: "cassian.calm",
        meaning: "Hollow and empty of noise, full of purpose.",
        tags: ["cassian", "purpose", "calm"],
      },
      {
        username: "dante.dusk",
        meaning: "Enduring journey through circles toward paradise.",
        tags: ["dante", "paradise", "dusk"],
      },
      {
        username: "elias.echo",
        meaning: "Prophet’s voice reverberating through mountain caves.",
        tags: ["elias", "prophet", "echo"],
      },
      {
        username: "flint.and.fog",
        meaning: "Sparking light in thick Scottish morning drizzle.",
        tags: ["flint", "spark", "fog"],
      },
      {
        username: "gideon.grit",
        meaning: "Feller of trees, mighty warrior in silence.",
        tags: ["gideon", "warrior", "grit"],
      },
      {
        username: "harlan.hollow",
        meaning: "Rocky territory where hawks build their aeries.",
        tags: ["harlan", "rocky", "hawks"],
      },
      {
        username: "isaiah.iron",
        meaning: "Salvation forged in hot iron and cold water.",
        tags: ["isaiah", "iron", "salvation"],
      },
      {
        username: "jonah.journey",
        meaning: "Dove carried over raging waters to safe shores.",
        tags: ["jonah", "dove", "journey"],
      },
      {
        username: "kieran.kestrel",
        meaning: "Dark-haired hunter soaring high over cliffs.",
        tags: ["kieran", "kestrel", "dark"],
      },
      {
        username: "lennon.lofi",
        meaning: "Lover of gentle songs and tape saturation.",
        tags: ["lennon", "lofi", "music"],
      },
      {
        username: "milo.monochrome",
        meaning: "Soldier of peace dressed in black and white.",
        tags: ["milo", "peace", "monochrome"],
      },
      {
        username: "nolan.nomad",
        meaning: "Noble champion wandering without a fixed address.",
        tags: ["nolan", "champion", "nomad"],
      },
      {
        username: "otis.operator",
        meaning: "Wealthy keen hearing catching every market beat.",
        tags: ["otis", "hearing", "wealth"],
      },
      {
        username: "pierce.phantom",
        meaning: "Sharp vision penetrating through dense smoke.",
        tags: ["pierce", "vision", "phantom"],
      },
      {
        username: "reid.reeds",
        meaning: "Red-haired marsh wanderer watching the sunset.",
        tags: ["reid", "marsh", "sunset"],
      },
      {
        username: "silas.shadow",
        meaning: "Man of the forest walking silently among trees.",
        tags: ["silas", "forest", "shadow"],
      },
      {
        username: "tate.titan",
        meaning: "Cheerful spirit backed by immense physical power.",
        tags: ["tate", "cheerful", "power"],
      },
      {
        username: "vaughn.vector",
        meaning: "Small in stature, sharp as an arrow trajectory.",
        tags: ["vaughn", "arrow", "vector"],
      },
      {
        username: "wren.whisper",
        meaning: "Tiny songbird singing through thick forest mist.",
        tags: ["wren", "songbird", "mist"],
      },
      {
        username: "orion.shadow",
        meaning: "The celestial hunter casting a dark silhouette.",
        tags: ["orion", "shadow", "hunter"],
      },
      {
        username: "julian.reverie",
        meaning: "Youthful spirit daydreaming by old stone bridges.",
        tags: ["julian", "reverie", "youth"],
      },
      {
        username: "damien.haze",
        meaning: "Tamer of wild spirits veiled in morning fog.",
        tags: ["damien", "haze", "fog"],
      },
      {
        username: "arthur.monolith",
        meaning: "Noble king standing resolute like a granite tower.",
        tags: ["arthur", "monolith", "king"],
      },
      {
        username: "silas.woodland",
        meaning: "Forest wanderer who understands the language of trees.",
        tags: ["silas", "woodland", "nature"],
      },
      {
        username: "felix.solitude",
        meaning: "Finding luck and happiness in quiet meditation.",
        tags: ["felix", "solitude", "meditation"],
      },
      {
        username: "sebastian.dusk",
        meaning: "Revered soul watching twilight settle over harbors.",
        tags: ["sebastian", "dusk", "harbor"],
      },
      {
        username: "cassian.echo",
        meaning: "Empty canyon echoing with quiet strength.",
        tags: ["cassian", "echo", "strength"],
      },
      {
        username: "lucian.nocturne",
        meaning: "Light bearer guiding wanderers through midnight.",
        tags: ["lucian", "nocturne", "guide"],
      },
      {
        username: "roman.silhouette",
        meaning: "Classic architectural profile standing strong.",
        tags: ["roman", "silhouette", "classic"],
      },
      {
        username: "jasper.zenith",
        meaning: "Precious spotted stone reaching the highest peak.",
        tags: ["jasper", "zenith", "stone"],
      },
      {
        username: "victor.solace",
        meaning: "Champion who finds peace away from crowds.",
        tags: ["victor", "solace", "champion"],
      },
      {
        username: "august.parchment",
        meaning: "Majestic memories recorded on old paper.",
        tags: ["august", "parchment", "memory"],
      },
      {
        username: "theodore.drift",
        meaning: "God's gift drifting through artistic worlds.",
        tags: ["theodore", "drift", "gift"],
      },
      {
        username: "vincent.canvas",
        meaning: "Starry night painted with passionate brushstrokes.",
        tags: ["vincent", "canvas", "starry night"],
      },
    ],
  },
  {
    id: "kpop",
    label: "K-Pop Aesthetic",
    emoji: "✨",
    description: "K-pop fandom, idol-inspired, and kawaii soft aesthetic handles.",
    usernames: [
      {
        username: "hobi.sunshine",
        meaning: "Radiant, infectious positivity like BTS J-Hope.",
        tags: ["sunshine", "bts", "happy"],
      },
      {
        username: "mochi.jimin",
        meaning: "Soft, sweet, and adored like Jimin’s iconic vibe.",
        tags: ["cute", "bts", "soft"],
      },
      {
        username: "taetae.vintage",
        meaning: "Eclectic retro art lover vibe inspired by V.",
        tags: ["vintage", "retro", "art"],
      },
      {
        username: "blink.aura",
        meaning: "Pink and black power duo energy for Blackpink fans.",
        tags: ["blackpink", "power", "chic"],
      },
      {
        username: "rosie.acoustic",
        meaning: "Gentle vocals and indie elegance like Rosé.",
        tags: ["music", "acoustic", "gentle"],
      },
      {
        username: "stay.orbit",
        meaning: "Loyal fan universe circling endless starry stages.",
        tags: ["space", "fan", "orbit"],
      },
      {
        username: "carat.sparkle",
        meaning: "Diamond-bright energy shining with Seventeen.",
        tags: ["diamond", "bright", "seventeen"],
      },
      {
        username: "midzy.glitch",
        meaning: "Electric confidence in ITZY’s unstoppable orbit.",
        tags: ["cyber", "glitch", "bold"],
      },
      {
        username: "bias.blossom",
        meaning: "The favorite member who brightens every stage.",
        tags: ["bias", "kpop", "blossom"],
      },
      {
        username: "maknae.magic",
        meaning: "The youngest member with supernatural charm.",
        tags: ["maknae", "young", "magic"],
      },
      {
        username: "aegyo.aura",
        meaning: "Adorable natural cuteness melting cold hearts.",
        tags: ["aegyo", "cute", "charm"],
      },
      {
        username: "daebak.dreams",
        meaning: "Awesome, mind-blowing accomplishments celebrated.",
        tags: ["daebak", "awesome", "dreams"],
      },
      {
        username: "hallyu.heart",
        meaning: "Riding the global Korean culture wave with joy.",
        tags: ["hallyu", "korean", "culture"],
      },
      {
        username: "selca.sweetie",
        meaning: "Flawless selfie taken under soft dressing room light.",
        tags: ["selca", "selfie", "light"],
      },
      {
        username: "chingu.club",
        meaning: "Best friends forever sharing late-night ramen.",
        tags: ["chingu", "friends", "ramen"],
      },
      {
        username: "sarang.sonnet",
        meaning: "Love verses sung in sweet harmonic choruses.",
        tags: ["sarang", "love", "song"],
      },
      {
        username: "visual.vibe.gg",
        meaning: "The designated visual member turning heads.",
        tags: ["visual", "face", "kpop"],
      },
      {
        username: "idol.illumination",
        meaning: "Spotlights illuminating a synchronized dance line.",
        tags: ["idol", "dance", "stage"],
      },
      {
        username: "comeback.queen.x",
        meaning: "Returning with a concept that breaks the internet.",
        tags: ["comeback", "concept", "music"],
      },
      {
        username: "fandom.fairy",
        meaning: "Protecting the group with infinite streaming devotion.",
        tags: ["fandom", "streaming", "fairy"],
      },
      {
        username: "lightstick.lunar",
        meaning: "A sea of glowing lightsticks resembling a galaxy.",
        tags: ["lightstick", "concert", "galaxy"],
      },
      {
        username: "trainee.tears",
        meaning: "Years of sweat and tears before the debut stage.",
        tags: ["trainee", "sweat", "debut"],
      },
      {
        username: "fanchant.fire",
        meaning: "Thousands of voices shouting lyrics in perfect sync.",
        tags: ["fanchant", "concert", "voice"],
      },
      {
        username: "photocard.prince",
        meaning: "Pulling the rarest foil photocard on first try.",
        tags: ["photocard", "rare", "album"],
      },
      {
        username: "center.stage.glow",
        meaning: "Commanding the center position during the bridge.",
        tags: ["center", "stage", "bridge"],
      },
      {
        username: "main.dancer.energy",
        meaning: "Sharp popping and fluid waves matching the beat.",
        tags: ["dancer", "fluid", "beat"],
      },
      {
        username: "lead.vocal.vibes",
        meaning: "High notes soaring effortlessly into falsetto.",
        tags: ["vocal", "falsetto", "notes"],
      },
      {
        username: "rap.line.royalty",
        meaning: "Fast rhythmic flows cutting through heavy bass.",
        tags: ["rapline", "flow", "bass"],
      },
      {
        username: "music.bank.trophy",
        meaning: "Holding the crystal award with tearful gratitude.",
        tags: ["award", "trophy", "win"],
      },
      {
        username: "inkigayo.sandwich",
        meaning: "Backstage cafeteria snacks shared with label mates.",
        tags: ["backstage", "snacks", "idol"],
      },
      {
        username: "dance.practice.co",
        meaning: "Squeaking sneakers in a mirrored basement studio.",
        tags: ["practice", "mirror", "studio"],
      },
      {
        username: "airport.fashion.x",
        meaning: "Paparazzi flashing over comfortable luxury fits.",
        tags: ["airport", "fashion", "luxury"],
      },
      {
        username: "bubble.chat.bae",
        meaning: "Direct artist messaging brightening your morning.",
        tags: ["bubble", "chat", "idol"],
      },
      {
        username: "seoul.sunrise.gg",
        meaning: "Han river sunrise reflecting off glass towers.",
        tags: ["seoul", "hanriver", "sunrise"],
      },
      {
        username: "gangnam.glam.xo",
        meaning: "Neon boutiques and high-end cosmetic clinics.",
        tags: ["gangnam", "glam", "neon"],
      },
      {
        username: "hongdae.harmony",
        meaning: "Busking guitarists and street dancers in cool night.",
        tags: ["hongdae", "busking", "street"],
      },
      {
        username: "it.boy.syndrome",
        meaning: "Natural effortless charisma everyone copies.",
        tags: ["itboy", "charisma", "trend"],
      },
      {
        username: "it.girl.era.x",
        meaning: "The standard that brands line up to sponsor.",
        tags: ["itgirl", "brand", "standard"],
      },
      {
        username: "ending.fairy.she",
        meaning: "Catching your breath while camera zooms on eyes.",
        tags: ["endingfairy", "breath", "eyes"],
      },
      {
        username: "killing.part.bae",
        meaning: "The three seconds of the song that went viral.",
        tags: ["killingpart", "viral", "hook"],
      },
      {
        username: "sasaeng.free.zone",
        meaning: "Peaceful private space away from obsessed crowds.",
        tags: ["privacy", "peace", "zone"],
      },
      {
        username: "hallyu.bloom",
        meaning: "Korean cultural wave blossoming across the world.",
        tags: ["hallyu", "bloom", "kpop"],
      },
      {
        username: "bias.in.pastel",
        meaning: "Your favorite idol rendered in soft pastel colors.",
        tags: ["bias", "pastel", "idol"],
      },
      {
        username: "daebak.harmony",
        meaning: "Awesome, incredible musical vocal synchronization.",
        tags: ["daebak", "harmony", "vocal"],
      },
      {
        username: "sarang.whispers",
        meaning: "Gentle romantic words whispered in Seoul snow.",
        tags: ["sarang", "whispers", "seoul"],
      },
      {
        username: "aegyo.fairy.x",
        meaning: "Natural, adorable charm spreading smiles.",
        tags: ["aegyo", "fairy", "cute"],
      },
      {
        username: "maknae.glow",
        meaning: "The bright youngest group member radiating charm.",
        tags: ["maknae", "glow", "charm"],
      },
      {
        username: "choreo.reverie",
        meaning: "Fluid synchronized dance moves etched in memory.",
        tags: ["choreo", "dance", "reverie"],
      },
      {
        username: "lightstick.galaxy",
        meaning: "Concert stadium transformed into an ocean of lights.",
        tags: ["lightstick", "galaxy", "concert"],
      },
      {
        username: "fandom.sonnet",
        meaning: "Loyalty and love expressed through poetic lyrics.",
        tags: ["fandom", "sonnet", "lyrics"],
      },
      {
        username: "seoul.afterhours",
        meaning: "Neon convenience stores and night bus rides in Seoul.",
        tags: ["seoul", "night", "city"],
      },
      {
        username: "hanami.idol",
        meaning: "Idol standing beneath blooming cherry blossoms.",
        tags: ["hanami", "idol", "cherry blossom"],
      },
      {
        username: "visual.center.x",
        meaning: "The mesmerizing center of the performance stage.",
        tags: ["visual", "center", "stage"],
      },
      {
        username: "comeback.stage.glow",
        meaning: "Exciting return with high-production concept stages.",
        tags: ["comeback", "stage", "glow"],
      },
      {
        username: "boba.and.bighit",
        meaning: "Sipping milk tea while streaming music videos.",
        tags: ["boba", "streaming", "music"],
      },
      {
        username: "kpop.polaroid.drop",
        meaning: "Unboxing rare photo cards from official albums.",
        tags: ["photocard", "polaroid", "album"],
      },
      {
        username: "trainee.to.star",
        meaning: "The inspiring journey from basement practice to stadiums.",
        tags: ["trainee", "star", "journey"],
      },
    ],
  },
  {
    id: "grunge",
    label: "Grunge Aesthetic",
    emoji: "🖤",
    description: "Lo-fi analog, 90s alt-rock, and dark moody grunge usernames.",
    usernames: [
      {
        username: "grunge.static",
        meaning: "Lo-fi television snow with distorted guitar riffs.",
        tags: ["retro", "lofi", "grunge"],
      },
      {
        username: "bleach.n.black",
        meaning: "Torn denim and thrift-store flannel aesthetics.",
        tags: ["punk", "fashion", "dark"],
      },
      {
        username: "ashen.cigar",
        meaning: "Burnt out embers on rainy urban fire escapes.",
        tags: ["smoke", "urban", "moody"],
      },
      {
        username: "rusted.cassette",
        meaning: "Rewound magnetic tapes with warbled nostalgia.",
        tags: ["music", "tape", "analog"],
      },
      {
        username: "tattered.plaid",
        meaning: "Oversized shirts from 1994 grunge basements.",
        tags: ["90s", "fashion", "nostalgic"],
      },
      {
        username: "smells.like.echo",
        meaning: "Nirvana-inspired garage rock distortion.",
        tags: ["rock", "grunge", "echo"],
      },
      {
        username: "faded.converse",
        meaning: "Scuffed black canvas sneakers on rainy sidewalks.",
        tags: ["shoes", "street", "indie"],
      },
      {
        username: "polaroid.scratched",
        meaning: "Imperfections that make analog memories authentic.",
        tags: ["photo", "analog", "imperfect"],
      },
      {
        username: "flannel.and.fuzz",
        meaning: "Thrifted oversized plaids and noisy guitar pedals.",
        tags: ["flannel", "grunge", "guitar"],
      },
      {
        username: "doc.martens.dirt",
        meaning: "Scuffed eight-eye boots stomping through mud.",
        tags: ["docmartens", "boots", "mud"],
      },
      {
        username: "garage.band.ghost",
        meaning: "Drum kits shaking the drywall of cold garages.",
        tags: ["garage", "drums", "band"],
      },
      {
        username: "ripped.fishnets.she",
        meaning: "Torn tights under vintage slip dresses.",
        tags: ["fishnets", "grunge", "vintage"],
      },
      {
        username: "faded.converse.x",
        meaning: "Black canvas high-tops drawn on with sharpies.",
        tags: ["converse", "canvas", "sharpie"],
      },
      {
        username: "smells.like.seattle",
        meaning: "Rain, coffee, feedback, and damp Pacific air.",
        tags: ["seattle", "grunge", "rain"],
      },
      {
        username: "bleach.and.black",
        meaning: "DIY distressed denim dipped in household bleach.",
        tags: ["bleach", "diy", "denim"],
      },
      {
        username: "cassette.decay",
        meaning: "Magnetic tape warping under summer car dashboards.",
        tags: ["cassette", "tape", "warp"],
      },
      {
        username: "cigarette.burn.fit",
        meaning: "Tiny holes in vintage cardigans from concerts.",
        tags: ["vintage", "cardigan", "concert"],
      },
      {
        username: "distortion.pedal",
        meaning: "Heavy Big Muff fuzz vibrating guitar amps.",
        tags: ["distortion", "fuzz", "amp"],
      },
      {
        username: "thrifted.leather.x",
        meaning: "Heavy motorcycle jacket smelling of old rain.",
        tags: ["thrift", "leather", "jacket"],
      },
      {
        username: "riot.grrrl.spirit",
        meaning: "Feminist punk zines photocopied in basements.",
        tags: ["riotgrrrl", "punk", "zine"],
      },
      {
        username: "basement.show.vibes",
        meaning: "Sweat dripping from pipes onto a mosh pit.",
        tags: ["basement", "moshpit", "punk"],
      },
      {
        username: "smudged.eyeliner.x",
        meaning: "Slept-in black kohl after midnight concerts.",
        tags: ["eyeliner", "kohl", "midnight"],
      },
      {
        username: "analog.rebellion",
        meaning: "Smashing smartphones to shoot disposable film.",
        tags: ["analog", "film", "disposable"],
      },
      {
        username: "anti.establishment.fit",
        meaning: "Questioning corporate logos on every garment.",
        tags: ["anti", "rebel", "logo"],
      },
      {
        username: "fuzz.box.hero",
        meaning: "Single-coil pickups screaming with feedback.",
        tags: ["fuzz", "guitar", "hero"],
      },
      {
        username: "polaroid.ashes",
        meaning: "Burning old photos over a chipped ceramic mug.",
        tags: ["polaroid", "fire", "ashes"],
      },
      {
        username: "monochrome.grunge",
        meaning: "No bright colors allowed; faded charcoal only.",
        tags: ["charcoal", "faded", "grunge"],
      },
      {
        username: "concrete.basement",
        meaning: "Rehearsals vibrating through building foundations.",
        tags: ["rehearsal", "basement", "bass"],
      },
      {
        username: "post.punk.poet",
        meaning: "Basslines driving dark, robotic poetry.",
        tags: ["postpunk", "bass", "poetry"],
      },
      {
        username: "grunge.goddess.fit",
        meaning: "Baby doll dresses paired with combat boots.",
        tags: ["babydoll", "boots", "goddess"],
      },
      {
        username: "static.and.spite",
        meaning: "White noise on television screens after midnight.",
        tags: ["static", "tv", "whitenoise"],
      },
      {
        username: "unwashed.denim.x",
        meaning: "Raw indigo denim stiff with road dust.",
        tags: ["denim", "raw", "indigo"],
      },
      {
        username: "cobain.chords",
        meaning: "Four simple chords moving a whole generation.",
        tags: ["cobain", "chords", "nirvana"],
      },
      {
        username: "rusted.strings",
        meaning: "Acoustic guitar missing the high E string.",
        tags: ["acoustic", "rusted", "strings"],
      },
      {
        username: "decay.and.dignity",
        meaning: "Abandoned factories standing proud in dusk.",
        tags: ["decay", "factory", "ruins"],
      },
      {
        username: "ashtray.aesthetics",
        meaning: "Coffee rings, cigarette butts, and notebooks.",
        tags: ["notebook", "coffee", "rings"],
      },
      {
        username: "rainy.subway.steps",
        meaning: "Slippery tiles, dripping coats, busking amps.",
        tags: ["subway", "tiles", "rain"],
      },
      {
        username: "scratched.vinyl.boy",
        meaning: "The needle skipping on the bridge of track four.",
        tags: ["vinyl", "scratch", "needle"],
      },
      {
        username: "faded.band.tee",
        meaning: "1994 tour shirt washed five hundred times.",
        tags: ["bandtee", "tour", "vintage"],
      },
      {
        username: "static.shock.fit",
        meaning: "Sparks jumping from thrift store acrylic sweaters.",
        tags: ["sweater", "sparks", "thrift"],
      },
      {
        username: "subterranean.soul",
        meaning: "Living under the city radar in raw authenticity.",
        tags: ["subterranean", "underground", "soul"],
      },
      {
        username: "corroded.frequency",
        meaning: "Fuzzy distorted guitar amps in underground garages.",
        tags: ["corroded", "frequency", "grunge"],
      },
      {
        username: "flannel.and.static",
        meaning: "Worn flannel shirts, cassette tape hiss, and rain.",
        tags: ["flannel", "static", "90s"],
      },
      {
        username: "asphalt.rebellion",
        meaning: "Skateboards grinding against raw concrete curbs.",
        tags: ["asphalt", "rebellion", "skate"],
      },
      {
        username: "dismantled.melody",
        meaning: "Subverting pop chords into heavy dark grunge.",
        tags: ["dismantled", "melody", "heavy"],
      },
      {
        username: "smoky.vinyl.drop",
        meaning: "Warm pops and scratches on well-loved black records.",
        tags: ["vinyl", "smoky", "record"],
      },
      {
        username: "ripped.denim.notes",
        meaning: "Distressed denim jackets covered in punk band patches.",
        tags: ["ripped denim", "punk", "patches"],
      },
      {
        username: "nocturne.overdrive",
        meaning: "Overdrive guitar pedal screaming into the midnight fog.",
        tags: ["overdrive", "pedal", "guitar"],
      },
      {
        username: "rust.and.reverb",
        meaning: "Abandoned industrial factories echoing with basslines.",
        tags: ["rust", "reverb", "industrial"],
      },
      {
        username: "bleached.polaroid.x",
        meaning: "Chemical overexposure creating high contrast noir.",
        tags: ["bleached", "polaroid", "contrast"],
      },
      {
        username: "concrete.anarchy",
        meaning: "Street art sprayed under highway underpasses.",
        tags: ["concrete", "street art", "anarchy"],
      },
      {
        username: "faded.tattoos.log",
        meaning: "Storylines etched in dark blue ink on skin.",
        tags: ["tattoos", "faded", "ink"],
      },
      {
        username: "grunge.aesthetics.hub",
        meaning: "The central headquarters of 90s alternative style.",
        tags: ["grunge", "alternative", "90s"],
      },
      {
        username: "cigarette.burns.art",
        meaning: "Imperfections that add character to leather jackets.",
        tags: ["leather", "character", "raw"],
      },
      {
        username: "distortion.pedal.99",
        meaning: "Heavy sonic fuzz shaking the floorboards.",
        tags: ["distortion", "fuzz", "pedal"],
      },
      {
        username: "dark.basement.jams",
        meaning: "Four friends playing loud music until neighbors call.",
        tags: ["basement", "jams", "music"],
      },
      {
        username: "thrifted.and.torn",
        meaning: "Finding beauty in secondhand vintage items.",
        tags: ["thrifted", "vintage", "authentic"],
      },
    ],
  },
  {
    id: "rare",
    label: "Rare Aesthetic",
    emoji: "💎",
    description: "Untranslatable foreign words with deep philosophical meanings.",
    usernames: [
      {
        username: "hiraeth.hymn",
        meaning: "Homesickness for a home that never existed.",
        tags: ["welsh", "longing", "rare"],
      },
      {
        username: "komorebi.ray",
        meaning: "Sunlight filtering through tree leaves in Japanese.",
        tags: ["japanese", "nature", "light"],
      },
      {
        username: "saudade.shore",
        meaning: "Bittersweet longing for someone who cannot return.",
        tags: ["portuguese", "longing", "ocean"],
      },
      {
        username: "selcouth.walk",
        meaning: "Unfamiliar, rare, and yet strangely wondrous.",
        tags: ["oldenglish", "wonder", "journey"],
      },
      {
        username: "eunoia.flow",
        meaning: "Beautiful, well-reasoned, and benevolent thinking.",
        tags: ["greek", "mindset", "wisdom"],
      },
      {
        username: "meraki.hands",
        meaning: "Putting soul, creativity, and love into everything.",
        tags: ["greek", "art", "passion"],
      },
      {
        username: "yugen.depth",
        meaning: "Profound mystery of the universe beyond words.",
        tags: ["japanese", "deep", "mystery"],
      },
      {
        username: "fernweh.path",
        meaning: "Homesickness for distant lands you have never seen.",
        tags: ["german", "travel", "wanderlust"],
      },
      {
        username: "apricity.air",
        meaning: "The warmth of the sun on a freezing winter day.",
        tags: ["apricity", "winter", "warmth"],
      },
      {
        username: "clinquant.core",
        meaning: "Glittering with gold tinsel and superficial glam.",
        tags: ["clinquant", "gold", "glitter"],
      },
      {
        username: "diaphanous.dream",
        meaning: "Light, delicate, and almost completely translucent.",
        tags: ["diaphanous", "delicate", "light"],
      },
      {
        username: "effulgent.eye",
        meaning: "Shining forth with brilliant radiance and beauty.",
        tags: ["effulgent", "radiance", "eye"],
      },
      {
        username: "luculent.lore",
        meaning: "Clear, transparent, and effortlessly understood.",
        tags: ["luculent", "clear", "lore"],
      },
      {
        username: "mellifluous.mind",
        meaning: "Thoughts flowing smoothly as warm wild honey.",
        tags: ["mellifluous", "honey", "smooth"],
      },
      {
        username: "nepenthe.node",
        meaning: "A medicine banishing all grief and trouble.",
        tags: ["nepenthe", "medicine", "peace"],
      },
      {
        username: "opaline.ocean",
        meaning: "Shifting pastel fires reflecting on calm sea.",
        tags: ["opaline", "ocean", "pastel"],
      },
      {
        username: "petrichor.pulse",
        meaning: "The scent of dry soil drinking first raindrops.",
        tags: ["petrichor", "soil", "rain"],
      },
      {
        username: "sempiternal.sky",
        meaning: "Enduring through boundless universal cycles.",
        tags: ["sempiternal", "eternal", "sky"],
      },
      {
        username: "susurrus.shade",
        meaning: "Whispering murmur of leaves in gentle breeze.",
        tags: ["susurrus", "whisper", "leaves"],
      },
      {
        username: "vellichor.vault",
        meaning: "A library of old books holding nostalgic scent.",
        tags: ["vellichor", "books", "library"],
      },
      {
        username: "zephyr.zone",
        meaning: "A sheltered clearing blessed by western breezes.",
        tags: ["zephyr", "breeze", "west"],
      },
      {
        username: "chrysalis.core",
        meaning: "The sacred dark chamber of metamorphosis.",
        tags: ["chrysalis", "change", "growth"],
      },
      {
        username: "elysian.estate",
        meaning: "A heavenly garden blessed with eternal spring.",
        tags: ["elysian", "paradise", "spring"],
      },
      {
        username: "halcyon.haven",
        meaning: "Calm and peaceful days untroubled by storms.",
        tags: ["halcyon", "calm", "peace"],
      },
      {
        username: "luminary.lore",
        meaning: "Ancient wisdom handed down by guiding stars.",
        tags: ["luminary", "stars", "wisdom"],
      },
      {
        username: "sonder.sanctuary",
        meaning: "A quiet space to contemplate the depth of others.",
        tags: ["sonder", "empathy", "quiet"],
      },
      {
        username: "ataraxia.abode",
        meaning: "A home completely free from emotional turmoil.",
        tags: ["ataraxia", "peace", "stoic"],
      },
      {
        username: "eudaimonia.echo",
        meaning: "The reverberation of a well-lived flourishing life.",
        tags: ["eudaimonia", "flourish", "life"],
      },
      {
        username: "saudade.spirit",
        meaning: "Carrying gentle nostalgic longing in the soul.",
        tags: ["saudade", "longing", "soul"],
      },
      {
        username: "komorebi.keep",
        meaning: "A stone castle where sunbeams filter through oaks.",
        tags: ["komorebi", "castle", "sunbeams"],
      },
      {
        username: "selcouth.sanctum",
        meaning: "A strange and wonderfully unique secret room.",
        tags: ["selcouth", "unique", "sanctum"],
      },
      {
        username: "yugen.yearning",
        meaning: "Longing for the profound mystery of the cosmos.",
        tags: ["yugen", "mystery", "cosmos"],
      },
      {
        username: "wabi.sabi.way",
        meaning: "Walking the path of natural weathered perfection.",
        tags: ["wabisabi", "weathered", "zen"],
      },
      {
        username: "nacreous.nebula",
        meaning: "Mother-of-pearl clouds floating in deep space.",
        tags: ["nacreous", "nebula", "space"],
      },
      {
        username: "coruscant.crest",
        meaning: "Flashing like stars atop a royal crown.",
        tags: ["coruscant", "crown", "flash"],
      },
      {
        username: "eunoia.embrace",
        meaning: "Greeting every stranger with pure goodwill.",
        tags: ["eunoia", "goodwill", "kind"],
      },
      {
        username: "hiraeth.heart",
        meaning: "A deep longing for a lost homeland.",
        tags: ["hiraeth", "home", "longing"],
      },
      {
        username: "mangata.moon",
        meaning: "The silver path the moon casts across sea waves.",
        tags: ["mangata", "moonlight", "sea"],
      },
      {
        username: "forelsket.fire",
        meaning: "The sweet euphoria of falling in love for the first time.",
        tags: ["forelsket", "love", "euphoria"],
      },
      {
        username: "lagom.life",
        meaning: "Living in optimal balance without excess.",
        tags: ["lagom", "balance", "minimal"],
      },
      {
        username: "fernweh.footsteps.x",
        meaning: "Following footsteps toward distant continents.",
        tags: ["fernweh", "travel", "wander"],
      },
      {
        username: "apricity.glow",
        meaning: "The rare warmth of the sun in the middle of winter.",
        tags: ["apricity", "winter", "warmth"],
      },
      {
        username: "sonder.wanderer",
        meaning: "Realizing everyone around you has a life as vivid as yours.",
        tags: ["sonder", "empathy", "life"],
      },
      {
        username: "hiraeth.echo",
        meaning: "A homesickness for a place that no longer exists.",
        tags: ["hiraeth", "homesick", "nostalgia"],
      },
      {
        username: "chrysalism.x",
        meaning: "The tranquil comfort of being indoors during a thunderstorm.",
        tags: ["chrysalism", "storm", "cozy"],
      },
      {
        username: "kenopsia.hush",
        meaning: "The eerie quiet of a place usually bustling with people.",
        tags: ["kenopsia", "quiet", "liminal"],
      },
      {
        username: "altschmerz.diary",
        meaning: "Weariness with the same old flaws and anxieties.",
        tags: ["altschmerz", "growth", "diary"],
      },
      {
        username: "monachopsis.she",
        meaning: "The subtle but persistent feeling of being out of place.",
        tags: ["monachopsis", "unique", "alien"],
      },
      {
        username: "anemoia.reverie",
        meaning: "Nostalgia for a historical time you never lived through.",
        tags: ["anemoia", "nostalgia", "history"],
      },
      {
        username: "liberosis.drift",
        meaning: "The desire to care less about things and live freely.",
        tags: ["liberosis", "freedom", "carefree"],
      },
      {
        username: "mauerbauertraurigkeit",
        meaning: "The inexplicable urge to push people away.",
        tags: ["rare word", "psychology", "mind"],
      },
      {
        username: "jouska.dialogue",
        meaning: "A hypothetical conversation you play out in your head.",
        tags: ["jouska", "overthinking", "mind"],
      },
      {
        username: "kuebiko.statue",
        meaning: "State of exhausted empathy from witnessing world pain.",
        tags: ["kuebiko", "empathy", "exhaustion"],
      },
      {
        username: "lachesism.pulse",
        meaning: "The longing to survive a disaster and feel alive.",
        tags: ["lachesism", "alive", "pulse"],
      },
      {
        username: "opia.glance",
        meaning: "The vulnerable intensity of looking someone in the eye.",
        tags: ["opia", "eye contact", "vulnerable"],
      },
      {
        username: "enouement.notes",
        meaning: "Bittersweet arrival in the future to see how things turned out.",
        tags: ["enouement", "future", "time"],
      },
    ],
  },
  {
    id: "urdu-shayari",
    label: "Urdu & Shayari",
    emoji: "📜",
    description: "Soulful Urdu poetry, ghazal, and shayari usernames for instagram.",
    usernames: [
      {
        username: "sukoon.e.dil",
        meaning: "Deep peace and tranquility of the contented heart.",
        tags: ["peace", "urdu", "heart"],
      },
      {
        username: "noor.e.sehar",
        meaning: "Divine light radiating from the earliest morning hour.",
        tags: ["light", "morning", "divine"],
      },
      {
        username: "ishq.e.haqeeqi",
        meaning: "Pure, selfless, and transcendent spiritual devotion.",
        tags: ["love", "spiritual", "urdu"],
      },
      {
        username: "dard.o.marham",
        meaning: "Both the ache and the healing balm in one breath.",
        tags: ["healing", "poetic", "pain"],
      },
      {
        username: "khwaab.e.shab",
        meaning: "Fragile nocturnal dreams spun under starry skies.",
        tags: ["dreams", "night", "stars"],
      },
      {
        username: "gardish.e.waqt",
        meaning: "The relentless turn of time that teaches patience.",
        tags: ["time", "patience", "destiny"],
      },
      {
        username: "tishnagi.e.rooh",
        meaning: "Thirst of the wandering soul for truth and beauty.",
        tags: ["thirst", "soul", "spiritual"],
      },
      {
        username: "qurbat.e.yaar",
        meaning: "Sweet nearness and companionship of beloved ones.",
        tags: ["nearness", "love", "friendship"],
      },
      {
        username: "sukoon.e.dil",
        meaning: "The tranquil serenity resting in a grateful heart.",
        tags: ["sukoon", "dil", "peace"],
      },
      {
        username: "noor.e.nazar",
        meaning: "The illuminating light shining in loved eyes.",
        tags: ["noor", "nazar", "light"],
      },
      {
        username: "khwaab.o.khayal",
        meaning: "Lost in dreams and delicate poetic musings.",
        tags: ["khwaab", "khayal", "poetry"],
      },
      {
        username: "chup.ke.se",
        meaning: "Whispering secrets quietly under the night sky.",
        tags: ["chup", "secrets", "whisper"],
      },
      {
        username: "dastaan.e.ishq",
        meaning: "An epic chronicle of deep, immortal devotion.",
        tags: ["dastaan", "ishq", "romance"],
      },
      {
        username: "parwaaz.e.rooh",
        meaning: "The majestic soaring flight of a liberated soul.",
        tags: ["parwaaz", "rooh", "freedom"],
      },
      {
        username: "fiza.e.bahaar",
        meaning: "The rejuvenating fragrant atmosphere of spring.",
        tags: ["fiza", "bahaar", "spring"],
      },
      {
        username: "aab.e.hayat",
        meaning: "The legendary water granting eternal life.",
        tags: ["aab", "hayat", "water"],
      },
      {
        username: "raaz.e.ulfat",
        meaning: "The sacred secret of selfless unconditional love.",
        tags: ["raaz", "ulfat", "secret"],
      },
      {
        username: "mehfil.e.shab",
        meaning: "An evening gathering illuminated by poetry.",
        tags: ["mehfil", "shab", "gathering"],
      },
      {
        username: "zulf.e.barham",
        meaning: "Tresses scattered wild by the monsoon wind.",
        tags: ["zulf", "wind", "monsoon"],
      },
      {
        username: "shabnam.ke.moti",
        meaning: "Pearls of morning dew resting on red roses.",
        tags: ["shabnam", "moti", "rose"],
      },
      {
        username: "jazbaat.e.khas",
        meaning: "Special emotions felt deeply, spoken rarely.",
        tags: ["jazbaat", "emotions", "depth"],
      },
      {
        username: "aks.e.khushbu",
        meaning: "The subtle fragrance reflected in soft memories.",
        tags: ["aks", "khushbu", "memory"],
      },
      {
        username: "shayar.e.badnaam",
        meaning: "The misunderstood poet writing immortal verses.",
        tags: ["shayar", "poet", "verses"],
      },
      {
        username: "rang.e.hina",
        meaning: "The deep crimson color of festive henna leaves.",
        tags: ["rang", "hina", "mehndi"],
      },
      {
        username: "tishnagi.e.rooh",
        meaning: "The soul's insatiable thirst for divine truth.",
        tags: ["tishnagi", "thirst", "truth"],
      },
      {
        username: "chirag.e.sehar",
        meaning: "The morning lamp fading gently as dawn breaks.",
        tags: ["chirag", "sehar", "dawn"],
      },
      {
        username: "humsafar.e.wafa",
        meaning: "A loyal companion through every life journey.",
        tags: ["humsafar", "wafa", "loyalty"],
      },
      {
        username: "ghazal.ki.jaan",
        meaning: "The emotional heartbeat of a classical ghazal.",
        tags: ["ghazal", "heartbeat", "poetry"],
      },
      {
        username: "suroor.e.ishq",
        meaning: "The intoxicating gentle bliss of pure devotion.",
        tags: ["suroor", "ishq", "bliss"],
      },
      {
        username: "dilkash.ada",
        meaning: "Charming, attractive gestures that captivate.",
        tags: ["dilkash", "ada", "charm"],
      },
      {
        username: "nasha.e.umeed",
        meaning: "The sweet intoxicating hope of a better tomorrow.",
        tags: ["umeed", "hope", "future"],
      },
      {
        username: "manzar.e.noor",
        meaning: "A breathtaking spectacle of pure golden light.",
        tags: ["manzar", "noor", "light"],
      },
      {
        username: "gardish.e.dauran",
        meaning: "The turning wheels of time and circumstance.",
        tags: ["gardish", "time", "fate"],
      },
      {
        username: "chashm.e.nam",
        meaning: "Tear-filled eyes reflecting genuine empathy.",
        tags: ["chashm", "tears", "empathy"],
      },
      {
        username: "afreen.afreen",
        meaning: "Praise upon praise for breathtaking divine art.",
        tags: ["afreen", "praise", "beauty"],
      },
      {
        username: "husn.e.beparwah",
        meaning: "Careless, effortless beauty without vanity.",
        tags: ["husn", "careless", "beauty"],
      },
      {
        username: "rubaru.e.yaar",
        meaning: "Sitting face-to-face with the beloved soul.",
        tags: ["rubaru", "yaar", "presence"],
      },
      {
        username: "tadap.e.ulfat",
        meaning: "The sweet ache of separation from love.",
        tags: ["tadap", "ache", "love"],
      },
      {
        username: "bismil.e.nazar",
        meaning: "Wounded by a single glance of captivating eyes.",
        tags: ["bismil", "eyes", "glance"],
      },
      {
        username: "gulfaam.e.subah",
        meaning: "A morning garden blooming with fresh roses.",
        tags: ["gulfaam", "rose", "garden"],
      },
      {
        username: "junoon.e.ishq",
        meaning: "The divine obsession that conquers all fear.",
        tags: ["junoon", "passion", "fearless"],
      },
      {
        username: "roohani.muntazir",
        meaning: "A soulful person patiently waiting for true love.",
        tags: ["roohani", "muntazir", "shayari"],
      },
      {
        username: "afreen.nazar",
        meaning: "Praising breathtaking divine beauty.",
        tags: ["afreen", "nazar", "beauty"],
      },
      {
        username: "jashn.e.tanhai",
        meaning: "Celebrating the sacred freedom of solitude.",
        tags: ["jashn", "tanhai", "solitude"],
      },
      {
        username: "shab.e.firaaq",
        meaning: "The long bittersweet night of separation.",
        tags: ["shab", "firaaq", "night"],
      },
      {
        username: "noor.e.chashm",
        meaning: "The light of someone's loving eyes.",
        tags: ["noor", "chashm", "light"],
      },
      {
        username: "qalb.e.mutmain",
        meaning: "A heart completely at rest and satisfied with fate.",
        tags: ["qalb", "mutmain", "contentment"],
      },
      {
        username: "daastan.e.ishq",
        meaning: "An epic legendary romance told in verse.",
        tags: ["daastan", "ishq", "legend"],
      },
      {
        username: "khamoshi.ka.shor",
        meaning: "The thunderous sound of profound silence.",
        tags: ["khamoshi", "shor", "silence"],
      },
      {
        username: "nazaakat.e.alfaaz",
        meaning: "The delicate beauty of perfectly chosen poetic words.",
        tags: ["nazaakat", "alfaaz", "poetry"],
      },
      {
        username: "ghazal.e.hayat",
        meaning: "Living life like a rhyming classical ode.",
        tags: ["ghazal", "hayat", "ode"],
      },
      {
        username: "tasavvur.e.yaar",
        meaning: "Picturing the beloved face in imagination.",
        tags: ["tasavvur", "yaar", "imagination"],
      },
      {
        username: "chiraagh.e.sehar",
        meaning: "The morning lamp flickering as daylight arrives.",
        tags: ["chiraagh", "sehar", "dawn"],
      },
      {
        username: "dastak.e.umeed",
        meaning: "Hope gently knocking on the door of the heart.",
        tags: ["dastak", "umeed", "hope"],
      },
      {
        username: "saaqi.aur.jaam",
        meaning: "The cupbearer serving wine of divine wisdom.",
        tags: ["saaqi", "jaam", "sufi"],
      },
      {
        username: "zeest.ka.safar",
        meaning: "The winding introspective journey of human existence.",
        tags: ["zeest", "safar", "journey"],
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
  title: "360+ Aesthetic Username for Instagram (2026) – Soft & Poetic",
  description:
    "Copy 360+ aesthetic username for Instagram ideas. Discover soft girl handles, dark academia, K-pop aesthetic, and aesthetic usernames for Instagram for girl.",
  canonical: "https://www.biosstyle.com/usernames/aesthetic-instagram-usernames",
  keywords: [
    "aesthetic instagram usernames",
    "aesthetic username for instagram",
    "instagram username ideas",
    "best instagram handles 2026",
  ],
};

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "508+ Handles · Updated 2026",
    titlePrimary: "Aesthetic Username for Instagram",
    titleSecondary: "Soft, Poetic & Moody Handles",
    subheading:
      "Curate your digital mood board with 360+ aesthetic username for Instagram presets across soft pastel, vintage polaroid, and dark academia themes.",
    stats: [
      { value: "508+", label: "Aesthetic Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "🎨",
      title: "Curate Two-Word Visual Pairings",
      text: "Combine a sensory texture with an organic noun (e.g., velvet.dawn, amber.solace) for an instantly evocative handle.",
    },
    {
      icon: "✨",
      title: "Embrace Soft Minimalist Punctuation",
      text: "Use a clean single dot between words to make your handle read like a boutique brand or art studio.",
    },
    {
      icon: "📜",
      title: "Incorporate Poetic Foreign Words",
      text: "Untranslatable words like komorebi, eunoia, and saudade bring literary depth that sets your account apart.",
    },
    {
      icon: "🌸",
      title: "Keep Lowercase Aesthetics",
      text: "Typing handles in clean lowercase communicates calm, quiet confidence on Instagram profile headers.",
    },
  ],

  faqs: [
    {
      question: "How do I choose the best aesthetic instagram usernames?",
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
    title: "360+ Aesthetic Username for Instagram (2026) – Soft & Poetic",
    paragraphs: [
      "An aesthetic handle functions like a miniature mood board distilled into two poetic words. Selecting an aesthetic username for instagram immediately communicates your appreciation for soft light, gentle rhythms, and artistic depth.",
      "Browse through curated vibes including dreamy aesthetic usernames for instagram for girl, vintage grunge aesthetics, K-pop soft concepts, and soulful shayari usernames for instagram in Hindi and Urdu script.",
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
