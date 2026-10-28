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
    id: "queen-glow",
    label: "Queen Glow & Self-Respect",
    emoji: "👑",
    description:
      "High-value self love username for instagram for girl handles with unapologetic queen energy.",
    usernames: [
      {
        username: "her.own.muse",
        meaning: "Drawing inspiration from within rather than seeking external validation",
        tags: ["queen", "muse", "girls"],
      },
      {
        username: "queen.unbothered",
        meaning: "Graceful royalty untouched by rumors, drama, or negativity",
        tags: ["queen", "unbothered", "attitude"],
      },
      {
        username: "glowing.on.her.own",
        meaning: "Thriving independently with authentic inner illumination",
        tags: ["glow", "independent", "girls"],
      },
      {
        username: "sovereign.soul",
        meaning: "Completely autonomous and ruling one's own destiny",
        tags: ["sovereign", "soul", "queen"],
      },
      {
        username: "crowned.in.grace",
        meaning: "Wearing dignity and self-respect like an invisible tiara",
        tags: ["crowned", "grace", "royalty"],
      },
      {
        username: "unapologetic.aura",
        meaning: "Refusing to shrink oneself to fit into someone else's comfort zone",
        tags: ["aura", "unapologetic", "power"],
      },
      {
        username: "high.value.energy",
        meaning: "Recognizing that your time, peace, and love are premium currencies",
        tags: ["value", "energy", "standards"],
      },
      {
        username: "magnetic.goddess",
        meaning: "Radiating feminine mystery, power, and magnetic presence",
        tags: ["magnetic", "goddess", "feminine"],
      },
      {
        username: "prioritizing.her",
        meaning: "Putting personal happiness, health, and boundaries first",
        tags: ["priority", "selfcare", "girls"],
      },
      {
        username: "solitary.queen",
        meaning: "Comfortable in solitude and thriving without a crowd",
        tags: ["solitary", "queen", "peace"],
      },
      {
        username: "untouchable.vibe",
        meaning: "Vibrating so high that toxicity cannot reach your frequency",
        tags: ["untouchable", "frequency", "attitude"],
      },
      {
        username: "radiant.reign",
        meaning: "Governing daily life with gratitude, poise, and elegance",
        tags: ["radiant", "reign", "queen"],
      },
      {
        username: "majestic.mindset",
        meaning: "Thinking with clarity, wisdom, and regal confidence",
        tags: ["majestic", "mindset", "wisdom"],
      },
      {
        username: "divine.femme",
        meaning: "Honoring the sacred power of intuitive womanhood",
        tags: ["divine", "femme", "womanhood"],
      },
      {
        username: "aura.of.gold",
        meaning: "Carrying a warm, prosperous, and uplifting spirit",
        tags: ["aura", "gold", "prosperity"],
      },
      {
        username: "empress.energy",
        meaning: "Building an empire rooted in self-love and discernment",
        tags: ["empress", "empire", "luxury"],
      },
      {
        username: "regal.solitude",
        meaning: "Finding profound power in quiet, self-sufficient moments",
        tags: ["regal", "solitude", "class"],
      },
      {
        username: "unwavering.worth",
        meaning: "Recognizing self-worth is non-negotiable and inherent",
        tags: ["worth", "unwavering", "healing"],
      },
      {
        username: "noble.spirit.girl",
        meaning: "Possessing chivalry, kindness, and unyielding self-respect",
        tags: ["noble", "spirit", "girls"],
      },
      {
        username: "golden.boundary",
        meaning: "Protecting your aura with healthy, impenetrable boundaries",
        tags: ["golden", "boundary", "peace"],
      },
      {
        username: "her.highest.self",
        meaning: "Continuously evolving into the best version of who she is",
        tags: ["growth", "highest", "muse"],
      },
      {
        username: "velvet.crown",
        meaning: "A gentle touch with unbreakable regal authority",
        tags: ["velvet", "crown", "soft"],
      },
      {
        username: "sacred.standard",
        meaning: "Never settling for crumbs when you baked the entire cake",
        tags: ["standards", "sacred", "queen"],
      },
      {
        username: "luminous.royalty",
        meaning: "Lighting up every room with self-assured elegance",
        tags: ["luminous", "royalty", "elegance"],
      },
      {
        username: "fierce.grace.co",
        meaning: "Balancing fierce boundary-setting with graceful demeanor",
        tags: ["fierce", "grace", "bold"],
      },
      {
        username: "sovereign.femme",
        meaning: "An empowered woman claiming complete self-determination",
        tags: ["sovereign", "femme", "empowered"],
      },
      {
        username: "peace.over.people",
        meaning: "Choosing calm serenity over chaotic social validation",
        tags: ["peace", "calm", "boundaries"],
      },
      {
        username: "radiance.reclaimed",
        meaning: "Taking back your spark after surviving difficult seasons",
        tags: ["radiance", "reclaimed", "healing"],
      },
      {
        username: "infinite.glow.up",
        meaning: "A continuous inward glow that never dims or relies on others",
        tags: ["glow", "inward", "glowup"],
      },
      {
        username: "untamed.dignity",
        meaning: "Dignity that cannot be compromised by social pressure",
        tags: ["untamed", "dignity", "respect"],
      },
      {
        username: "solitary.pearl",
        meaning: "Formed under immense pressure into a priceless, rare gem",
        tags: ["pearl", "rare", "resilient"],
      },
      {
        username: "velvet.aura.queen",
        meaning: "A soft, inviting aura underpinned by absolute self-assurance",
        tags: ["velvet", "aura", "queen"],
      },
      {
        username: "diamond.spine",
        meaning: "Unbreakable backbone built on principles and self-trust",
        tags: ["diamond", "spine", "strength"],
      },
      {
        username: "serene.empress",
        meaning: "Total calm composure even amidst storm and upheaval",
        tags: ["serene", "empress", "calm"],
      },
      {
        username: "majestic.glow",
        meaning: "A natural regal shimmer that comes from sincere self-respect",
        tags: ["majestic", "glow", "presence"],
      },
      {
        username: "honoring.myself",
        meaning: "Making every choice a tribute to self-respect and peace",
        tags: ["honoring", "respect", "growth"],
      },
      {
        username: "limitless.femme",
        meaning: "Refusing artificial limitations placed on female potential",
        tags: ["limitless", "femme", "potential"],
      },
      {
        username: "poise.and.power",
        meaning: "A seamless harmony between graceful manners and personal power",
        tags: ["poise", "power", "class"],
      },
      {
        username: "celestial.empress",
        meaning: "Connected to cosmic alignment and regal self-possession",
        tags: ["celestial", "empress", "alignment"],
      },
      {
        username: "unshakeable.soul",
        meaning: "Rooted so deeply within that temporary opinions fade away",
        tags: ["unshakeable", "soul", "rooted"],
      },
      {
        username: "worthy.without.words",
        meaning: "Inherently deserving of good things without needing to explain",
        tags: ["worthy", "deserving", "truth"],
      },
      {
        username: "aura.of.opulence",
        meaning: "Rich in self-love, peace of mind, and inner stillness",
        tags: ["opulence", "rich", "mind"],
      },
      {
        username: "the.chosen.muse",
        meaning: "Choosing yourself first every single morning",
        tags: ["chosen", "muse", "selflove"],
      },
      {
        username: "velvet.throne",
        meaning: "A throne built on emotional sovereignty and gentle strength",
        tags: ["velvet", "throne", "strength"],
      },
      {
        username: "regal.resilience",
        meaning: "Bouncing back with heightened composure and beauty",
        tags: ["regal", "resilience", "beauty"],
      },
      {
        username: "golden.era.her",
        meaning: "Entering your most magnetic, confident, and peaceful chapter",
        tags: ["golden", "era", "growth"],
      },
      {
        username: "peace.crowned",
        meaning: "Wearing tranquility like the ultimate crown of victory",
        tags: ["peace", "crowned", "victory"],
      },
      {
        username: "divine.alignment",
        meaning: "Walking in lockstep with personal truth and emotional clarity",
        tags: ["divine", "alignment", "clarity"],
      },
      {
        username: "sanctuary.within",
        meaning: "Your own mind is your safest and most beautiful haven",
        tags: ["sanctuary", "mind", "haven"],
      },
      {
        username: "sovereign.bloom",
        meaning: "Opening up into full power on your own chosen timeline",
        tags: ["sovereign", "bloom", "timeline"],
      },
      {
        username: "queen.frequency",
        meaning: "Operating strictly on the frequency of self-respect and love",
        tags: ["frequency", "queen", "vibe"],
      },
      {
        username: "unbothered.glow",
        meaning: "Radiating effortless glow because irrelevant noise doesn't matter",
        tags: ["unbothered", "glow", "peace"],
      },
      {
        username: "glow.up.monarch",
        meaning: "Ruler of personal transformation and radiant health.",
        tags: ["glow up", "monarch", "transformation"],
      },
      {
        username: "crown.in.my.stride",
        meaning: "Walking with the unshakeable dignity of a sovereign.",
        tags: ["crown", "stride", "dignity"],
      },
      {
        username: "reign.over.myself",
        meaning: "Self-governance is the highest kingdom to rule.",
        tags: ["reign", "self-governance", "sovereign"],
      },
      {
        username: "golden.queen.energy",
        meaning: "Radiating warm solar confidence that empowers others.",
        tags: ["golden", "queen energy", "confidence"],
      },
      {
        username: "unshakable.glow.she",
        meaning: "A glow born from overcoming hardships and smiling.",
        tags: ["unshakable", "glow", "resilience"],
      },
      {
        username: "sovereign.self.worth",
        meaning: "Self-worth pegged to internal values, not praise.",
        tags: ["self worth", "values", "sovereign"],
      },
      {
        username: "radiant.tiara.x",
        meaning: "Wearing self-acceptance like an invisible sparkling crown.",
        tags: ["radiant", "tiara", "self-acceptance"],
      },
      {
        username: "queen.of.my.peace",
        meaning: "Defending tranquility like a royal castle perimeter.",
        tags: ["peace", "queen", "boundaries"],
      },
      {
        username: "auric.goddess.glow",
        meaning: "A golden auric field that rejects negative energy.",
        tags: ["auric", "goddess", "positive"],
      },
      {
        username: "glow.from.within.co",
        meaning: "Beauty originating from deep self-respect and hydration.",
        tags: ["glow within", "self-respect", "health"],
      },
      {
        username: "empress.of.boundaries",
        meaning: "Setting loving but firm limits with total grace.",
        tags: ["empress", "boundaries", "limits"],
      },
      {
        username: "luminous.self.love",
        meaning: "Shining bright because you stopped criticizing yourself.",
        tags: ["luminous", "self-love", "kindness"],
      },
      {
        username: "gilded.resilience.she",
        meaning: "Golden strength forged through overcoming self-doubt.",
        tags: ["gilded", "resilience", "strength"],
      },
      {
        username: "shehzadi.e.sukoon",
        meaning: "Princess whose greatest luxury is peaceful sleep.",
        tags: ["shehzadi", "sukoon", "peace"],
      },
      {
        username: "divine.feminine.glow",
        meaning: "Honoring intuition, nurturing self, and thriving.",
        tags: ["divine feminine", "glow", "intuition"],
      },
      {
        username: "throne.of.self.respect",
        meaning: "Sitting firmly on a foundation of honest integrity.",
        tags: ["throne", "self-respect", "integrity"],
      },
      {
        username: "radiant.monarchy.in",
        meaning: "Empowering yourself to lead without waiting for a savior.",
        tags: ["radiant", "lead", "empowered"],
      },
      {
        username: "halo.of.confidence",
        meaning: "A natural halo of charisma that lights up feeds.",
        tags: ["halo", "confidence", "charisma"],
      },
      {
        username: "queen.unapologetic",
        meaning: "Zero apologies for taking up space and succeeding.",
        tags: ["queen", "unapologetic", "succeed"],
      },
      {
        username: "golden.glow.diaries",
        meaning: "Chronicling daily routines of self-care and growth.",
        tags: ["golden glow", "diaries", "routine"],
      },
      {
        username: "sovereign.goddess.x",
        meaning: "Divine woman honoring her sacred worth.",
        tags: ["sovereign", "goddess", "sacred"],
      },
      {
        username: "crowned.in.confidence",
        meaning: "Wearing self-trust as the ultimate accessory.",
        tags: ["crowned", "self-trust", "confidence"],
      },
      {
        username: "radiance.unbound.she",
        meaning: "Letting natural gifts shine without shrinking.",
        tags: ["radiance", "unbound", "shine"],
      },
      {
        username: "aurora.of.self.love",
        meaning: "Dawn of loving yourself after long dark nights.",
        tags: ["aurora", "self-love", "dawn"],
      },
      {
        username: "empowered.empress.co",
        meaning: "Empowering women around you by leading by example.",
        tags: ["empowered", "empress", "lead"],
      },
      {
        username: "queen.of.my.orbit",
        meaning: "The center of your own life, orbiting nobody else.",
        tags: ["queen", "orbit", "center"],
      },
      {
        username: "glow.with.grace.in",
        meaning: "Gentle kindness coupled with unbreakable backbone.",
        tags: ["grace", "glow", "backbone"],
      },
      {
        username: "golden.hour.queen.x",
        meaning: "Basking in the golden warmth of self-worth.",
        tags: ["golden hour", "queen", "worth"],
      },
      {
        username: "unyielding.queen.glow",
        meaning: "A glow that refuses to dim for anyone's comfort.",
        tags: ["unyielding", "glow", "sovereign"],
      },
      {
        username: "divine.queen.energy.in",
        meaning: "Radiating regal Indian feminine empowerment.",
        tags: ["divine queen", "energy", "india"],
      },
      {
        username: "sovereign.glow.vault",
        meaning: "Locker holding hard-won lessons of self-love.",
        tags: ["sovereign glow", "vault", "lessons"],
      },
      {
        username: "radiant.crown.diaries",
        meaning: "Documenting the joy of finally choosing yourself.",
        tags: ["radiant", "crown", "choose yourself"],
      },
      {
        username: "ultimate.queen.glow",
        meaning: "The definitive queen glow self-love handle.",
        tags: ["ultimate", "queen glow", "definitive"],
      },
    ],
  },
  {
    id: "soft-healing",
    label: "Soft Healing & Inner Peace",
    emoji: "🕊️",
    description:
      "Gentle self love username for instagram handles capturing emotional restoration and stillness.",
    usernames: [
      {
        username: "healing.bloom",
        meaning: "Growing gently through what you go through without rushing",
        tags: ["healing", "bloom", "soft"],
      },
      {
        username: "peaceful.solace",
        meaning: "Finding gentle comfort, stillness, and quiet joy inside oneself",
        tags: ["peace", "solace", "calm"],
      },
      {
        username: "serene.self",
        meaning: "A calm, tranquil heart rooted firmly in gentle self-love",
        tags: ["serene", "calm", "tranquil"],
      },
      {
        username: "velvet.healing",
        meaning: "A tender, compassionate approach to recovery and growth",
        tags: ["velvet", "healing", "tender"],
      },
      {
        username: "lunar.solitude",
        meaning: "Embracing peaceful alone time and reflective lunar stillness",
        tags: ["lunar", "solitude", "moon"],
      },
      {
        username: "gentle.frequency",
        meaning: "Living on a high-vibe, low-stress emotional wavelength",
        tags: ["gentle", "frequency", "calm"],
      },
      {
        username: "soft.soul.sanctuary",
        meaning: "A sacred haven for a sensitive, tender-hearted soul",
        tags: ["soft", "soul", "sanctuary"],
      },
      {
        username: "whispering.peace",
        meaning: "Peace so deep and still it feels like a quiet hush",
        tags: ["peace", "whisper", "stillness"],
      },
      {
        username: "restoring.radiance",
        meaning: "Slowly rekindling your light after long winter seasons",
        tags: ["restoring", "radiance", "light"],
      },
      {
        username: "tranquil.mind.era",
        meaning: "Living in an era characterized by quiet mental clarity",
        tags: ["tranquil", "mind", "era"],
      },
      {
        username: "gentle.with.myself",
        meaning: "Replacing harsh internal judgment with patient compassion",
        tags: ["compassion", "gentle", "patience"],
      },
      {
        username: "solace.in.silence",
        meaning: "Finding nourishment and restoration in quiet spaces",
        tags: ["solace", "silence", "calm"],
      },
      {
        username: "healing.tides",
        meaning: "Allowing pain to wash away like rhythmic ocean waves",
        tags: ["tides", "ocean", "waves"],
      },
      {
        username: "softly.rebuilding",
        meaning: "Putting pieces back together with patience and gold glue",
        tags: ["rebuilding", "soft", "kintsugi"],
      },
      {
        username: "inner.sanctuary",
        meaning: "A mental refuge untouched by outside storms and chaos",
        tags: ["sanctuary", "inner", "peace"],
      },
      {
        username: "peace.in.slow.steps",
        meaning: "Taking small daily breaths toward complete emotional wholeness",
        tags: ["steps", "slow", "wholeness"],
      },
      {
        username: "stillness.seeker",
        meaning: "Prioritizing calm afternoons over noisy rush and hustle",
        tags: ["stillness", "seeker", "rest"],
      },
      {
        username: "gentle.awakening",
        meaning: "Waking up to your real worth with a soft morning smile",
        tags: ["awakening", "gentle", "worth"],
      },
      {
        username: "tender.growth",
        meaning: "Nurturing inner buds with sunlight, hydration, and patience",
        tags: ["tender", "growth", "nature"],
      },
      {
        username: "serenity.haven",
        meaning: "An oasis of tranquility where stress is not invited",
        tags: ["serenity", "haven", "oasis"],
      },
      {
        username: "calm.breath.club",
        meaning: "A reminder to breathe deeply and release unneeded tension",
        tags: ["calm", "breath", "release"],
      },
      {
        username: "soul.soothing.era",
        meaning: "Choosing soothing teas, cozy blankets, and warm thoughts",
        tags: ["soothing", "era", "cozy"],
      },
      {
        username: "healing.me.slowly",
        meaning: "Respecting the natural rhythm of personal emotional healing",
        tags: ["slow", "healing", "rhythm"],
      },
      {
        username: "cloud.soft.heart",
        meaning: "Protecting a sensitive heart while keeping it light and soft",
        tags: ["cloud", "soft", "heart"],
      },
      {
        username: "unburdened.soul",
        meaning: "Letting go of heavy luggage that was never yours to carry",
        tags: ["unburdened", "soul", "freedom"],
      },
      {
        username: "restful.reverie",
        meaning: "Dreamy, quiet reflection that restores tired creative energy",
        tags: ["restful", "reverie", "dreamy"],
      },
      {
        username: "gentle.breeze.vibe",
        meaning: "Moving lightly through the world like an evening spring breeze",
        tags: ["breeze", "spring", "light"],
      },
      {
        username: "peaceful.pastures",
        meaning: "Dwelling mentally beside calm waters and green hills",
        tags: ["peaceful", "pastures", "nature"],
      },
      {
        username: "soft.glow.within",
        meaning: "An authentic inner light that softens every sharp edge",
        tags: ["soft", "glow", "warmth"],
      },
      {
        username: "reclaiming.my.calm",
        meaning: "Refusing to let emergency moods disrupt your center",
        tags: ["reclaiming", "calm", "center"],
      },
      {
        username: "tenderhearted.era",
        meaning: "Proud of feeling deeply and staying vulnerable and kind",
        tags: ["tender", "deep", "kindness"],
      },
      {
        username: "tranquil.waters.me",
        meaning: "Still waters reflecting blue skies and personal harmony",
        tags: ["waters", "tranquil", "harmony"],
      },
      {
        username: "forgiving.myself",
        meaning: "Releasing past mistakes and extending mercy to your younger self",
        tags: ["forgiving", "mercy", "past"],
      },
      {
        username: "soft.roots.deep",
        meaning: "Gentle branches supported by deeply anchored roots of peace",
        tags: ["roots", "anchored", "peace"],
      },
      {
        username: "healing.notes.co",
        meaning: "Writing melody out of life's challenging chapters",
        tags: ["notes", "melody", "life"],
      },
      {
        username: "serene.solitude",
        meaning: "Finding true joy in your own company and quiet thoughts",
        tags: ["solitude", "joy", "reflection"],
      },
      {
        username: "patient.blooming",
        meaning: "Allowing your flower to open when the sun is ready",
        tags: ["patient", "blooming", "flower"],
      },
      {
        username: "gentle.boundaries",
        meaning: "Setting firm boundaries with a calm, peaceful voice",
        tags: ["boundaries", "firm", "calm"],
      },
      {
        username: "pure.solace.hub",
        meaning: "The center point of rest, calm, and genuine rejuvenation",
        tags: ["solace", "pure", "rest"],
      },
      {
        username: "healing.wavelength",
        meaning: "Attuned to therapeutic music, books, and nature walks",
        tags: ["wavelength", "nature", "music"],
      },
      {
        username: "velvet.whispers",
        meaning: "Speaking kindly and gently to yourself in private thoughts",
        tags: ["velvet", "whispers", "kind"],
      },
      {
        username: "still.lake.mind",
        meaning: "A mind as unruffled and clear as a mountain lake at dawn",
        tags: ["lake", "clear", "dawn"],
      },
      {
        username: "breath.and.bloom",
        meaning: "Inhaling peace, exhaling worry, and blooming in time",
        tags: ["breath", "bloom", "peace"],
      },
      {
        username: "soothing.light",
        meaning: "Soft candlelight bringing warmth to chilly emotional spaces",
        tags: ["soothing", "light", "candle"],
      },
      {
        username: "safe.in.my.arms",
        meaning: "Becoming your own primary source of safety and love",
        tags: ["safe", "arms", "comfort"],
      },
      {
        username: "gentle.glow.up",
        meaning: "A glow up achieved through rest, hydration, and boundaries",
        tags: ["glowup", "rest", "hydration"],
      },
      {
        username: "restorative.soul",
        meaning: "Allowing natural healing processes to mend spirit and mind",
        tags: ["restorative", "soul", "mind"],
      },
      {
        username: "calm.tides.ahead",
        meaning: "Navigating forward into tranquil and calm emotional waters",
        tags: ["tides", "future", "calm"],
      },
      {
        username: "peace.blooming",
        meaning: "Sprouting petals of stillness across daily routines",
        tags: ["peace", "petals", "routine"],
      },
      {
        username: "tender.compassion",
        meaning: "Treating yourself like someone you deeply adore and care for",
        tags: ["compassion", "love", "care"],
      },
      {
        username: "solace.and.light",
        meaning: "The perfect union of quiet sanctuary and illuminating hope",
        tags: ["solace", "light", "hope"],
      },
      {
        username: "whispering.blooms",
        meaning: "Flowers that open quietly in secret gardens of peace",
        tags: ["blooms", "secret", "garden"],
      },
      {
        username: "tender.healing.notes",
        meaning: "Treating past emotional wounds with gentle patience.",
        tags: ["tender", "healing", "patience"],
      },
      {
        username: "breath.by.breath.she",
        meaning: "Overcoming anxiety one deep breath at a time.",
        tags: ["breath", "anxiety", "peace"],
      },
      {
        username: "gentle.unraveling.co",
        meaning: "Slowly undoing knots of childhood conditioning.",
        tags: ["gentle", "unraveling", "conditioning"],
      },
      {
        username: "soft.sanctuary.in",
        meaning: "Creating a quiet inner room where peace lives.",
        tags: ["soft", "sanctuary", "inner peace"],
      },
      {
        username: "healing.in.silence",
        meaning: "Quiet recovery away from social media performance.",
        tags: ["healing", "silence", "recovery"],
      },
      {
        username: "kintsugi.heart.glow",
        meaning: "Repairing broken pieces with gold lacquer seams.",
        tags: ["kintsugi", "gold", "repair"],
      },
      {
        username: "tender.with.myself",
        meaning: "Speaking to yourself with kind encouraging words.",
        tags: ["tender", "self-talk", "kindness"],
      },
      {
        username: "peace.over.perfection",
        meaning: "Choosing mental health over impossible beauty standards.",
        tags: ["peace", "perfection", "mental health"],
      },
      {
        username: "soft.rebuilding.days",
        meaning: "Piecemeal reconstruction of joy after depression.",
        tags: ["rebuilding", "joy", "depression"],
      },
      {
        username: "grace.for.my.mistakes",
        meaning: "Forgiving the younger version of yourself who didn't know.",
        tags: ["grace", "mistakes", "forgiveness"],
      },
      {
        username: "unclenching.my.jaw",
        meaning: "Reminding shoulders and jaw to release tension.",
        tags: ["unclenching", "release", "tension"],
      },
      {
        username: "healing.waters.flow",
        meaning: "Drinking cold water, crying tears, washing clean.",
        tags: ["healing waters", "cleanse", "refresh"],
      },
      {
        username: "soothing.solace.co",
        meaning: "Comforting your nervous system with warm blankets.",
        tags: ["soothing", "solace", "nervous system"],
      },
      {
        username: "gentle.patience.she",
        meaning: "Allowing recovery to take as long as it needs.",
        tags: ["gentle", "patience", "recovery"],
      },
      {
        username: "healing.at.my.pace",
        meaning: "Refusing to rush emotional integration.",
        tags: ["my pace", "healing", "refuse rush"],
      },
      {
        username: "soft.self.compassion",
        meaning: "Holding yourself with the love you give others.",
        tags: ["self-compassion", "holding", "love"],
      },
      {
        username: "recovering.my.peace",
        meaning: "Reclaiming the joy that drama stole from you.",
        tags: ["recovering", "peace", "joy"],
      },
      {
        username: "tender.roots.growing",
        meaning: "New emotional roots drinking clean soil nutrients.",
        tags: ["tender roots", "growing", "nutrients"],
      },
      {
        username: "calm.after.the.storm.she",
        meaning: "The sacred stillness when the hurricane passes.",
        tags: ["calm", "storm", "stillness"],
      },
      {
        username: "soft.words.to.myself",
        meaning: "Replacing inner critic with an inner supporter.",
        tags: ["soft words", "supporter", "inner critic"],
      },
      {
        username: "safe.inside.my.skin",
        meaning: "Finally feeling at home in your own physical body.",
        tags: ["safe", "skin", "body positivity"],
      },
      {
        username: "healing.heart.space",
        meaning: "Expanding chest capacity to feel joy again.",
        tags: ["healing heart", "space", "joy"],
      },
      {
        username: "gentle.morning.light.co",
        meaning: "Sunbeams waking up a girl who chose to heal.",
        tags: ["gentle light", "morning", "wake"],
      },
      {
        username: "solace.in.breathing",
        meaning: "Inhale courage, exhale the expectations of others.",
        tags: ["inhale", "exhale", "courage"],
      },
      {
        username: "tender.resilience.hub",
        meaning: "Strength that doesn't need to be loud or aggressive.",
        tags: ["tender", "resilience", "strength"],
      },
      {
        username: "healing.and.blooming",
        meaning: "Wounds turning into fertile soil for blossoms.",
        tags: ["healing", "blooming", "blossom"],
      },
      {
        username: "peaceful.recovery.in",
        meaning: "Choosing gentle recovery over chaotic hustle.",
        tags: ["peaceful", "recovery", "gentle"],
      },
      {
        username: "soft.restoration.co",
        meaning: "Restoring the soul through rest and good nutrition.",
        tags: ["restoration", "rest", "nutrition"],
      },
      {
        username: "safe.haven.within",
        meaning: "Becoming your own safest refuge.",
        tags: ["safe haven", "refuge", "inner safe"],
      },
      {
        username: "healing.light.diaries",
        meaning: "Recording small daily victories in mental health.",
        tags: ["healing light", "victories", "mental health"],
      },
      {
        username: "tender.unfolding.she",
        meaning: "Unfolding like a lotus from muddy water.",
        tags: ["lotus", "muddy water", "unfolding"],
      },
      {
        username: "gentle.spirit.healing",
        meaning: "Treating emotional trauma like a sprained ankle.",
        tags: ["gentle spirit", "care", "rest"],
      },
      {
        username: "soft.healing.sanctuary",
        meaning: "The ultimate soft healing self-love username.",
        tags: ["soft healing", "sanctuary", "definitive"],
      },
    ],
  },
  {
    id: "blooming-slow-living",
    label: "Blooming & Slow Living",
    emoji: "🌿",
    description:
      "Mindful and organic self love instagram usernames celebrating slow mornings and intentional life.",
    usernames: [
      {
        username: "purely.blooming",
        meaning: "Unapologetically growing and blossoming at your own pace",
        tags: ["pure", "blooming", "nature"],
      },
      {
        username: "slow.morning.glow",
        meaning: "Savoring quiet sunrise moments with warm coffee and gratitude",
        tags: ["morning", "slow", "coffee"],
      },
      {
        username: "sunlit.affirmations",
        meaning: "Bright, daily positive self-talk warming the day",
        tags: ["sunlit", "affirmations", "bright"],
      },
      {
        username: "botanical.soul",
        meaning: "Living in harmony with organic seasons and natural cycles",
        tags: ["botanical", "organic", "cycles"],
      },
      {
        username: "warm.cottage.heart",
        meaning: "Nostalgic, earthy warmth rooted in home comfort and peace",
        tags: ["cottage", "earthy", "warmth"],
      },
      {
        username: "slow.living.era",
        meaning: "Choosing mindful pace over mindless consumerist rushing",
        tags: ["slow", "living", "mindful"],
      },
      {
        username: "honey.and.sunlight",
        meaning: "Sweet, golden warmth poured into everyday simple things",
        tags: ["honey", "sunlight", "golden"],
      },
      {
        username: "golden.hour.bloom",
        meaning: "Catching the sweetest light right when day turns to dusk",
        tags: ["golden", "hour", "light"],
      },
      {
        username: "earthy.and.aligned",
        meaning: "Grounding bare feet into earth and feeling naturally centered",
        tags: ["earthy", "grounded", "aligned"],
      },
      {
        username: "mindful.meadows",
        meaning: "Open spaces filled with wild flowers and intentional breathing",
        tags: ["meadow", "wildflower", "breathing"],
      },
      {
        username: "slowly.unfolding",
        meaning: "Letting your story unfold chapter by chapter without hurry",
        tags: ["unfolding", "story", "patience"],
      },
      {
        username: "wildflower.spirit",
        meaning: "Growing freely in places where no one expected beauty to bloom",
        tags: ["wildflower", "free", "resilience"],
      },
      {
        username: "sunshine.in.her.cup",
        meaning: "Drinking in optimism, joy, and simple everyday wonders",
        tags: ["sunshine", "optimism", "joy"],
      },
      {
        username: "blooming.season.co",
        meaning: "Officially entering your most abundant and fruitful season",
        tags: ["season", "abundant", "blooming"],
      },
      {
        username: "linen.and.lavender",
        meaning: "Crisp, clean, natural textures bringing calm simplicity",
        tags: ["linen", "lavender", "clean"],
      },
      {
        username: "tea.and.tranquility",
        meaning: "Quiet afternoons with chamomile tea and favorite novels",
        tags: ["tea", "reading", "tranquility"],
      },
      {
        username: "sunkissed.patience",
        meaning: "Warm patience that allows fruit to ripen naturally",
        tags: ["sunkissed", "ripen", "fruit"],
      },
      {
        username: "natural.flow.state",
        meaning: "Allowing life to glide along without forced resistance",
        tags: ["flow", "natural", "state"],
      },
      {
        username: "petals.and.prose",
        meaning: "Combining love of botanical beauty with thoughtful journaling",
        tags: ["petals", "prose", "journal"],
      },
      {
        username: "slow.dusk.walks",
        meaning: "Evening strolls breathing in fresh dusk air and sunset hues",
        tags: ["dusk", "walks", "sunset"],
      },
      {
        username: "morning.dew.mind",
        meaning: "Fresh, clean, and clear mental start every single morning",
        tags: ["dew", "fresh", "morning"],
      },
      {
        username: "moss.and.morning",
        meaning: "Green, dewy, quiet forest aesthetic celebrating deep earth",
        tags: ["moss", "forest", "nature"],
      },
      {
        username: "slow.blooming.life",
        meaning: "Recognizing that slow-growing oak trees withstand all storms",
        tags: ["oak", "slow", "endurance"],
      },
      {
        username: "simple.pleasures.me",
        meaning: "Finding immense delight in hot bread, clean sheets, and sun",
        tags: ["simple", "pleasure", "delight"],
      },
      {
        username: "sunlit.sanctuary",
        meaning: "A sun-drenched nook filled with plants and peaceful books",
        tags: ["sunlit", "plants", "books"],
      },
      {
        username: "wild.fern.whisper",
        meaning: "Quiet, resilient forest greenery thriving in soft shade",
        tags: ["fern", "shade", "green"],
      },
      {
        username: "warm.porch.vibes",
        meaning: "Relaxing on a wooden porch watching afternoon clouds drift",
        tags: ["porch", "clouds", "relax"],
      },
      {
        username: "botanical.repose",
        meaning: "Resting amidst greenery and recharging creative batteries",
        tags: ["botanical", "repose", "recharge"],
      },
      {
        username: "blooming.inwardly",
        meaning: "Cultivating internal qualities rather than just external looks",
        tags: ["inward", "blooming", "spirit"],
      },
      {
        username: "intentional.breath",
        meaning: "Breathing with deliberate awareness and gratitude for life",
        tags: ["intentional", "breath", "gratitude"],
      },
      {
        username: "meadow.whispers",
        meaning: "Hearing the gentle counsel of nature in rustling grass",
        tags: ["meadow", "whispers", "wind"],
      },
      {
        username: "daisy.chains.era",
        meaning: "Simple childhood innocence preserved in mature self-love",
        tags: ["daisy", "innocence", "joy"],
      },
      {
        username: "rooted.in.grace",
        meaning: "Deep roots providing unwavering stability during high winds",
        tags: ["rooted", "grace", "stability"],
      },
      {
        username: "slowly.savoring",
        meaning: "Tasting each moment instead of wolfing down days in haste",
        tags: ["savoring", "moment", "mindful"],
      },
      {
        username: "golden.afternoons",
        meaning: "Afternoons steeped in golden honey and peaceful silence",
        tags: ["golden", "afternoon", "honey"],
      },
      {
        username: "botanic.breeze",
        meaning: "A gentle fragrant wind carrying blossom scents through open windows",
        tags: ["breeze", "blossom", "fragrant"],
      },
      {
        username: "earthy.serenade",
        meaning: "Music made from raindrops falling on cedar wood and leaves",
        tags: ["cedar", "rain", "earthy"],
      },
      {
        username: "cottage.core.soul",
        meaning: "Embracing homemade sourdough, vintage aprons, and slow pace",
        tags: ["cottagecore", "vintage", "slow"],
      },
      {
        username: "wildflower.path",
        meaning: "Choosing untraditional paths that brim with natural wonder",
        tags: ["path", "untraditional", "wonder"],
      },
      {
        username: "sunlit.porch.reads",
        meaning: "Quiet reading corners bathed in natural ambient sunlight",
        tags: ["reading", "porch", "sunlight"],
      },
      {
        username: "quiet.greenery",
        meaning: "Potted plants growing slowly on sunny windowsill ledges",
        tags: ["plants", "windowsill", "quiet"],
      },
      {
        username: "deliberate.days",
        meaning: "Spending hours on what truly matters to your heart",
        tags: ["deliberate", "heart", "values"],
      },
      {
        username: "breathing.in.green",
        meaning: "Spending intentional time in pine forests to clear mental fog",
        tags: ["pine", "forest", "mental"],
      },
      {
        username: "slow.steps.forward",
        meaning: "Continuous, patient forward motion without frantic haste",
        tags: ["steps", "patient", "forward"],
      },
      {
        username: "natural.glow.era",
        meaning: "Skin and soul glowing from whole food, sleep, and sunshine",
        tags: ["natural", "sleep", "sunshine"],
      },
      {
        username: "peaceful.roots.co",
        meaning: "Strong emotional foundation grounded in wholesome values",
        tags: ["roots", "foundation", "values"],
      },
      {
        username: "blooming.at.dusk",
        meaning: "Night-blooming jasmine spreading sweet scent under stars",
        tags: ["jasmine", "dusk", "stars"],
      },
      {
        username: "honeycomb.heart",
        meaning: "A warm, structured home for sweet and nourishing feelings",
        tags: ["honeycomb", "sweet", "nourish"],
      },
      {
        username: "morning.mist.vibes",
        meaning: "Cool, quiet mist softening the world at early sunrise",
        tags: ["mist", "sunrise", "cool"],
      },
      {
        username: "earth.and.amber",
        meaning: "Warm resin and rich soil forming an organic scent of peace",
        tags: ["amber", "earth", "resin"],
      },
      {
        username: "slowly.healing.earth",
        meaning: "Walking gently upon the ground and loving your own pace",
        tags: ["walking", "ground", "gentle"],
      },
      {
        username: "sunlit.bloom.era",
        meaning: "A golden season of blossoms, fresh fruit, and genuine rest",
        tags: ["bloom", "golden", "rest"],
      },
      {
        username: "slow.blooming.rose",
        meaning: "Taking time to unfold without artificial fertilizers.",
        tags: ["slow blooming", "rose", "patience"],
      },
      {
        username: "chamomile.and.calm",
        meaning: "Warm floral tea brewed while watching birds.",
        tags: ["chamomile", "calm", "tea"],
      },
      {
        username: "unhurried.mornings.co",
        meaning: "Waking up without screaming alarms; sipping coffee slow.",
        tags: ["unhurried", "mornings", "coffee"],
      },
      {
        username: "cottage.garden.solace",
        meaning: "Planting rosemary and lavender in backyard soil.",
        tags: ["cottage garden", "herbs", "solace"],
      },
      {
        username: "slow.living.diaries.in",
        meaning: "Rejecting burnout culture in favor of handmade meals.",
        tags: ["slow living", "burnout free", "meals"],
      },
      {
        username: "blooming.in.my.season",
        meaning: "Remembering that winter trees bloom in spring.",
        tags: ["season", "blooming", "spring"],
      },
      {
        username: "sunlit.pantry.aesthetic",
        meaning: "Glass jars of sourdough, honey, and whole grains.",
        tags: ["pantry", "sourdough", "honey"],
      },
      {
        username: "baking.bread.and.peace",
        meaning: "Kneading dough as a tactile form of meditation.",
        tags: ["baking bread", "peace", "meditation"],
      },
      {
        username: "meadow.walks.daily",
        meaning: "Daily walks through wildflower paths to reset eyes.",
        tags: ["meadow", "walks", "nature"],
      },
      {
        username: "slow.crafted.life",
        meaning: "Building a life intentionally by hand with care.",
        tags: ["slow crafted", "care", "intentional"],
      },
      {
        username: "blooming.at.own.pace",
        meaning: "Not competing with other flowers; just soaking in sun.",
        tags: ["own pace", "flower", "sunshine"],
      },
      {
        username: "linen.and.lavender.co",
        meaning: "Drying washed linen sheets on clotheslines in wind.",
        tags: ["linen", "lavender", "clothesline"],
      },
      {
        username: "slow.paced.happiness",
        meaning: "Joy found in book pages, soup bowls, and cats.",
        tags: ["slow paced", "happiness", "books"],
      },
      {
        username: "wildflower.blooming.she",
        meaning: "Thriving without manicured gardens or rules.",
        tags: ["wildflower", "blooming", "free"],
      },
      {
        username: "tea.and.tending.garden",
        meaning: "Weeding flowerbeds with hot peppermint tea nearby.",
        tags: ["tea", "garden", "tending"],
      },
      {
        username: "slow.dusk.strolls",
        meaning: "Walking under pink sunset skies with zero rush.",
        tags: ["slow dusk", "stroll", "sunset"],
      },
      {
        username: "blooming.from.within.x",
        meaning: "External beauty flowing from peaceful interior life.",
        tags: ["blooming", "within", "interior"],
      },
      {
        username: "countryside.calm.log",
        meaning: "Escaping city sirens to hear crickets and owls.",
        tags: ["countryside", "calm", "crickets"],
      },
      {
        username: "handpicked.moments.co",
        meaning: "Cherishing small golden moments like ripe berries.",
        tags: ["handpicked", "moments", "berries"],
      },
      {
        username: "slow.burning.candle.co",
        meaning: "Beeswax candles filling rooms with honey scent.",
        tags: ["beeswax", "candle", "honey"],
      },
      {
        username: "blooming.in.the.shade",
        meaning: "Flourishing even when spotlights are off.",
        tags: ["blooming", "shade", "quiet"],
      },
      {
        username: "quiet.afternoon.reading",
        meaning: "Getting lost in a paperback novel by open windows.",
        tags: ["reading", "paperback", "window"],
      },
      {
        username: "garden.of.contentment",
        meaning: "Being happy with what is already on your plate.",
        tags: ["garden", "contentment", "gratitude"],
      },
      {
        username: "slow.seasons.diaries",
        meaning: "Honoring the rhythm of autumn, winter, spring, summer.",
        tags: ["seasons", "rhythm", "nature"],
      },
      {
        username: "blooming.wild.and.free",
        meaning: "Spreading seeds across open mountain meadows.",
        tags: ["wild", "free", "seeds"],
      },
      {
        username: "simplicity.and.sunlight",
        meaning: "Living simply with clean sunlight and good health.",
        tags: ["simplicity", "sunlight", "health"],
      },
      {
        username: "the.slow.lane.club",
        meaning: "Happily driving in the slow lane enjoying scenery.",
        tags: ["slow lane", "scenery", "enjoy"],
      },
      {
        username: "blooming.soul.archive",
        meaning: "Archiving milestones of personal growth and peace.",
        tags: ["blooming soul", "milestones", "archive"],
      },
      {
        username: "porch.rocking.chair.log",
        meaning: "Watching thunderstorms roll across hills from rocking chairs.",
        tags: ["porch", "rocking chair", "calm"],
      },
      {
        username: "slow.living.sanctuary",
        meaning: "The ultimate refuge from modern hyper-speed burnout.",
        tags: ["slow living", "burnout", "sanctuary"],
      },
      {
        username: "mindful.blooming.she",
        meaning: "Mindfully unfolding petals toward the light.",
        tags: ["mindful", "unfolding", "light"],
      },
      {
        username: "sunlit.slow.days",
        meaning: "Days filled with warmth, deep breaths, and ease.",
        tags: ["sunlit", "ease", "breaths"],
      },
      {
        username: "slow.blooming.official",
        meaning: "The definitive slow living and blooming handle.",
        tags: ["slow blooming", "official", "definitive"],
      },
    ],
  },
  {
    id: "confident-savage",
    label: "Confident & Savage Self-Love",
    emoji: "🔥",
    description:
      "Fierce, unbothered self love usernames for Instagram with fearless attitude and high standards.",
    usernames: [
      {
        username: "savage.selflove",
        meaning: "Loving yourself so aggressively that nobody can take advantage",
        tags: ["savage", "selflove", "fierce"],
      },
      {
        username: "unbothered.and.blessed",
        meaning: "Completely immune to petty gossip and walking in deep blessing",
        tags: ["unbothered", "blessed", "attitude"],
      },
      {
        username: "too.busy.glowing",
        meaning: "Having no time for gossip because personal goals take all focus",
        tags: ["glowing", "focus", "goals"],
      },
      {
        username: "standards.on.orbit",
        meaning: "Standards set so high that toxic people get altitude sickness",
        tags: ["standards", "orbit", "savage"],
      },
      {
        username: "flaws.and.fire",
        meaning: "Embracing imperfections while burning with undeniable passion",
        tags: ["flaws", "fire", "passion"],
      },
      {
        username: "unapologetic.reign",
        meaning: "Owning your wins, failures, and growth without apologizing",
        tags: ["unapologetic", "reign", "power"],
      },
      {
        username: "she.is.the.prize",
        meaning: "Remembering that you bring the table, chairs, and feast yourself",
        tags: ["prize", "worth", "queen"],
      },
      {
        username: "boldly.autonomous",
        meaning: "Making decisions without checking if others approve first",
        tags: ["autonomous", "bold", "independent"],
      },
      {
        username: "untouchable.aura.co",
        meaning: "Energy protected so fiercely that darkness can't penetrate",
        tags: ["untouchable", "aura", "protection"],
      },
      {
        username: "reclaiming.my.time",
        meaning: "Cutting off dead weight relationships to preserve focus",
        tags: ["time", "reclaiming", "boundaries"],
      },
      {
        username: "savage.peace.era",
        meaning: "Protecting inner serenity with ruthless discernment and calm",
        tags: ["savage", "peace", "calm"],
      },
      {
        username: "not.your.cup.of.tea",
        meaning: "Proud to be scotch and champagne rather than ordinary tea",
        tags: ["champagne", "unique", "bold"],
      },
      {
        username: "expensive.mindset",
        meaning: "Mindset cultivated with wisdom, discernment, and rare luxury",
        tags: ["expensive", "mindset", "wisdom"],
      },
      {
        username: "zero.apologies.given",
        meaning: "No apologies for choosing peace, ambition, and authentic joy",
        tags: ["apologies", "truth", "joy"],
      },
      {
        username: "queen.without.apology",
        meaning: "Reigning with head held high and zero need for permission",
        tags: ["queen", "permission", "power"],
      },
      {
        username: "fearless.femme.fatale",
        meaning: "Dangerous because she loves herself completely and fears nothing",
        tags: ["fearless", "femme", "danger"],
      },
      {
        username: "high.standards.club",
        meaning: "Membership requires emotional maturity and authentic self-love",
        tags: ["standards", "club", "maturity"],
      },
      {
        username: "unshakeable.confidence",
        meaning: "Confidence built on survived storms, not empty flattery",
        tags: ["unshakeable", "confidence", "survival"],
      },
      {
        username: "bold.and.unbroken",
        meaning: "Surviving heavy trials with spirit intact and fire blazing",
        tags: ["bold", "unbroken", "trials"],
      },
      {
        username: "out.of.your.league",
        meaning: "Playing in a league where self-respect is the MVP award",
        tags: ["league", "mvp", "respect"],
      },
      {
        username: "self.chosen.first",
        meaning: "Putting your own oxygen mask on first every single flight",
        tags: ["chosen", "flight", "oxygen"],
      },
      {
        username: "untamed.radiance",
        meaning: "A brilliance that refuses to be diminished by jealous eyes",
        tags: ["untamed", "radiance", "brilliance"],
      },
      {
        username: "flawless.in.flaws",
        meaning: "Recognizing that human quirks add irresistible character",
        tags: ["flawless", "quirks", "character"],
      },
      {
        username: "fierce.and.forgiven",
        meaning: "Leaving past regrets behind and charging ahead in strength",
        tags: ["fierce", "forgiven", "strength"],
      },
      {
        username: "unapologetically.me",
        meaning: "No costume, no mask, just raw authentic excellence",
        tags: ["authentic", "maskless", "excellence"],
      },
      {
        username: "sovereign.and.savage",
        meaning: "Governing yourself with supreme independence and bold swagger",
        tags: ["sovereign", "savage", "swagger"],
      },
      {
        username: "immune.to.opinions",
        meaning: "Allowing others to have their thoughts while staying undisturbed",
        tags: ["immune", "opinions", "peace"],
      },
      {
        username: "electric.self.worth",
        meaning: "Self-worth carrying high voltage that shocks fake people",
        tags: ["electric", "voltage", "worth"],
      },
      {
        username: "power.in.her.stride",
        meaning: "Walking into any room knowing you belong exactly there",
        tags: ["power", "stride", "belonging"],
      },
      {
        username: "crowned.by.herself",
        meaning: "Not waiting for someone else to recognize your natural royalty",
        tags: ["crowned", "royalty", "independent"],
      },
      {
        username: "no.access.granted",
        meaning: "Revoking VIP access for people who bring mediocre energy",
        tags: ["access", "boundaries", "energy"],
      },
      {
        username: "diamond.sharp.mind",
        meaning: "Mental acuity that cuts through fake promises and games",
        tags: ["diamond", "sharp", "mind"],
      },
      {
        username: "savage.grace.club",
        meaning: "Striking the balance between lethal standards and polite grace",
        tags: ["savage", "grace", "poise"],
      },
      {
        username: "audacious.selflove",
        meaning: "Loving yourself with breathtaking audacity and courage",
        tags: ["audacious", "courage", "selflove"],
      },
      {
        username: "my.own.masterpiece",
        meaning: "An evolving work of art that doesn't need external critics",
        tags: ["masterpiece", "art", "critic"],
      },
      {
        username: "fire.in.her.veins",
        meaning: "Fueled by ambition, self-belief, and inner burning light",
        tags: ["fire", "veins", "ambition"],
      },
      {
        username: "unrivaled.presence",
        meaning: "Commanding admiration by simply being comfortable in skin",
        tags: ["unrivaled", "presence", "skin"],
      },
      {
        username: "untouchable.grit",
        meaning: "Combining soft beauty with iron grit and unshakeable will",
        tags: ["grit", "will", "iron"],
      },
      {
        username: "sovereign.glow",
        meaning: "A radiance that is wholly owned, self-funded, and sovereign",
        tags: ["sovereign", "glow", "funded"],
      },
      {
        username: "boundaries.like.steel",
        meaning: "Soft heart protected behind solid emotional boundaries",
        tags: ["steel", "boundaries", "soft"],
      },
      {
        username: "fearless.femme.glow",
        meaning: "A bold feminine glow that lights the entire horizon",
        tags: ["fearless", "femme", "glow"],
      },
      {
        username: "lioness.energy.co",
        meaning: "Quiet, patient power that roars only when necessary",
        tags: ["lioness", "power", "roar"],
      },
      {
        username: "reigning.in.peace",
        meaning: "Winning battles simply by refusing to show up to silly fights",
        tags: ["reigning", "peace", "fights"],
      },
      {
        username: "self.mastery.era",
        meaning: "Mastering your own emotional state is the highest flex",
        tags: ["mastery", "flex", "emotions"],
      },
      {
        username: "commanding.aura",
        meaning: "An aura that sets the emotional tone in any space you enter",
        tags: ["commanding", "aura", "tone"],
      },
      {
        username: "unbothered.royalty",
        meaning: "Sitting on your throne while meaningless squabbles pass by",
        tags: ["unbothered", "royalty", "throne"],
      },
      {
        username: "vibrant.and.valiant",
        meaning: "Full of vibrant energy and valiant courage to be yourself",
        tags: ["vibrant", "valiant", "courage"],
      },
      {
        username: "untamed.ambition",
        meaning: "Ambition driven by joy and self-expression rather than ego",
        tags: ["untamed", "ambition", "joy"],
      },
      {
        username: "radiant.rebel",
        meaning: "Rebelling against societal pressure by truly loving yourself",
        tags: ["radiant", "rebel", "society"],
      },
      {
        username: "fierce.self.trust",
        meaning: "Trusting your intuition over a thousand outside voices",
        tags: ["trust", "intuition", "voices"],
      },
      {
        username: "unapologetic.soul",
        meaning: "A soul that stands tall, speaks clear, and shines bright",
        tags: ["unapologetic", "soul", "clear"],
      },
      {
        username: "boldly.blooming",
        meaning: "Refusing to stay small just so others feel comfortable",
        tags: ["boldly", "blooming", "comfortable"],
      },
      {
        username: "unapologetic.self.love",
        meaning: "Loving yourself so loudly it offends insecure people.",
        tags: ["unapologetic", "self-love", "bold"],
      },
      {
        username: "standards.in.the.clouds",
        meaning: "Standards so high you need oxygen tanks to reach.",
        tags: ["standards", "clouds", "high"],
      },
      {
        username: "my.own.biggest.fan",
        meaning: "Cheering for yourself when everyone else doubted.",
        tags: ["biggest fan", "cheerleader", "belief"],
      },
      {
        username: "too.busy.loving.myself",
        meaning: "Zero bandwidth for drama, jealousy, or gossip.",
        tags: ["busy", "self-love", "boundaries"],
      },
      {
        username: "unbothered.self.worth",
        meaning: "Immune to insults because self-worth is bulletproof.",
        tags: ["unbothered", "bulletproof", "worth"],
      },
      {
        username: "out.of.your.league.she",
        meaning: "Playing a completely different sport called self-mastery.",
        tags: ["out of league", "self-mastery", "elite"],
      },
      {
        username: "confident.and.unbothered",
        meaning: "Walking past whispers with head held high.",
        tags: ["confident", "unbothered", "poise"],
      },
      {
        username: "self.love.is.my.superpower",
        meaning: "When you love yourself, nobody can manipulate you.",
        tags: ["superpower", "manipulation free", "strength"],
      },
      {
        username: "queen.of.my.boundaries",
        meaning: "Saying 'no' without offering a single justification.",
        tags: ["boundaries", "saying no", "queen"],
      },
      {
        username: "toxic.free.diet",
        meaning: "Cutting out fake friends faster than junk food.",
        tags: ["toxic free", "clean life", "diet"],
      },
      {
        username: "savage.self.respect.x",
        meaning: "Respecting yourself enough to walk away from tables.",
        tags: ["savage", "self-respect", "walk away"],
      },
      {
        username: "unfuckwithable.glow",
        meaning: "Peace that cannot be rattled by outside chaos.",
        tags: ["unfuckwithable", "glow", "peace"],
      },
      {
        username: "my.validation.comes.from.me",
        meaning: "Never begging for approval from strangers.",
        tags: ["validation", "internal", "approved"],
      },
      {
        username: "self.obsessed.and.thriving",
        meaning: "Fascinated by personal growth and daily expansion.",
        tags: ["growth", "thriving", "expansion"],
      },
      {
        username: "unshakable.self.esteem",
        meaning: "Standing on granite bedrock of self-acceptance.",
        tags: ["granite", "bedrock", "self-esteem"],
      },
      {
        username: "loving.me.first.always",
        meaning: "Putting your oxygen mask on before assisting others.",
        tags: ["me first", "oxygen mask", "priority"],
      },
      {
        username: "savage.self.care.co",
        meaning: "Saying no to events so you can sleep 9 hours.",
        tags: ["savage self-care", "sleep", "saying no"],
      },
      {
        username: "zero.tolerance.for.games",
        meaning: "Mature woman who refuses childish psychological games.",
        tags: ["zero tolerance", "mature", "clear"],
      },
      {
        username: "radiating.pure.audacity",
        meaning: "The courage to believe you deserve the best life.",
        tags: ["audacity", "courage", "the best"],
      },
      {
        username: "unfiltered.self.worth",
        meaning: "Worth that doesn't depend on likes or follower counts.",
        tags: ["unfiltered", "worth", "independent"],
      },
      {
        username: "queen.of.cutting.ties",
        meaning: "Severing ties with bad energy like surgical precision.",
        tags: ["cutting ties", "bad energy", "clean"],
      },
      {
        username: "confidence.overloaded.she",
        meaning: "Confidence that lights up rooms and Explore feeds.",
        tags: ["confidence", "overloaded", "lights"],
      },
      {
        username: "too.good.to.be.treated.bad",
        meaning: "Exiting situations where value is questioned.",
        tags: ["exiting", "value", "respect"],
      },
      {
        username: "savage.in.my.solitude",
        meaning: "Thriving alone so company must be extraordinary.",
        tags: ["solitude", "extraordinary", "standards"],
      },
      {
        username: "unshakable.queen.standards",
        meaning: "Standards etched in diamond; zero downgrades.",
        tags: ["diamond", "standards", "queen"],
      },
      {
        username: "self.respect.over.everything",
        meaning: "Dignity is the single non-negotiable asset.",
        tags: ["self-respect", "non-negotiable", "dignity"],
      },
      {
        username: "boss.of.my.happiness",
        meaning: "Taking 100% responsibility for your own joy.",
        tags: ["boss", "happiness", "responsibility"],
      },
      {
        username: "unbothered.babe.official",
        meaning: "Sitting comfortably above high school drama.",
        tags: ["unbothered", "babe", "drama free"],
      },
      {
        username: "savage.glow.up.diaries",
        meaning: "Documenting the rise from low esteem to dominance.",
        tags: ["glow up", "dominance", "rise"],
      },
      {
        username: "loving.myself.loudly",
        meaning: "Refusing to shrink so others feel comfortable.",
        tags: ["loving myself", "refuse shrinking", "loud"],
      },
      {
        username: "bulletproof.confidence.x",
        meaning: "Armor of self-worth that deflects all arrows.",
        tags: ["bulletproof", "armor", "arrows"],
      },
      {
        username: "confident.savage.queen",
        meaning: "The definitive confident savage self-love handle.",
        tags: ["confident", "savage", "queen"],
      },
      {
        username: "my.standards.my.rules",
        meaning: "Governing personal territory without outside votes.",
        tags: ["standards", "rules", "sovereign"],
      },
    ],
  },
  {
    id: "mindset-growth",
    label: "Mindset & Personal Growth",
    emoji: "🌱",
    description:
      "Inspiring self love username for instagram handles focused on evolution, discipline, and wisdom.",
    usernames: [
      {
        username: "radiant.mindset",
        meaning: "Positive, solution-oriented thinking from inside out",
        tags: ["mindset", "positive", "growth"],
      },
      {
        username: "golden.soul.era",
        meaning: "A warm, mature, and deeply joyful season of personal life",
        tags: ["golden", "era", "wisdom"],
      },
      {
        username: "evolving.daily.me",
        meaning: "Committing to being 1% wiser and kinder every day",
        tags: ["evolving", "daily", "improvement"],
      },
      {
        username: "mindset.over.matter",
        meaning: "Recognizing that your perspective shapes your entire world",
        tags: ["perspective", "mindset", "world"],
      },
      {
        username: "conscious.creator",
        meaning: "Deliberately manifesting reality through conscious actions",
        tags: ["conscious", "creator", "actions"],
      },
      {
        username: "disciplined.and.free",
        meaning: "Understanding that true freedom comes through self-mastery",
        tags: ["discipline", "freedom", "mastery"],
      },
      {
        username: "wisdom.in.the.making",
        meaning: "Turning challenging life lessons into pearls of insight",
        tags: ["wisdom", "lessons", "insight"],
      },
      {
        username: "growth.over.comfort",
        meaning: "Stepping out of stale zones into fertile fields of learning",
        tags: ["growth", "comfort", "learning"],
      },
      {
        username: "elevated.thinking",
        meaning: "Looking at temporary obstacles from a high altitude perspective",
        tags: ["elevated", "altitude", "obstacles"],
      },
      {
        username: "clarity.and.purpose",
        meaning: "Knowing who you are, what you want, and why you exist",
        tags: ["clarity", "purpose", "mission"],
      },
      {
        username: "inner.alchemist",
        meaning: "Transforming heavy emotional lead into spiritual gold",
        tags: ["alchemist", "gold", "transformation"],
      },
      {
        username: "expanding.horizons",
        meaning: "Broadening viewpoints through reading, travel, and empathy",
        tags: ["horizons", "viewpoints", "empathy"],
      },
      {
        username: "aligned.and.thriving",
        meaning: "Thoughts, words, and actions moving in complete sync",
        tags: ["aligned", "thriving", "integrity"],
      },
      {
        username: "the.growth.blueprint",
        meaning: "Constructing a strong life based on foundational self-love",
        tags: ["blueprint", "growth", "life"],
      },
      {
        username: "resilient.mind.hub",
        meaning: "A mind engineered to bend with wind without ever snapping",
        tags: ["resilient", "bend", "engineering"],
      },
      {
        username: "intentional.evolution",
        meaning: "Refusing to leave your future to accidental circumstances",
        tags: ["intentional", "future", "evolution"],
      },
      {
        username: "mastering.myself",
        meaning: "Conquering your own fears, doubts, and hesitations",
        tags: ["mastering", "conquer", "fears"],
      },
      {
        username: "unfolding.potential",
        meaning: "Unlocking dormant talents through patient daily practice",
        tags: ["potential", "talents", "practice"],
      },
      {
        username: "visionary.soul.me",
        meaning: "Holding a clear and vivid vision of your ultimate life",
        tags: ["visionary", "vision", "manifest"],
      },
      {
        username: "clarity.over.clutter",
        meaning: "Clearing out physical and emotional clutter to make room",
        tags: ["clarity", "clutter", "space"],
      },
      {
        username: "focused.and.flourishing",
        meaning: "Channeling energy into fruitful ventures and blossoming",
        tags: ["focused", "flourishing", "energy"],
      },
      {
        username: "deep.work.spirit",
        meaning: "Investing undivided focus into meaningful life ambitions",
        tags: ["focus", "ambition", "craft"],
      },
      {
        username: "wisdom.and.wonder",
        meaning: "Possessing sharp mature intellect alongside childlike curiosity",
        tags: ["wisdom", "wonder", "curiosity"],
      },
      {
        username: "mindful.architect",
        meaning: "Designing daily habits that support physical and mental health",
        tags: ["architect", "habits", "health"],
      },
      {
        username: "peace.with.progress",
        meaning: "Celebrating incremental improvements without demanding perfection",
        tags: ["progress", "patience", "perfection"],
      },
      {
        username: "soulful.discernment",
        meaning: "Knowing what deserves a response and what deserves silence",
        tags: ["discernment", "silence", "response"],
      },
      {
        username: "curating.my.life",
        meaning: "Treating your days like a curated art gallery of experiences",
        tags: ["curating", "gallery", "art"],
      },
      {
        username: "intentional.energy",
        meaning: "Directing life force only where it yields good fruit",
        tags: ["energy", "fruit", "fruitful"],
      },
      {
        username: "becoming.whole",
        meaning: "Integrating every past experience into a strong, unified self",
        tags: ["whole", "unified", "integration"],
      },
      {
        username: "mental.clarity.co",
        meaning: "Clear waters and fog-free horizons guiding your voyage",
        tags: ["clarity", "voyage", "horizon"],
      },
      {
        username: "wisdom.collector",
        meaning: "Gathering nuggets of truth from books, elders, and trials",
        tags: ["collector", "truth", "books"],
      },
      {
        username: "purposeful.stride",
        meaning: "Walking forward with deliberate direction and unwavering faith",
        tags: ["stride", "purpose", "faith"],
      },
      {
        username: "abundant.mentality",
        meaning: "Knowing the universe has more than enough blessings for all",
        tags: ["abundant", "blessings", "mentality"],
      },
      {
        username: "mindset.reboot",
        meaning: "Overhauling outdated negative beliefs with empowering truths",
        tags: ["reboot", "empowering", "truths"],
      },
      {
        username: "evolving.with.grace",
        meaning: "Allowing identity to shift naturally without guilt or fear",
        tags: ["evolving", "grace", "guiltless"],
      },
      {
        username: "thriving.mind.lab",
        meaning: "Experimenting with creative ideas and positive psychology",
        tags: ["thriving", "psychology", "ideas"],
      },
      {
        username: "disciplined.soul",
        meaning: "Honoring commitments made to yourself in private moments",
        tags: ["discipline", "commitments", "honor"],
      },
      {
        username: "unshakable.focus",
        meaning: "Eyes fixed on long-term vision while ignoring daily noise",
        tags: ["focus", "noise", "vision"],
      },
      {
        username: "growth.is.magnetic",
        meaning: "Attracting high-quality people by becoming high quality yourself",
        tags: ["magnetic", "quality", "attraction"],
      },
      {
        username: "enlightened.era",
        meaning: "Walking in illumination, understanding, and inner freedom",
        tags: ["enlightened", "illumination", "freedom"],
      },
      {
        username: "authentic.alignment",
        meaning: "Refusing to pretend just to blend into casual conversations",
        tags: ["authentic", "alignment", "truth"],
      },
      {
        username: "resilient.learner",
        meaning: "Viewing every mistake as a tuition fee paid for valuable wisdom",
        tags: ["learner", "tuition", "wisdom"],
      },
      {
        username: "mindset.alchemy",
        meaning: "Converting setbacks into rocket fuel for forward breakthroughs",
        tags: ["alchemy", "breakthrough", "setback"],
      },
      {
        username: "grounded.ambition",
        meaning: "Chasing ambitious goals while keeping your feet on firm ground",
        tags: ["grounded", "ambition", "humility"],
      },
      {
        username: "peaceful.productivity",
        meaning: "Achieving great things without burnout, panic, or stress",
        tags: ["productivity", "burnout", "peace"],
      },
      {
        username: "wisdom.over.speed",
        meaning: "Valuing deep understanding over fast but shallow shortcuts",
        tags: ["wisdom", "speed", "depth"],
      },
      {
        username: "architect.of.joy",
        meaning: "Building daily structures that naturally produce laughter and peace",
        tags: ["architect", "joy", "laughter"],
      },
      {
        username: "intentional.living.hub",
        meaning: "Living each hour by deliberate choice rather than autopilot",
        tags: ["choice", "autopilot", "living"],
      },
      {
        username: "becoming.my.muse",
        meaning: "Creating the woman you always wished you had as a mentor",
        tags: ["becoming", "mentor", "woman"],
      },
      {
        username: "mind.like.sunlight",
        meaning: "Lighting up complicated situations with warm, clear logic",
        tags: ["sunlight", "logic", "clarity"],
      },
      {
        username: "clarity.seeker.co",
        meaning: "Continuously searching for bedrock truth beneath social trends",
        tags: ["clarity", "truth", "bedrock"],
      },
      {
        username: "evolving.inwardly",
        meaning: "Deepening character, empathy, and integrity beneath the surface",
        tags: ["evolving", "character", "integrity"],
      },
      {
        username: "growth.mindset.daily",
        meaning: "Viewing failures as tuition paid for future wisdom.",
        tags: ["growth mindset", "wisdom", "tuition"],
      },
      {
        username: "becoming.my.best.self",
        meaning: "Daily small habits that compound into greatness.",
        tags: ["habits", "best self", "compounding"],
      },
      {
        username: "evolving.every.season",
        meaning: "Never apologizing for shedding past versions of self.",
        tags: ["evolving", "shedding", "seasons"],
      },
      {
        username: "self.mastery.pursuit",
        meaning: "The ultimate pursuit: mastering internal emotions and focus.",
        tags: ["self-mastery", "emotions", "focus"],
      },
      {
        username: "unlearning.toxic.habits",
        meaning: "Undoing people-pleasing and scarcity mindsets.",
        tags: ["unlearning", "people-pleasing", "habits"],
      },
      {
        username: "mindset.over.mood",
        meaning: "Executing on goals regardless of fleeting feelings.",
        tags: ["mindset", "mood", "execution"],
      },
      {
        username: "leveling.up.in.silence",
        meaning: "Doing the work quietly; letting success speak.",
        tags: ["leveling up", "silence", "work"],
      },
      {
        username: "rewiring.my.brain.co",
        meaning: "Neuroplasticity applied to positive affirmations.",
        tags: ["neuroplasticity", "brain", "affirmations"],
      },
      {
        username: "student.of.life.daily",
        meaning: "Staying humble, curious, and constantly learning.",
        tags: ["student", "curious", "humble"],
      },
      {
        username: "focus.on.the.process.x",
        meaning: "Loving the daily reps more than the final trophy.",
        tags: ["process", "reps", "dedication"],
      },
      {
        username: "resilient.mindset.hub",
        meaning: "Developing psychological armor against adversity.",
        tags: ["resilient", "armor", "adversity"],
      },
      {
        username: "personal.growth.vault",
        meaning: "Locker holding insights from books and mentors.",
        tags: ["personal growth", "vault", "mentors"],
      },
      {
        username: "abundance.frequency.she",
        meaning: "Believing there is more than enough for everyone.",
        tags: ["abundance", "frequency", "wealth"],
      },
      {
        username: "daily.1.percent.growth",
        meaning: "James Clear Atomic Habits philosophy applied.",
        tags: ["atomic habits", "1 percent", "compounding"],
      },
      {
        username: "unstoppable.evolution",
        meaning: "Continuous metamorphosis from caterpillar to butterfly.",
        tags: ["evolution", "metamorphosis", "butterfly"],
      },
      {
        username: "conquering.self.doubt",
        meaning: "Silencing the imposter syndrome with hard data.",
        tags: ["self-doubt", "imposter", "data"],
      },
      {
        username: "clarity.over.chaos.in",
        meaning: "Simplifying life until only what matters remains.",
        tags: ["clarity", "chaos", "simplicity"],
      },
      {
        username: "disciplined.mindset.co",
        meaning: "Freedom is found on the other side of discipline.",
        tags: ["discipline", "freedom", "results"],
      },
      {
        username: "shedding.old.skin.x",
        meaning: "Letting go of relationships that restrict your growth.",
        tags: ["shedding", "old skin", "expansion"],
      },
      {
        username: "inner.work.diaries",
        meaning: "Therapy, journaling, meditation, and honest reflection.",
        tags: ["inner work", "therapy", "journaling"],
      },
      {
        username: "future.self.thankful",
        meaning: "Making choices today that future you will celebrate.",
        tags: ["future self", "choices", "celebrate"],
      },
      {
        username: "unlimited.potential.she",
        meaning: "Refusing to put ceilings on what can be achieved.",
        tags: ["unlimited", "potential", "ceilings"],
      },
      {
        username: "reprogramming.beliefs",
        meaning: "Replacing childhood fears with sovereign confidence.",
        tags: ["reprogramming", "beliefs", "confidence"],
      },
      {
        username: "sovereign.intellect.in",
        meaning: "Thinking critically and refusing groupthink dogmas.",
        tags: ["intellect", "critical thinking", "sovereign"],
      },
      {
        username: "mindset.architect.co",
        meaning: "Designing your mental framework like a cathedral.",
        tags: ["architect", "framework", "cathedral"],
      },
      {
        username: "transforming.daily.x",
        meaning: "Every morning is a clean chance to reinvent.",
        tags: ["transforming", "clean chance", "reinvent"],
      },
      {
        username: "habit.stacked.life",
        meaning: "Stacking powerful morning routines for peak energy.",
        tags: ["habit stacking", "routines", "energy"],
      },
      {
        username: "unshakable.conviction.she",
        meaning: "Confidence anchored in empirical self-knowledge.",
        tags: ["conviction", "self-knowledge", "unshakable"],
      },
      {
        username: "wisdom.over.worry",
        meaning: "Transforming anxious energy into strategic planning.",
        tags: ["wisdom", "planning", "strategy"],
      },
      {
        username: "mindset.evolution.hub",
        meaning: "The ultimate headquarters for personal development.",
        tags: ["mindset", "evolution", "development"],
      },
      {
        username: "conquering.my.limits",
        meaning: "Smashing through glass ceilings set by others.",
        tags: ["limits", "smashing", "ceilings"],
      },
      {
        username: "best.version.loading",
        meaning: "Under active construction: the ultimate version of you.",
        tags: ["best version", "loading", "construction"],
      },
    ],
  },
  {
    id: "short-affirmations",
    label: "Short & Minimalist Affirmations",
    emoji: "✨",
    description:
      "Punchy, one-word and clean self love username for instagram handles for minimalist bios.",
    usernames: [
      {
        username: "iam.enough",
        meaning: "A definitive statement settling all doubts of inherent worth",
        tags: ["enough", "affirmation", "short"],
      },
      {
        username: "still.blooming",
        meaning: "Acknowledging you are currently in process and blooming beautifully",
        tags: ["blooming", "process", "minimal"],
      },
      {
        username: "purely.me",
        meaning: "Raw, unfiltered, and honest self-expression without apologies",
        tags: ["pure", "honest", "minimal"],
      },
      {
        username: "glow.within",
        meaning: "Radiating warmth and value generated from inside the heart",
        tags: ["glow", "within", "warmth"],
      },
      {
        username: "just.healing",
        meaning: "Allowing yourself space to breathe and mend gently",
        tags: ["healing", "space", "calm"],
      },
      {
        username: "soft.worth",
        meaning: "Recognizing that gentleness carries monumental emotional weight",
        tags: ["soft", "worth", "gentle"],
      },
      {
        username: "true.aura",
        meaning: "An aura that does not manipulate or put on social shows",
        tags: ["true", "aura", "authentic"],
      },
      {
        username: "becoming.her",
        meaning: "In the active state of becoming your idealized higher self",
        tags: ["becoming", "growth", "her"],
      },
      {
        username: "wholly.me",
        meaning: "Complete in yourself without needing another half to fill holes",
        tags: ["wholly", "complete", "whole"],
      },
      {
        username: "sacred.i",
        meaning: "Viewing your life and identity as a sacred, honored gift",
        tags: ["sacred", "identity", "gift"],
      },
      {
        username: "peace.first",
        meaning: "Putting internal tranquility above all trivial arguments",
        tags: ["peace", "priority", "short"],
      },
      {
        username: "loved.by.me",
        meaning: "The most essential love story you will ever experience",
        tags: ["loved", "story", "romance"],
      },
      {
        username: "serene.i",
        meaning: "Centered, tranquil, and peaceful in the core of your identity",
        tags: ["serene", "center", "tranquil"],
      },
      {
        username: "grace.held",
        meaning: "Held safely inside an atmosphere of unearned kindness",
        tags: ["grace", "kindness", "held"],
      },
      {
        username: "light.led",
        meaning: "Guided through darkness by an inner, unwavering beacon",
        tags: ["light", "guided", "beacon"],
      },
      {
        username: "safe.within",
        meaning: "Safe inside your own thoughts, emotions, and boundaries",
        tags: ["safe", "within", "sanctuary"],
      },
      {
        username: "calm.vibe",
        meaning: "Radiating soothing energy like a smooth pebble in water",
        tags: ["calm", "vibe", "smooth"],
      },
      {
        username: "pure.reign",
        meaning: "Ruling your private realm with pure intentions and love",
        tags: ["pure", "reign", "queen"],
      },
      {
        username: "sole.muse",
        meaning: "Your own favorite artist, muse, and creative collaborator",
        tags: ["muse", "artist", "creative"],
      },
      {
        username: "worth.held",
        meaning: "Holding your price tag so high that discounting is impossible",
        tags: ["worth", "standards", "price"],
      },
      {
        username: "my.sanctuary",
        meaning: "A sacred mental room where peace is continuously cultivated",
        tags: ["sanctuary", "peace", "mental"],
      },
      {
        username: "golden.i",
        meaning: "Woven from threads of resilience, beauty, and golden light",
        tags: ["golden", "resilience", "threads"],
      },
      {
        username: "deep.root",
        meaning: "Rooted so deeply that external tempests cannot uproot you",
        tags: ["roots", "deep", "unshakeable"],
      },
      {
        username: "calm.core",
        meaning: "The center of the hurricane remains completely still",
        tags: ["core", "calm", "center"],
      },
      {
        username: "pure.grace",
        meaning: "Navigating human interactions with generous, warm grace",
        tags: ["pure", "grace", "generous"],
      },
      {
        username: "self.kind",
        meaning: "Treating oneself with endless kindness, patience, and tea",
        tags: ["kind", "patience", "selflove"],
      },
      {
        username: "unshaken.i",
        meaning: "Solid and standing tall despite tremors and unexpected shifts",
        tags: ["unshaken", "solid", "strength"],
      },
      {
        username: "healing.i",
        meaning: "A soul actively mending, resting, and re-centering in truth",
        tags: ["healing", "truth", "rest"],
      },
      {
        username: "soft.glow",
        meaning: "A soft candle glowing on a rainy, reflective evening",
        tags: ["soft", "glow", "candle"],
      },
      {
        username: "true.reign",
        meaning: "Reigning in genuine truth without fear or deceit",
        tags: ["true", "reign", "sovereign"],
      },
      {
        username: "radiant.i",
        meaning: "Illuminating dark corners with genuine optimism and heart",
        tags: ["radiant", "optimism", "light"],
      },
      {
        username: "blooming.i",
        meaning: "Unfolding naturally like cherry blossom petals in April",
        tags: ["blooming", "cherry", "spring"],
      },
      {
        username: "peace.held",
        meaning: "Holding tightly to personal peace and releasing anxiety",
        tags: ["peace", "held", "release"],
      },
      {
        username: "sacred.me",
        meaning: "Honoring body, mind, and spirit as precious treasures",
        tags: ["sacred", "treasure", "spirit"],
      },
      {
        username: "whole.soul",
        meaning: "Completely integrated and at peace with every season",
        tags: ["whole", "soul", "season"],
      },
      {
        username: "purely.lit",
        meaning: "Illuminated with pure truth, honesty, and self-respect",
        tags: ["pure", "light", "truth"],
      },
      {
        username: "serene.era",
        meaning: "Living in an era characterized by quiet, restful mornings",
        tags: ["serene", "era", "mornings"],
      },
      {
        username: "calm.soul",
        meaning: "A soul as peaceful as glass-like waters at early dawn",
        tags: ["calm", "soul", "dawn"],
      },
      {
        username: "worth.firm",
        meaning: "Firmly anchored in inherent human and divine worth",
        tags: ["worth", "firm", "anchored"],
      },
      {
        username: "light.held",
        meaning: "Carrying personal light safely through stormy winds",
        tags: ["light", "winds", "storm"],
      },
      {
        username: "my.eden",
        meaning: "Cultivating a private paradise of good thoughts and joy",
        tags: ["eden", "paradise", "thoughts"],
      },
      {
        username: "soft.spirit",
        meaning: "Maintaining a soft spirit in a harsh, hurried world",
        tags: ["soft", "spirit", "gentle"],
      },
      {
        username: "true.glow",
        meaning: "A glow that doesn't wash off at night because it is spiritual",
        tags: ["glow", "spiritual", "inward"],
      },
      {
        username: "deep.peace",
        meaning: "Peace that surpasses logic and settles deep into bones",
        tags: ["deep", "peace", "bones"],
      },
      {
        username: "grace.walk",
        meaning: "Walking through every season with dignity, poise, and grace",
        tags: ["grace", "walk", "dignity"],
      },
      {
        username: "safe.held",
        meaning: "Safely held in self-acceptance and quiet assurance",
        tags: ["safe", "acceptance", "assurance"],
      },
      {
        username: "pure.heart",
        meaning: "Protecting a pure heart that chooses kindness every time",
        tags: ["pure", "heart", "kindness"],
      },
      {
        username: "just.becoming",
        meaning: "Comfortable with the unfinished journey of human becoming",
        tags: ["becoming", "journey", "unfinished"],
      },
      {
        username: "soul.rest",
        meaning: "Giving the tired spirit deep, restorative, and holy rest",
        tags: ["rest", "soul", "restorative"],
      },
      {
        username: "iam.light",
        meaning: "Remembering that you are made to shine and bring warmth",
        tags: ["light", "shine", "warmth"],
      },
      {
        username: "true.worth",
        meaning: "Worth that cannot be diminished by human opinion or moods",
        tags: ["worth", "truth", "unshakeable"],
      },
      {
        username: "softly.i",
        meaning: "Walking softly on the earth while loving yourself completely",
        tags: ["softly", "earth", "selflove"],
      },
      {
        username: "i.am.worthy",
        meaning: "Worthy of love, success, peace, and abundance.",
        tags: ["i am worthy", "affirmation", "short"],
      },
      {
        username: "i.am.enough",
        meaning: "Already complete; needing zero external validation.",
        tags: ["i am enough", "complete", "peace"],
      },
      {
        username: "i.am.peace",
        meaning: "Tranquility anchored deep within the soul.",
        tags: ["i am peace", "tranquility", "calm"],
      },
      {
        username: "i.am.radiant",
        meaning: "Radiating light, joy, and healthy vitality.",
        tags: ["i am radiant", "light", "vitality"],
      },
      {
        username: "i.am.safe",
        meaning: "Safe inside my body, safe in my choices.",
        tags: ["i am safe", "security", "grounded"],
      },
      {
        username: "i.am.loved",
        meaning: "Loved by yourself first, foremost, and forever.",
        tags: ["i am loved", "self-love", "forever"],
      },
      {
        username: "i.am.healed",
        meaning: "Scars are golden badges of survival and grace.",
        tags: ["i am healed", "grace", "survival"],
      },
      {
        username: "i.am.strong",
        meaning: "Resilience forged in fires that would melt others.",
        tags: ["i am strong", "strength", "fire"],
      },
      {
        username: "i.am.free",
        meaning: "Liberated from the opinions and judgments of crowds.",
        tags: ["i am free", "liberated", "freedom"],
      },
      {
        username: "i.am.bold",
        meaning: "Courageous enough to take big beautiful risks.",
        tags: ["i am bold", "courage", "risks"],
      },
      {
        username: "i.am.calm",
        meaning: "Unmoved by temporary chaos and passing storms.",
        tags: ["i am calm", "unmoved", "storms"],
      },
      {
        username: "i.am.chosen",
        meaning: "Choosing yourself every morning without hesitation.",
        tags: ["i am chosen", "priority", "morning"],
      },
      {
        username: "i.am.divine",
        meaning: "A sacred expression of universal creative energy.",
        tags: ["i am divine", "sacred", "creative"],
      },
      {
        username: "i.am.whole",
        meaning: "No missing pieces; already whole and complete.",
        tags: ["i am whole", "complete", "wholeness"],
      },
      {
        username: "i.am.light",
        meaning: "Illuminating dark corners with kindness and warmth.",
        tags: ["i am light", "kindness", "warmth"],
      },
      {
        username: "i.am.abundant",
        meaning: "Attracting opportunities, health, and great friendships.",
        tags: ["i am abundant", "wealth", "friendship"],
      },
      {
        username: "i.am.serene",
        meaning: "Serenity that flows like a quiet mountain river.",
        tags: ["i am serene", "serenity", "river"],
      },
      {
        username: "i.am.resilient",
        meaning: "Bending in fierce winds without ever snapping.",
        tags: ["i am resilient", "resilience", "wind"],
      },
      {
        username: "i.am.grace",
        meaning: "Extending gentle forgiveness to self and others.",
        tags: ["i am grace", "forgiveness", "gentle"],
      },
      {
        username: "i.am.sovereign",
        meaning: "Ruler of personal destiny with total autonomy.",
        tags: ["i am sovereign", "autonomy", "destiny"],
      },
      {
        username: "glow.raw",
        meaning: "Pure natural glow unedited and unvarnished.",
        tags: ["glow", "raw", "natural"],
      },
      {
        username: "pure.zen",
        meaning: "Zen tranquility distilled into seven letters.",
        tags: ["pure", "zen", "peace"],
      },
      {
        username: "heal.now",
        meaning: "Starting the recovery journey in this exact present moment.",
        tags: ["heal", "now", "present"],
      },
      {
        username: "love.self.x",
        meaning: "The ultimate command: love yourself completely.",
        tags: ["love self", "command", "priority"],
      },
      {
        username: "bloom.now",
        meaning: "Unfolding right where you are planted today.",
        tags: ["bloom", "now", "planted"],
      },
      {
        username: "worth.raw",
        meaning: "Raw self-worth that cannot be challenged.",
        tags: ["worth", "raw", "strength"],
      },
      {
        username: "peace.core",
        meaning: "The quiet center where no anxiety can reach.",
        tags: ["peace", "core", "sanctuary"],
      },
      {
        username: "calm.mode",
        meaning: "Operating constantly in grounded calm mode.",
        tags: ["calm", "mode", "grounded"],
      },
      {
        username: "glow.mind",
        meaning: "A mind glowing with constructive positive thoughts.",
        tags: ["glow", "mind", "constructive"],
      },
      {
        username: "free.soul.x",
        meaning: "A soul roaming free without chains.",
        tags: ["free soul", "chains", "liberty"],
      },
      {
        username: "sovereign.me",
        meaning: "Self-governed individual living on own terms.",
        tags: ["sovereign", "terms", "individual"],
      },
      {
        username: "i.am.mine",
        meaning: "You belong to yourself before anyone else.",
        tags: ["i am mine", "belonging", "autonomy"],
      },
      {
        username: "i.am.love.x",
        meaning: "The definitive short self-love affirmation handle.",
        tags: ["i am love", "definitive", "love"],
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
  title: "300+ Self Love Username for Instagram for Girl (2026) [Glow]",
  description:
    "Copy 300+ empowering self love username for Instagram for girl ideas. Inspiring handles for self-care, glowing up, inner peace & self love username for Instagram.",
  canonical: "https://www.biosstyle.com/usernames/self-love-instagram-usernames",
  keywords: [
    "self love instagram usernames",
    "self love username for instagram for girl",
    "instagram username ideas",
    "best instagram handles 2026",
  ],
};

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "509+ Handles · Updated 2026",
    titlePrimary: "Self Love Username for Instagram for Girl",
    titleSecondary: "Glow, Healing & Queen Mindset",
    subheading:
      "Embrace your personal growth, protect your peace, and celebrate your journey with 300+ empowering self love username for Instagram for girl presets.",
    stats: [
      { value: "509+", label: "Self-Love Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "👑",
      title: "Radiate Unapologetic Self-Worth",
      text: "Choose handles that declare healthy boundaries and unyielding self-respect without seeking validation.",
    },
    {
      icon: "🕊️",
      title: "Focus on Healing and Gentle Rest",
      text: "Gentle phrases like healing.bloom and serene.self remind your audience of mindful, patient recovery.",
    },
    {
      icon: "🌿",
      title: "Embrace Slow Living and Organic Pace",
      text: "Organic pairings with garden, honey, and morning dew celebrate quiet, intentional lifestyle choices.",
    },
    {
      icon: "✨",
      title: "Minimalist Daily Affirmations",
      text: "Short handles like iam.enough and still.blooming serve as daily personal mantras right on your profile header.",
    },
  ],

  faqs: [
    {
      question: "How do I choose the best self love instagram usernames?",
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
    title: "300+ Self Love Username for Instagram for Girl (2026) [Glow]",
    paragraphs: [
      "When you decide that self-acceptance is your greatest priority, your social media presence transforms into a reflection of healing and empowerment. Picking an inspiring self love username for instagram for girl signals unyielding self-worth to your community.",
      "Our catalog features uplifting self love username for instagram ideas across slow living, queen energy affirmations, and mindful self love instagram usernames ready to copy in 1 click.",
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
