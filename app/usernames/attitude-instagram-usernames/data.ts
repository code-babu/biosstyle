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
    id: "girl-attitude",
    label: "Attitude Names for Instagram for Girl",
    emoji: "👑",
    description:
      "Fierce, royal, and unapologetic attitude names for instagram for girl handles that command respect.",
    usernames: [
      {
        username: "queen.noapology",
        meaning: "Unapologetic royal energy — top attitude names for instagram for girl.",
        tags: ["queen", "bold", "unfiltered"],
      },
      {
        username: "cold.and.chic",
        meaning: "Reserved attitude wrapped in fashionable confidence.",
        tags: ["reserved", "fashionable", "cool"],
      },
      {
        username: "venomous.rose",
        meaning: "Dangerous beauty with sharp boundaries — attitude names for instagram for girl.",
        tags: ["dangerous", "beautiful", "sharp"],
      },
      {
        username: "lethal.luxe",
        meaning: "High-end style with a dangerous edge.",
        tags: ["luxury", "dangerous", "attitude"],
      },
      {
        username: "blunt.queen",
        meaning: "Says it straight and rules with power — attitude names for instagram for girl.",
        tags: ["direct", "powerful", "regal"],
      },
      {
        username: "fatal.femme",
        meaning: "Poisonous charm with fearless feminine swagger.",
        tags: ["seductive", "dangerous", "bold"],
      },
      {
        username: "not.yours.tho",
        meaning: "One-line attitude statement for an independent girl profile.",
        tags: ["statement", "independence", "savage"],
      },
      {
        username: "frosted.thorn",
        meaning: "Soft exterior with razor-sharp personal boundaries.",
        tags: ["soft", "sharp", "attitude"],
      },
      {
        username: "unbothered.diva",
        meaning: "Completely detached from noise and drama, focused on goals.",
        tags: ["unbothered", "diva", "attitude"],
      },
      {
        username: "savage.goddess",
        meaning: "Divine beauty combined with ruthless ambition.",
        tags: ["goddess", "savage", "attitude"],
      },
      {
        username: "velvet.menace",
        meaning: "Sweet polite facade with devastating wit.",
        tags: ["velvet", "menace", "attitude"],
      },
      {
        username: "she.reigns.solo",
        meaning: "High-value lone queen needing zero validation.",
        tags: ["solo", "reign", "queen"],
      },
      {
        username: "savage.seraphim",
        meaning: "Angelic face masking an unyielding fiery soul.",
        tags: ["savage", "angel", "attitude"],
      },
      {
        username: "velvet.tyrant.she",
        meaning: "Soft luxury ruling with absolute executive authority.",
        tags: ["velvet", "tyrant", "queen"],
      },
      {
        username: "unbothered.heiress",
        meaning: "Too busy compounding assets to notice rumors.",
        tags: ["unbothered", "heiress", "wealth"],
      },
      {
        username: "poison.parisian",
        meaning: "Haute couture fashion with a lethal tongue.",
        tags: ["parisian", "couture", "lethal"],
      },
      {
        username: "queen.of.malice",
        meaning: "Cold detachment when disrespect enters her room.",
        tags: ["queen", "detachment", "boundaries"],
      },
      {
        username: "lethal.femme.x",
        meaning: "Devastating beauty combined with strategic mind.",
        tags: ["lethal", "femme", "strategy"],
      },
      {
        username: "raw.vixen.fit",
        meaning: "Natural magnetic allure without wearing a mask.",
        tags: ["raw", "vixen", "allure"],
      },
      {
        username: "untouchable.aura.she",
        meaning: "Her energy is expensive; entry requires credentials.",
        tags: ["untouchable", "aura", "expensive"],
      },
      {
        username: "viper.vogue",
        meaning: "Striking fast when fashion meets fearless swagger.",
        tags: ["viper", "vogue", "swagger"],
      },
      {
        username: "diamond.hard.mind",
        meaning: "Under pressure she doesn't crack; she crystallizes.",
        tags: ["diamond", "mindset", "unbreakable"],
      },
      {
        username: "barbie.warlord",
        meaning: "Pretty in pink, devastating in negotiations.",
        tags: ["barbie", "negotiations", "boss"],
      },
      {
        username: "sovereign.scandal",
        meaning: "Living so boldly that small minds cannot cope.",
        tags: ["sovereign", "bold", "fearless"],
      },
      {
        username: "cold.hearted.diva",
        meaning: "Selective warmth reserved only for authentic souls.",
        tags: ["diva", "cold", "selective"],
      },
      {
        username: "fierce.duchess.x",
        meaning: "Royal blood that refuses to be patronized.",
        tags: ["duchess", "fierce", "royal"],
      },
      {
        username: "chaos.in.stilettos",
        meaning: "Walking through corporate battlefields in red heels.",
        tags: ["stilettos", "corporate", "chaos"],
      },
      {
        username: "sassy.supremacy",
        meaning: "Her comeback lands before their insult finishes.",
        tags: ["sassy", "comeback", "wit"],
      },
      {
        username: "glam.rebel.queen",
        meaning: "Tiaras won through fierce battles, not heritage.",
        tags: ["glam", "rebel", "tiara"],
      },
      {
        username: "platinum.venom.she",
        meaning: "Rare and deadly to anyone taking her lightly.",
        tags: ["platinum", "venom", "rare"],
      },
      {
        username: "silent.majestix.girl",
        meaning: "Never raising her voice; her presence commands.",
        tags: ["silent", "presence", "command"],
      },
      {
        username: "reign.unapologetic.x",
        meaning: "Apologizing for nothing that made her stronger.",
        tags: ["reign", "unapologetic", "strength"],
      },
      {
        username: "femme.imperium.she",
        meaning: "Total command over her finances, mind, and time.",
        tags: ["imperium", "finances", "sovereign"],
      },
      {
        username: "alpha.babe.network",
        meaning: "Leading a collective of high-value female leaders.",
        tags: ["alpha", "network", "leaders"],
      },
      {
        username: "ice.princess.protocol",
        meaning: "Emotional frost protecting a holy sacred temple.",
        tags: ["ice", "protocol", "temple"],
      },
      {
        username: "venomous.vanity",
        meaning: "Admiring her reflection because she survived it all.",
        tags: ["reflection", "survivor", "vanity"],
      },
      {
        username: "untamed.goddess.fit",
        meaning: "Free-spirited energy impossible toDomesticate.",
        tags: ["untamed", "goddess", "free"],
      },
      {
        username: "badass.ballerina.x",
        meaning: "Discipline of a monk, strike of a cobra.",
        tags: ["ballerina", "cobra", "discipline"],
      },
      {
        username: "scarlet.sovereignty",
        meaning: "Deep crimson authority claiming every corner.",
        tags: ["scarlet", "sovereign", "red"],
      },
      {
        username: "rebel.royale.she",
        meaning: "The black sheep who bought the whole pasture.",
        tags: ["blacksheep", "rebel", "pasture"],
      },
      {
        username: "unfiltered.audacity.x",
        meaning: "Saying out loud what cowards whisper in corners.",
        tags: ["audacity", "unfiltered", "brave"],
      },
      {
        username: "vixen.virtuoso.fit",
        meaning: "Conducting the orchestra of her own destiny.",
        tags: ["vixen", "orchestra", "destiny"],
      },
      {
        username: "shadow.siren.she",
        meaning: "Pulling sailors onto rocks with enchanting truth.",
        tags: ["siren", "truth", "shadow"],
      },
      {
        username: "diva.rebellion.co",
        meaning: "Glamorous disobedience against sexist standards.",
        tags: ["diva", "rebel", "feminist"],
      },
      {
        username: "high.standards.only",
        meaning: "If you can't add to her peace, you don't exist.",
        tags: ["standards", "peace", "boundaries"],
      },
      {
        username: "queen.unbothered.xo",
        meaning: "Drama sliding off like rain on treated glass.",
        tags: ["unbothered", "drama", "queen"],
      },
      {
        username: "lethal.in.stilettos.x",
        meaning: "Sharp wit, sharper shoes, sharpest boundaries.",
        tags: ["stilettos", "wit", "boundaries"],
      },
      {
        username: "she.never.settles.fit",
        meaning: "Refusing to accept crumbs from table beggars.",
        tags: ["standards", "highvalue", "pride"],
      },
      {
        username: "iconic.reign.she",
        meaning: "A legacy that will be quoted decades from now.",
        tags: ["iconic", "legacy", "quote"],
      },
      {
        username: "raw.sovereignty.girl",
        meaning: "Her own provider, protector, and priestess.",
        tags: ["provider", "protector", "sovereign"],
      },
      {
        username: "glam.venom.fit",
        meaning: "Sparkling glitter laced with iron-clad truth.",
        tags: ["glam", "glitter", "truth"],
      },
      {
        username: "savage.diplomat.she",
        meaning: "Negotiating treaties where she holds all cards.",
        tags: ["diplomat", "negotiator", "cards"],
      },
      {
        username: "queen.insolence.x",
        meaning: "Mocking the small-minded who demand conformity.",
        tags: ["insolence", "freedom", "mock"],
      },
      {
        username: "no.mercy.mona.lisa",
        meaning: "Enigmatic smile while deleting toxic contacts.",
        tags: ["monalisa", "delete", "boundaries"],
      },
      {
        username: "daring.duchess.fit",
        meaning: "Taking leaps of faith and landing on gold.",
        tags: ["duchess", "faith", "gold"],
      },
      {
        username: "supreme.seductress.x",
        meaning: "Attracting only top-tier opportunities naturally.",
        tags: ["seductress", "attraction", "magnet"],
      },
      {
        username: "neon.nemesis.she",
        meaning: "Glowing in the dark while enemies stumble.",
        tags: ["neon", "glow", "nemesis"],
      },
      {
        username: "sovereign.silence.x",
        meaning: "A single arched eyebrow doing the talking.",
        tags: ["silence", "eyebrow", "classy"],
      },
      {
        username: "lethal.lullaby.she",
        meaning: "Sweet voice whispering uncomfortable truths.",
        tags: ["lullaby", "truth", "lethal"],
      },
      {
        username: "queen.pin.era",
        meaning: "Building supply chains of love and abundance.",
        tags: ["queenpin", "abundance", "supply"],
      },
      {
        username: "savage.duchess.she",
        meaning: "Royal blood with devastating street smarts.",
        tags: ["savage", "duchess", "queen"],
      },
      {
        username: "unbothered.reign",
        meaning: "Too high above the clouds to hear barking.",
        tags: ["unbothered", "reign", "peace"],
      },
      {
        username: "velvet.assassin",
        meaning: "Gentle touch masking lethal boundary lines.",
        tags: ["velvet", "assassin", "boundaries"],
      },
      {
        username: "rebel.chhori.x",
        meaning: "Rebel girl breaking barriers with Desi swagger.",
        tags: ["rebel", "chhori", "girl attitude"],
      },
      {
        username: "untamed.queen.she",
        meaning: "Wild sovereign spirit that cannot be bridled.",
        tags: ["untamed", "queen", "free"],
      },
      {
        username: "tevar.wali.boss",
        meaning: "Executive female leader who takes no excuses.",
        tags: ["tevar", "boss", "executive"],
      },
      {
        username: "savage.goddess.in",
        meaning: "Divine beauty armed with sharp boundaries.",
        tags: ["savage", "goddess", "boundaries"],
      },
      {
        username: "fierce.mahani",
        meaning: "Empress who defends her dignity like a lioness.",
        tags: ["fierce", "maharani", "dignity"],
      },
      {
        username: "unapologetic.noor",
        meaning: "Shining bright without asking for permission.",
        tags: ["unapologetic", "noor", "shine"],
      },
      {
        username: "teekhi.shehzadi",
        meaning: "Spicy royal princess who speaks hard truths.",
        tags: ["teekhi", "shehzadi", "truth"],
      },
      {
        username: "iron.barbie.x",
        meaning: "Doll-like glam with an iron spine and mindset.",
        tags: ["iron barbie", "glam", "mindset"],
      },
      {
        username: "sassy.sovereign",
        meaning: "Playful sarcasm coupled with queen dignity.",
        tags: ["sassy", "sovereign", "playful"],
      },
      {
        username: "poison.in.pearls",
        meaning: "Classic elegance paired with sharp retribution.",
        tags: ["poison", "pearls", "retribution"],
      },
      {
        username: "cold.kudi.attitude",
        meaning: "Unemotional barrier against fake compliments.",
        tags: ["cold kudi", "attitude", "barrier"],
      },
      {
        username: "dabangg.doll.in",
        meaning: "Sweet face backed by colossal courage.",
        tags: ["dabangg", "doll", "courage"],
      },
      {
        username: "high.voltage.kudi",
        meaning: "Energy that electrifies every room she enters.",
        tags: ["high voltage", "energy", "electrifying"],
      },
      {
        username: "reign.without.mercy",
        meaning: "Dismissing low-effort gossip without hesitation.",
        tags: ["reign", "no mercy", "gossip free"],
      },
      {
        username: "velvet.vandal",
        meaning: "Disrupting boring conventions with soft luxury.",
        tags: ["velvet", "vandal", "luxury"],
      },
      {
        username: "bawal.kudi.swag",
        meaning: "Sensational girl whose arrival pauses conversations.",
        tags: ["bawal", "swag", "sensation"],
      },
      {
        username: "queen.of.comebacks",
        meaning: "Unbeatable wit that wins every debate.",
        tags: ["queen", "comebacks", "witty"],
      },
      {
        username: "tevar.loaded.chhori",
        meaning: "Loaded with self-respect and ambition.",
        tags: ["tevar loaded", "self-respect", "ambition"],
      },
      {
        username: "unbothered.babe.in",
        meaning: "Looking in the mirror, loving what she sees.",
        tags: ["unbothered", "self love", "babe"],
      },
      {
        username: "fierce.aurora.she",
        meaning: "Dawn that scorches away midnight shadows.",
        tags: ["fierce", "aurora", "dawn"],
      },
      {
        username: "badmash.pari.swag",
        meaning: "Mischievous angel living life on 100% volume.",
        tags: ["badmash", "pari", "mischief"],
      },
      {
        username: "crown.over.clowns",
        meaning: "Never lowering standards for circus performers.",
        tags: ["crown", "standards", "independent"],
      },
      {
        username: "teekha.andaaz.girl",
        meaning: "Spicy perspective that keeps haters cautious.",
        tags: ["teekha", "andaaz", "spicy"],
      },
      {
        username: "shehzadi.e.swag",
        meaning: "Princess defined by her high-fashion posture.",
        tags: ["shehzadi", "swag", "fashion"],
      },
      {
        username: "untouchable.noor.x",
        meaning: "Pure light that cannot be tarnished by envy.",
        tags: ["untouchable", "noor", "pure"],
      },
    ],
  },
  {
    id: "boy-attitude",
    label: "Boy Attitude & King",
    emoji: "😎",
    description: "Confident, sharp, and unmistakably bold attitude handles for boys.",
    usernames: [
      {
        username: "king.of.havoc",
        meaning: "Owns the chaos and rules it with attitude.",
        tags: ["king", "chaos", "bold"],
      },
      {
        username: "iron.savage",
        meaning: "A tough, relentless energy with a savage edge.",
        tags: ["tough", "savage", "relentless"],
      },
      {
        username: "no.mercy.mode",
        meaning: "Attitude that never softens — always on mission.",
        tags: ["ruthless", "mode", "focused"],
      },
      {
        username: "venom.reign",
        meaning: "Deadly confidence with the power of a ruler.",
        tags: ["deadly", "royal", "confidence"],
      },
      {
        username: "swagger.iron",
        meaning: "Cool style fused with hard strength.",
        tags: ["swagger", "strength", "cool"],
      },
      {
        username: "bulletproof.x",
        meaning: "Nothing gets through — attitude built to last.",
        tags: ["protected", "strong", "resilient"],
      },
      {
        username: "maverick.riot",
        meaning: "A rebel with wild energy and fearless attitude.",
        tags: ["rebel", "wild", "fearless"],
      },
      {
        username: "solo.throne",
        meaning: "Sits alone at the top — powerful independent attitude.",
        tags: ["independent", "royal", "alone"],
      },
      {
        username: "apex.sovereignty",
        meaning: "Peak dominance over self and destiny.",
        tags: ["apex", "sovereignty", "boy"],
      },
      {
        username: "shadow.warlord",
        meaning: "Mysterious commander moving in the dark.",
        tags: ["shadow", "warlord", "attitude"],
      },
      {
        username: "apex.predator.boy",
        meaning: "Sitting atop the food chain, scanning the field.",
        tags: ["apex", "predator", "alpha"],
      },
      {
        username: "iron.tyrant.x",
        meaning: "Rules of discipline enforced without exceptions.",
        tags: ["iron", "tyrant", "discipline"],
      },
      {
        username: "silent.assassin.x",
        meaning: "No barking dogs here; the bite strikes first.",
        tags: ["silent", "bite", "strike"],
      },
      {
        username: "venom.vanguard.boy",
        meaning: "Leading the battle charge with cold conviction.",
        tags: ["venom", "vanguard", "conviction"],
      },
      {
        username: "untamed.warlord.x",
        meaning: "A wild masculine spirit that breaks all saddles.",
        tags: ["untamed", "warlord", "wild"],
      },
      {
        username: "rebel.protocol.fit",
        meaning: "Protocol: exceed limits, destroy complacency.",
        tags: ["rebel", "protocol", "limits"],
      },
      {
        username: "ruthless.reign.boy",
        meaning: "Managing his territory with zero sentimentalism.",
        tags: ["ruthless", "reign", "territory"],
      },
      {
        username: "bad.influence.boy",
        meaning: "The friend your parents warned you about.",
        tags: ["bad", "influence", "charm"],
      },
      {
        username: "vicious.vortex.x",
        meaning: "Drawing competitors into deep water and drowning them.",
        tags: ["vicious", "vortex", "water"],
      },
      {
        username: "dark.horse.sigma.x",
        meaning: "The underdog who shocks the whole stadium.",
        tags: ["darkhorse", "underdog", "sigma"],
      },
      {
        username: "cold.calculated.boy",
        meaning: "Emotions turned off during financial execution.",
        tags: ["cold", "calculated", "execution"],
      },
      {
        username: "bulletproof.mind.boy",
        meaning: "Tougher than titanium; unaffected by slander.",
        tags: ["bulletproof", "titanium", "shield"],
      },
      {
        username: "renegade.king.x",
        meaning: "Tearing down the palace to build a fortress.",
        tags: ["renegade", "fortress", "king"],
      },
      {
        username: "savage.commander.x",
        meaning: "Leading warriors through literal hellfire.",
        tags: ["commander", "hellfire", "lead"],
      },
      {
        username: "feral.alpha.boy",
        meaning: "Primal instincts operating at modern boardrooms.",
        tags: ["feral", "alpha", "boardroom"],
      },
      {
        username: "titan.wrath.x",
        meaning: "When the titan speaks, the earth shivers.",
        tags: ["titan", "wrath", "earth"],
      },
      {
        username: "phantom.strike.boy",
        meaning: "In and out before alarms finish blaring.",
        tags: ["phantom", "strike", "alarms"],
      },
      {
        username: "zero.mercy.zone.x",
        meaning: "Forgiveness is for gods; he handles justice.",
        tags: ["zeromercy", "justice", "strict"],
      },
      {
        username: "lethal.logic.boy",
        meaning: "Silencing critics with undeniable public data.",
        tags: ["logic", "data", "facts"],
      },
      {
        username: "sovereign.beast.x",
        meaning: "Free in the mountains; collarless forever.",
        tags: ["sovereign", "beast", "collarless"],
      },
      {
        username: "guerilla.tactics.boy",
        meaning: "Small budget, big brains, crushing behemoths.",
        tags: ["guerilla", "tactics", "smarthustle"],
      },
      {
        username: "dreadnought.boy",
        meaning: "Heavy armor sailing straight into enemy fire.",
        tags: ["dreadnought", "armor", "naval"],
      },
      {
        username: "havoc.maker.x",
        meaning: "Disrupting traditional markets with venomous speed.",
        tags: ["havoc", "disrupt", "speed"],
      },
      {
        username: "viper.strike.fit",
        meaning: "Coiled energy unleashed in a split second.",
        tags: ["viper", "strike", "speed"],
      },
      {
        username: "barbaric.brilliance.x",
        meaning: "Lifting raw stones while studying philosophy.",
        tags: ["barbaric", "philosophy", "stones"],
      },
      {
        username: "ironclad.rebel.x",
        meaning: "Impenetrable defense against mental decay.",
        tags: ["ironclad", "defense", "rebel"],
      },
      {
        username: "nocturnal.tycoon.x",
        meaning: "Buying the building while tenants sleep.",
        tags: ["nocturnal", "tycoon", "realestate"],
      },
      {
        username: "savage.monolith.x",
        meaning: "A granite pillar that outlasts every trend.",
        tags: ["savage", "monolith", "granite"],
      },
      {
        username: "unforgiven.warlord.boy",
        meaning: "Living proudly with the consequences of his war.",
        tags: ["unforgiven", "warlord", "pride"],
      },
      {
        username: "hellfire.herald.x",
        meaning: "The messenger of relentless competitive heat.",
        tags: ["hellfire", "herald", "heat"],
      },
      {
        username: "grim.reaper.fit.boy",
        meaning: "Burying outdated business models with joy.",
        tags: ["reaper", "business", "disrupt"],
      },
      {
        username: "gladiator.mind.x",
        meaning: "Blood in the sand, trophy in the right hand.",
        tags: ["gladiator", "trophy", "victory"],
      },
      {
        username: "stealth.supremacy.boy",
        meaning: "Invisible until the takeover announcement drops.",
        tags: ["stealth", "takeover", "merger"],
      },
      {
        username: "unruly.titan.x",
        meaning: "Too vast for any traditional corporate box.",
        tags: ["unruly", "titan", "corporate"],
      },
      {
        username: "vandal.virtuoso.x",
        meaning: "Painting masterpiece graffiti over ruined myths.",
        tags: ["vandal", "graffiti", "art"],
      },
      {
        username: "crusader.wrath.boy",
        meaning: "Holy dedication to physical mastery.",
        tags: ["crusader", "mastery", "fitness"],
      },
      {
        username: "black.ops.operator.x",
        meaning: "Classified lifestyle: no geotags, no drama.",
        tags: ["blackops", "classified", "privacy"],
      },
      {
        username: "berserker.mode.x",
        meaning: "Redlining the tachometer in every set.",
        tags: ["berserker", "redline", "gym"],
      },
      {
        username: "shadow.monarch.fit",
        meaning: "Commands legions of loyal brothers.",
        tags: ["shadow", "monarch", "brotherhood"],
      },
      {
        username: "lone.wolf.syndicate.x",
        meaning: "Pack of solitary kings respecting boundaries.",
        tags: ["lonewolf", "pack", "kings"],
      },
      {
        username: "rebel.without.fear.boy",
        meaning: "Staring into the abyss until the abyss blinks.",
        tags: ["fearless", "abyss", "stare"],
      },
      {
        username: "lethal.trajectory.x",
        meaning: "Locked onto a 10-year goal with sniper focus.",
        tags: ["trajectory", "sniper", "focus"],
      },
      {
        username: "cold.blood.king.boy",
        meaning: "Warm smiles for children, cold execution for work.",
        tags: ["coldblood", "smiles", "king"],
      },
      {
        username: "iron.will.dynasty.x",
        meaning: "A dynasty forged in blood, sweat, and integrity.",
        tags: ["ironwill", "dynasty", "sweat"],
      },
      {
        username: "unstoppable.force.boy",
        meaning: "Like an incoming tsunami; escape is futile.",
        tags: ["unstoppable", "tsunami", "force"],
      },
      {
        username: "gladiator.king.x",
        meaning: "The crowd loves him, the emperor fears him.",
        tags: ["gladiator", "emperor", "crowd"],
      },
      {
        username: "phantom.monarch",
        meaning: "Reigning invisibly over massive systems.",
        tags: ["phantom", "monarch", "systems"],
      },
      {
        username: "apex.titan.boy",
        meaning: "Summit achieved; scanning the next peak.",
        tags: ["apex", "titan", "nextpeak"],
      },
      {
        username: "iron.commander.boy",
        meaning: "Leading through storms with steady hands.",
        tags: ["iron", "commander", "lead"],
      },
      {
        username: "apex.warlord.fit",
        meaning: "Dominating the arena with raw endurance.",
        tags: ["apex", "warlord", "arena"],
      },
      {
        username: "ruthless.titan.x",
        meaning: "Unshakable pillar against competitive winds.",
        tags: ["ruthless", "titan", "pillar"],
      },
      {
        username: "savage.alpha.x",
        meaning: "Raw authority that needs no self-promotion.",
        tags: ["savage", "alpha", "authority"],
      },
      {
        username: "lone.warlord.99",
        meaning: "Solo commander conquering his own mountains.",
        tags: ["lone", "warlord", "solo"],
      },
      {
        username: "badshah.of.grit",
        meaning: "Emperor whose throne was built on heavy labor.",
        tags: ["badshah", "grit", "labor"],
      },
      {
        username: "iron.dominion.boy",
        meaning: "Leading organizations with unyielding principles.",
        tags: ["iron", "dominion", "principles"],
      },
      {
        username: "zero.doubt.monarch",
        meaning: "Moving with absolute certainty in uncertain times.",
        tags: ["zero doubt", "certainty", "leader"],
      },
      {
        username: "rebel.apex.munda",
        meaning: "Rising to the top through unconventional tactics.",
        tags: ["rebel", "apex", "tactics"],
      },
      {
        username: "cold.blooded.hustle",
        meaning: "Unemotional work ethic that crushes competition.",
        tags: ["cold blooded", "hustle", "work ethic"],
      },
      {
        username: "shadow.emperor.x",
        meaning: "Operating behind curtains with total control.",
        tags: ["shadow", "emperor", "control"],
      },
      {
        username: "steel.resolve.boy",
        meaning: "Willpower that hardens under extreme heat.",
        tags: ["steel", "resolve", "willpower"],
      },
      {
        username: "untamed.titan.in",
        meaning: "Wild powerhouse pushing through all obstacles.",
        tags: ["untamed", "titan", "obstacles"],
      },
      {
        username: "ruthless.tactician",
        meaning: "Calculating moves 10 steps ahead of rivals.",
        tags: ["ruthless", "tactician", "strategy"],
      },
      {
        username: "tevar.e.sultan",
        meaning: "Regal North Indian swagger commanding respect.",
        tags: ["tevar", "sultan", "respect"],
      },
      {
        username: "apex.sovereign.99",
        meaning: "Undisputed champion of personal domain.",
        tags: ["apex", "sovereign", "champion"],
      },
      {
        username: "wolf.of.the.realm",
        meaning: "Hunting in silence, celebrating victories privately.",
        tags: ["wolf", "silence", "private"],
      },
      {
        username: "iron.gladiator.x",
        meaning: "Thriving in competitive arenas and boardrooms.",
        tags: ["iron", "gladiator", "arena"],
      },
      {
        username: "dusk.warlord",
        meaning: "Commanding nighttime productivity sessions.",
        tags: ["dusk", "warlord", "night"],
      },
      {
        username: "silent.slayer.boy",
        meaning: "Quiet guy whose accomplishments speak loudly.",
        tags: ["silent", "slayer", "accomplished"],
      },
      {
        username: "unbroken.beast.in",
        meaning: "Defeated once, returned ten times stronger.",
        tags: ["unbroken", "beast", "resilient"],
      },
      {
        username: "sovereign.warlord",
        meaning: "Sovereign leader defending his people.",
        tags: ["sovereign", "warlord", "protector"],
      },
      {
        username: "grim.reaper.hustle",
        meaning: "Terminating laziness and procrastination.",
        tags: ["reaper", "hustle", "execution"],
      },
      {
        username: "apex.avenger.x",
        meaning: "Redeeming past failures with present victories.",
        tags: ["apex", "avenger", "victory"],
      },
      {
        username: "iron.monarch.desi",
        meaning: "Indian boy ruling his life with royal discipline.",
        tags: ["iron", "monarch", "desi"],
      },
      {
        username: "titan.rebel.boy",
        meaning: "Challenging ancient monopolies with fresh ideas.",
        tags: ["titan", "rebel", "innovator"],
      },
      {
        username: "zero.fear.warrior",
        meaning: "Walking into storm clouds with steady hands.",
        tags: ["zero fear", "warrior", "brave"],
      },
      {
        username: "wolf.imperator",
        meaning: "Alpha ruler commanding respect from rivals.",
        tags: ["wolf", "imperator", "respect"],
      },
    ],
  },
  {
    id: "indian-attitude",
    label: "Desi Swag & Royal Attitude",
    emoji: "🇮🇳",
    description: "South Asian royal swagger, cultural pride, and fearless Desi attitude handles.",
    usernames: [
      {
        username: "desi.rogue",
        meaning: "South Asian energy with rebellious swagger.",
        tags: ["desi", "rebel", "bold"],
      },
      {
        username: "shershah.mode",
        meaning: "Lion-heart attitude with warrior pride.",
        tags: ["punjabi", "warrior", "proud"],
      },
      {
        username: "punjab.untamed",
        meaning: "Cultural roots meet wild confidence.",
        tags: ["punjabi", "wild", "confident"],
      },
      {
        username: "mumbai.maverick",
        meaning: "City grit plus independent attitude.",
        tags: ["city", "independent", "attitude"],
      },
      {
        username: "royal.ka.bhai",
        meaning: "Royal brother — attitude with cultural pride.",
        tags: ["royal", "cultural", "pride"],
      },
      {
        username: "badnaam.badhan",
        meaning: "Known for attitude, not apologies.",
        tags: ["famous", "attitude", "bold"],
      },
      {
        username: "kali.ka.raftaar",
        meaning: "Dark speed — fast, powerful, and intense.",
        tags: ["fast", "intense", "dark"],
      },
      {
        username: "street.sher",
        meaning: "Lion of the street with fearless swagger.",
        tags: ["street", "lion", "fearless"],
      },
      {
        username: "rani.ka.khauf",
        meaning: "Fearless queen aura — iconic attitude names for instagram for girl.",
        tags: ["queen", "desi", "attitude"],
      },
      {
        username: "nawab.savage",
        meaning: "Aristocratic royalty with unapologetic modern bite.",
        tags: ["nawab", "savage", "desi"],
      },
      {
        username: "badmash.company.x",
        meaning: "A crew of fierce brothers rooted in loyalty.",
        tags: ["badmash", "brotherhood", "crew"],
      },
      {
        username: "rajputana.shaan.boy",
        meaning: "Bloodline of Mewar kings who fought till death.",
        tags: ["rajputana", "mewar", "warrior"],
      },
      {
        username: "yadav.raaj.boy",
        meaning: "The rule of the Yaduvanshi lions.",
        tags: ["yadav", "raaj", "lions"],
      },
      {
        username: "jaat.attitude.king",
        meaning: "Direct eye contact and a bone-crushing handshake.",
        tags: ["jaat", "attitude", "king"],
      },
      {
        username: "gurjar.brand.boy",
        meaning: "Pride in heritage, agricultural empire, bold swagger.",
        tags: ["gurjar", "heritage", "brand"],
      },
      {
        username: "nawab.e.avadh",
        meaning: "Ancestral courtyards and diamond-encrusted knives.",
        tags: ["nawab", "avadh", "luxury"],
      },
      {
        username: "maratha.sher.boy",
        meaning: "The lion of Sahyadri mountains marching forward.",
        tags: ["maratha", "sahyadri", "lion"],
      },
      {
        username: "sheikh.sahab.desi",
        meaning: "Oil money wealth coupled with Desi hospitality.",
        tags: ["sheikh", "hospitality", "desi"],
      },
      {
        username: "shahi.hukum.x",
        meaning: "Royal decree issued: respect is earned, not given.",
        tags: ["shahi", "hukum", "respect"],
      },
      {
        username: "desi.vanguard.boy",
        meaning: "Representing 1.4 billion people on global stages.",
        tags: ["desi", "vanguard", "india"],
      },
      {
        username: "punjabi.sher.boy",
        meaning: "Broad chest, roaring laughter, fearless in crisis.",
        tags: ["punjabi", "sher", "brave"],
      },
      {
        username: "asli.badshah.in",
        meaning: "The real emperor who serves his people first.",
        tags: ["asli", "badshah", "emperor"],
      },
      {
        username: "khandani.swag.boy",
        meaning: "Generations of honorable word keeping.",
        tags: ["khandani", "swag", "honor"],
      },
      {
        username: "desi.don.official",
        meaning: "The protector of the neighborhood who settles disputes.",
        tags: ["don", "protector", "desi"],
      },
      {
        username: "mooch.ki.shaan.boy",
        meaning: "Mustache curled upward; never bowed down.",
        tags: ["mooch", "shaan", "upward"],
      },
      {
        username: "akhada.wrestler.x",
        meaning: "Trained on desi ghee, almonds, and red dirt.",
        tags: ["akhada", "wrestler", "kushti"],
      },
      {
        username: "dilli.da.sher",
        meaning: "Ruling the ring roads of the capital city.",
        tags: ["dilli", "capital", "sher"],
      },
      {
        username: "mumbai.bhai.swag",
        meaning: "Street intelligence turning opportunities into empires.",
        tags: ["mumbai", "bhai", "hustle"],
      },
      {
        username: "bihari.tiger.boy",
        meaning: "Pure grit that breaks mountains to build roads.",
        tags: ["bihari", "tiger", "dashrath"],
      },
      {
        username: "kisaan.putra.x",
        meaning: "Feeding the nation while holding head high.",
        tags: ["kisaan", "farmer", "putra"],
      },
      {
        username: "bullet.raja.desi",
        meaning: "The rhythmic heartbeat of an iron machine.",
        tags: ["bullet", "enfield", "raja"],
      },
      {
        username: "dalal.street.bull",
        meaning: "Charging through financial bears with ease.",
        tags: ["dalalstreet", "bull", "wealth"],
      },
      {
        username: "gully.ka.shikari",
        meaning: "The hunter born in narrow alleys conquering stadiums.",
        tags: ["gully", "shikari", "hunter"],
      },
      {
        username: "haryana.gold.boy",
        meaning: "Olympic wrestler mentality with village humility.",
        tags: ["haryana", "gold", "wrestler"],
      },
      {
        username: "bikaner.fortress.x",
        meaning: "Impenetrable red sandstone desert strength.",
        tags: ["bikaner", "fortress", "desert"],
      },
      {
        username: "lucknow.tehzeeb.boy",
        meaning: "Decapitating opponents with poetic politeness.",
        tags: ["lucknow", "tehzeeb", "poetic"],
      },
      {
        username: "desi.godfather.boy",
        meaning: "Community patriarch whose blessing opens doors.",
        tags: ["godfather", "patriarch", "blessing"],
      },
      {
        username: "jatt.jimidar.x",
        meaning: "Landowner royalty surveying fertile green fields.",
        tags: ["jatt", "jimidar", "land"],
      },
      {
        username: "kolkata.intellect.boy",
        meaning: "Chess champion thinking ten moves in advance.",
        tags: ["kolkata", "intellect", "chess"],
      },
      {
        username: "south.tiger.boy",
        meaning: "Humble exterior, launching rockets, coding giants.",
        tags: ["south", "tiger", "isro"],
      },
      {
        username: "gujarati.dhandha.x",
        meaning: "Turning copper into gold through business acumen.",
        tags: ["gujarati", "dhandha", "business"],
      },
      {
        username: "shahi.sawari.boy",
        meaning: "Rolling through town in an open vintage Mahindra.",
        tags: ["shahi", "mahindra", "jeep"],
      },
      {
        username: "desi.ironman.x",
        meaning: "Enduring pain that breaks ordinary men.",
        tags: ["ironman", "desi", "endure"],
      },
      {
        username: "jawan.ka.jigra",
        meaning: "Soldier's heart beating for the tri-color flag.",
        tags: ["jawan", "jigra", "soldier"],
      },
      {
        username: "chhatrapati.spirit",
        meaning: "Guerrilla strategy and benevolent justice.",
        tags: ["chhatrapati", "justice", "strategy"],
      },
      {
        username: "desi.daredevil.boy",
        meaning: "Laughing in the face of impossible odds.",
        tags: ["daredevil", "courage", "desi"],
      },
      {
        username: "badmash.company.hq",
        meaning: "The headquarter of true unyielding brotherhood.",
        tags: ["badmash", "brotherhood", "loyal"],
      },
      {
        username: "rajput.rana.boy",
        meaning: "Descendant of Maharana Pratap who ate grass roti.",
        tags: ["rajput", "pratap", "history"],
      },
      {
        username: "yadav.vanshi.lion",
        meaning: "Lord Krishna’s clan marching with righteous fire.",
        tags: ["yadav", "krishna", "righteous"],
      },
      {
        username: "jaat.shaan.official",
        meaning: "Honorable word that banks accept over gold.",
        tags: ["jaat", "word", "honor"],
      },
      {
        username: "gurjar.sardar.x",
        meaning: "Community elder respected across 50 villages.",
        tags: ["gurjar", "sardar", "elder"],
      },
      {
        username: "nawab.khansama",
        meaning: "Feasting like kings after winning business wars.",
        tags: ["nawab", "feast", "royalty"],
      },
      {
        username: "maratha.yodha.boy",
        meaning: "Warriors who crossed the Attock river in triumph.",
        tags: ["maratha", "yodha", "attock"],
      },
      {
        username: "sheikh.style.in",
        meaning: "White kandura elegance mixed with desi warmth.",
        tags: ["sheikh", "style", "elegance"],
      },
      {
        username: "shahi.darbar.x",
        meaning: "Court assembled: only truth and valor accepted.",
        tags: ["shahi", "darbar", "court"],
      },
      {
        username: "punjabi.gabru",
        meaning: "Tall, broad-shouldered, radiating joyful power.",
        tags: ["punjabi", "gabru", "power"],
      },
      {
        username: "asli.singh.boy",
        meaning: "The true lion who protects the defenseless.",
        tags: ["singh", "lion", "protector"],
      },
      {
        username: "khandani.sher",
        meaning: "Noble lineage that never barks, only leads.",
        tags: ["khandani", "sher", "noble"],
      },
      {
        username: "asli.badmash.boy",
        meaning: "True street lion respected across the district.",
        tags: ["asli", "badmash", "lion"],
      },
      {
        username: "rajput.shaan.official",
        meaning: "Honor that gold or silver could never buy.",
        tags: ["rajput", "shaan", "honor"],
      },
      {
        username: "khandani.sher.boy",
        meaning: "Noble bloodline walking with upright spine.",
        tags: ["khandani", "sher", "noble"],
      },
      {
        username: "hukumat.desi.style",
        meaning: "Ruling your corner of the globe with Indian pride.",
        tags: ["hukumat", "desi", "pride"],
      },
      {
        username: "shahi.tevar.official",
        meaning: "Official handle celebrating royal Indian swagger.",
        tags: ["shahi tevar", "official", "royal"],
      },
      {
        username: "rajputana.swag.in",
        meaning: "Courage, valor, and historic Rajput swagger.",
        tags: ["rajputana", "swag", "courage"],
      },
      {
        username: "desi.dabangg.king",
        meaning: "Fearless grassroots king leading with honor.",
        tags: ["desi", "dabangg", "honor"],
      },
      {
        username: "tevar.e.delhi",
        meaning: "The legendary confident swagger of Delhi streets.",
        tags: ["tevar", "delhi", "urban"],
      },
      {
        username: "bawal.desiboy",
        meaning: "Sensational Indian lad sparking viral admiration.",
        tags: ["bawal", "desiboy", "viral"],
      },
      {
        username: "aukaat.se.upar",
        meaning: "Rising far above what small minds predicted.",
        tags: ["aukaat", "rising", "triumph"],
      },
      {
        username: "zamindar.swag.x",
        meaning: "Historic landholder pride rooted in fertile soil.",
        tags: ["zamindar", "swag", "soil"],
      },
      {
        username: "jaat.attitude.hub",
        meaning: "The ultimate center for brave Jaat brotherhood.",
        tags: ["jaat", "attitude", "brotherhood"],
      },
      {
        username: "yadav.brand.king",
        meaning: "Proud lineage that upholds ancestral prestige.",
        tags: ["yadav", "brand", "prestige"],
      },
      {
        username: "punjabi.gabru.tevar",
        meaning: "Strong Punjabi young man with royal heart.",
        tags: ["gabru", "punjabi", "royal"],
      },
      {
        username: "shahi.dastoor.munda",
        meaning: "Following the royal code of integrity and word.",
        tags: ["shahi dastoor", "integrity", "word"],
      },
      {
        username: "desi.sher.swag",
        meaning: "Indian lion hunting his own dreams.",
        tags: ["desi sher", "swag", "dreams"],
      },
      {
        username: "khatarnak.andaaz.in",
        meaning: "A style that warns competitors of real substance.",
        tags: ["khatarnak andaaz", "substance", "style"],
      },
      {
        username: "badmash.desi.king",
        meaning: "Playful badmash ruler who helps the vulnerable.",
        tags: ["badmash", "king", "generous"],
      },
      {
        username: "tevar.aur.sanskaar",
        meaning: "Sharp swagger grounded in cultural respect.",
        tags: ["tevar", "sanskaar", "values"],
      },
      {
        username: "apna.raj.chalaenge",
        meaning: "Building self-sovereign enterprises in India.",
        tags: ["apna raj", "enterprise", "builder"],
      },
      {
        username: "roab.e.hindustan",
        meaning: "Authoritative Indian presence recognized abroad.",
        tags: ["roab", "hindustan", "global"],
      },
      {
        username: "shahi.khoon.munda",
        meaning: "Royal blood in veins, royal thoughts in head.",
        tags: ["shahi khoon", "nobility", "thoughts"],
      },
      {
        username: "desi.attitude.overloaded",
        meaning: "Bursting with charismatic cultural energy.",
        tags: ["desi attitude", "energy", "charisma"],
      },
      {
        username: "beparwah.chhora",
        meaning: "Carefree boy unconcerned by idle gossip.",
        tags: ["beparwah", "chhora", "free"],
      },
      {
        username: "tevar.e.maratha.king",
        meaning: "Heroic Maratha warrior pride that never bows.",
        tags: ["maratha", "tevar", "warrior"],
      },
      {
        username: "swag.wali.hukumat",
        meaning: "Authority governed by impeccable charisma.",
        tags: ["swag", "hukumat", "charisma"],
      },
      {
        username: "desi.sigma.brand",
        meaning: "Indian lone wolf brand defined by hard metrics.",
        tags: ["desi sigma", "metrics", "brand"],
      },
      {
        username: "tevar_zindabad",
        meaning: "Long live personal self-respect and courage.",
        tags: ["tevar zindabad", "courage", "respect"],
      },
    ],
  },
  {
    id: "cool-savage",
    label: "Cool Savage & Cold Vibe",
    emoji: "🖤",
    description: "Savage, cold, and unforgettable attitude handles that demand attention.",
    usernames: [
      {
        username: "broken.promise",
        meaning: "A warning handle that sounds dangerous and unapologetic.",
        tags: ["dangerous", "warning", "cold"],
      },
      {
        username: "ghosted.king",
        meaning: "Haunting presence with royal distance.",
        tags: ["ghost", "royal", "distant"],
      },
      {
        username: "muted.havoc",
        meaning: "Quiet chaos — dangerous without shouting.",
        tags: ["quiet", "dangerous", "bold"],
      },
      {
        username: "vexed.victor",
        meaning: "A victor who is still irritated — strong and stylish.",
        tags: ["victorious", "bold"],
      },
      {
        username: "toxic.glow",
        meaning: "Attractive danger with luminous energy.",
        tags: ["toxic", "attractive", "distinct"],
      },
      {
        username: "binary.rebel",
        meaning: "Two-state attitude with no middle ground.",
        tags: ["rebel", "extreme", "modern"],
      },
      {
        username: "frozen.fury",
        meaning: "Cold rage tempered into controlled force.",
        tags: ["cold", "furious", "controlled"],
      },
      {
        username: "royal.rage",
        meaning: "Noble anger with an unbeatable edge.",
        tags: ["regal", "angry", "strong"],
      },
      {
        username: "savage.subzero",
        meaning: "Freezing out disrespect with polar ease.",
        tags: ["savage", "subzero", "ice"],
      },
      {
        username: "viper.venom.cool",
        meaning: "Painless strike; they drop before they feel it.",
        tags: ["viper", "venom", "painless"],
      },
      {
        username: "cold.blooded.savage",
        meaning: "Zero heart rate spike during intense crises.",
        tags: ["cold", "savage", "crisis"],
      },
      {
        username: "lethal.phantom.x",
        meaning: "A shadow that cuts through noisy crowds.",
        tags: ["lethal", "phantom", "shadow"],
      },
      {
        username: "toxic.immunity",
        meaning: "Toxins bounce off like morning mist.",
        tags: ["toxic", "immune", "shield"],
      },
      {
        username: "silent.executioner",
        meaning: "Working in total silence; graves dug quietly.",
        tags: ["silent", "execution", "work"],
      },
      {
        username: "unbothered.glacier",
        meaning: "Massive ice shelf drifting through warm waters.",
        tags: ["unbothered", "glacier", "cool"],
      },
      {
        username: "sarcastic.sage",
        meaning: "Dropping ancient wisdom wrapped in razor sarcasm.",
        tags: ["sarcasm", "sage", "wit"],
      },
      {
        username: "zero.chill.operator",
        meaning: "No half measures; complete scorched earth.",
        tags: ["zerochill", "operator", "ruthless"],
      },
      {
        username: "iron.heart.boy",
        meaning: "Pumping cold logic into every single vein.",
        tags: ["iron", "heart", "logic"],
      },
      {
        username: "ruthless.nomad",
        meaning: "Wandering without home, answering to no master.",
        tags: ["ruthless", "nomad", "free"],
      },
      {
        username: "bad.news.bearer",
        meaning: "Delivering hard truths that wake up sleepers.",
        tags: ["badnews", "truth", "wake"],
      },
      {
        username: "savage.serenity",
        meaning: "Complete inner peace while the world burns.",
        tags: ["savage", "serenity", "calm"],
      },
      {
        username: "cold.reign.official",
        meaning: "A winter kingdom where only strong survive.",
        tags: ["cold", "reign", "winter"],
      },
      {
        username: "venomous.velocity",
        meaning: "Speed combined with lethal stopping power.",
        tags: ["venom", "speed", "velocity"],
      },
      {
        username: "unforgiven.savage",
        meaning: "Holding past enemies accountable with silence.",
        tags: ["unforgiven", "accountable", "silence"],
      },
      {
        username: "ghost.protocol.x",
        meaning: "Vanished off radar; wealth multiplying secretly.",
        tags: ["ghost", "protocol", "secret"],
      },
      {
        username: "black.ice.drifter",
        meaning: "Invisible hazard that spins rivals off track.",
        tags: ["blackice", "hazard", "road"],
      },
      {
        username: "subtle.savagery",
        meaning: "Polite smiles masking devastating checkmates.",
        tags: ["subtle", "savagery", "checkmate"],
      },
      {
        username: "ice.box.heart",
        meaning: "Temperature lowered to preserve sacred peace.",
        tags: ["icebox", "heart", "peace"],
      },
      {
        username: "ruthless.rebel.x",
        meaning: "Breaking every chain society tried to weld.",
        tags: ["ruthless", "rebel", "chains"],
      },
      {
        username: "feral.phantom",
        meaning: "Wild animal lurking in high-rise shadows.",
        tags: ["feral", "phantom", "highrise"],
      },
      {
        username: "cold.steel.mind",
        meaning: "Sharpened on whetstones of personal failure.",
        tags: ["cold", "steel", "sharpen"],
      },
      {
        username: "unshaken.savage",
        meaning: "Earthquakes underfoot, cup of coffee steady.",
        tags: ["unshaken", "coffee", "steady"],
      },
      {
        username: "grim.savage.boy",
        meaning: "Laughing at difficulties that terrify others.",
        tags: ["grim", "laugh", "fearless"],
      },
      {
        username: "silent.storm.fit",
        meaning: "Barometric pressure dropping; lightning ready.",
        tags: ["silent", "storm", "lightning"],
      },
      {
        username: "toxic.filter.x",
        meaning: "Filtering fools out of his life automatically.",
        tags: ["filter", "clean", "boundaries"],
      },
      {
        username: "polar.predator",
        meaning: "Thriving in blizzard winds where prey freezes.",
        tags: ["polar", "predator", "blizzard"],
      },
      {
        username: "savage.zenith",
        meaning: "The highest point of unapologetic confidence.",
        tags: ["savage", "zenith", "confidence"],
      },
      {
        username: "razor.blade.wit",
        meaning: "Cutting through fake flattery with precision.",
        tags: ["razor", "wit", "flattery"],
      },
      {
        username: "unforgiving.track",
        meaning: "A straight path through obstacles with no braking.",
        tags: ["unforgiving", "path", "nobrakes"],
      },
      {
        username: "chilled.confidence",
        meaning: "Relaxed posture because victory was predetermined.",
        tags: ["chilled", "confidence", "victory"],
      },
      {
        username: "cold.stare.boy",
        meaning: "Looking straight through lies into the soul.",
        tags: ["cold", "stare", "truth"],
      },
      {
        username: "iron.fist.velvet",
        meaning: "Soft glove concealing a devastating blow.",
        tags: ["ironfist", "velvet", "glove"],
      },
      {
        username: "savage.spectre",
        meaning: "A ghostly presence that haunts bad debtors.",
        tags: ["spectre", "haunt", "debt"],
      },
      {
        username: "arctic.alpha.x",
        meaning: "Leader of the pack in subzero conditions.",
        tags: ["arctic", "alpha", "pack"],
      },
      {
        username: "subzero.swagger",
        meaning: "Walking through blizzards in a regular t-shirt.",
        tags: ["subzero", "swagger", "blizzard"],
      },
      {
        username: "lethal.quiet",
        meaning: "The quietest room before the nuclear test.",
        tags: ["lethal", "quiet", "nuclear"],
      },
      {
        username: "unbothered.titan.x",
        meaning: "An elephant ignoring the barking of toy dogs.",
        tags: ["elephant", "dogs", "unbothered"],
      },
      {
        username: "cold.calculated.move",
        meaning: "Calculations double checked; trap sprung.",
        tags: ["calculated", "trap", "move"],
      },
      {
        username: "viper.pit.king",
        meaning: "Surrounded by venom, completely immune.",
        tags: ["viper", "pit", "immune"],
      },
      {
        username: "savage.stride",
        meaning: "Walking forward without looking back at wreckage.",
        tags: ["savage", "stride", "forward"],
      },
      {
        username: "frostbite.fit",
        meaning: "Touch his boundaries and lose your fingers.",
        tags: ["frostbite", "boundaries", "touch"],
      },
      {
        username: "grim.resolve",
        meaning: "A decision made in blood that cannot waver.",
        tags: ["resolve", "blood", "unwavering"],
      },
      {
        username: "unbreakable.savage",
        meaning: "Battered by storms, standing taller than trees.",
        tags: ["unbreakable", "storms", "tall"],
      },
      {
        username: "stealth.savage.boy",
        meaning: "The quiet kid who bought the school.",
        tags: ["stealth", "school", "wealth"],
      },
      {
        username: "zero.regret.zone",
        meaning: "Every mistake was tuition for current mastery.",
        tags: ["noregrets", "tuition", "mastery"],
      },
      {
        username: "cold.steel.reign",
        meaning: "Reigning through merit, work, and zero mercy.",
        tags: ["coldsteel", "merit", "reign"],
      },
      {
        username: "subzero.rebel.x",
        meaning: "Freezing out disrespect before it finishes.",
        tags: ["subzero", "rebel", "ice"],
      },
      {
        username: "viper.pulse.boy",
        meaning: "Cold calm rhythm that strikes without warning.",
        tags: ["viper", "pulse", "strike"],
      },
      {
        username: "polar.titan.x",
        meaning: "Weathering the blizzard while others seek shelter.",
        tags: ["polar", "titan", "blizzard"],
      },
      {
        username: "zero.apologies.given",
        meaning: "Living your truth without begging for approval.",
        tags: ["zero apologies", "truth", "bold"],
      },
      {
        username: "savage.protocol.x",
        meaning: "Pre-programmed to dismantle weak arguments.",
        tags: ["savage", "protocol", "logic"],
      },
      {
        username: "ice.cold.comeback",
        meaning: "Delivering freezing truths that end debates.",
        tags: ["ice cold", "comeback", "witty"],
      },
      {
        username: "unbothered.assassin",
        meaning: "Eliminating toxic relationships with a quiet block.",
        tags: ["unbothered", "boundaries", "peace"],
      },
      {
        username: "toxic.filter.on",
        meaning: "Filtering out fake friends and envious comments.",
        tags: ["filter", "peace", "protection"],
      },
      {
        username: "savage.royalty.99",
        meaning: "Regal poise mixed with razor-sharp boundary defense.",
        tags: ["savage", "royalty", "poise"],
      },
      {
        username: "too.busy.to.hate",
        meaning: "Focused 100% on self-growth and revenue.",
        tags: ["busy", "growth", "positivity"],
      },
      {
        username: "cold.logic.czar",
        meaning: "Governed by facts, mathematics, and integrity.",
        tags: ["logic", "facts", "czar"],
      },
      {
        username: "sarcasm.monarch",
        meaning: "Witty ruler whose dry humor lightens heavy days.",
        tags: ["sarcasm", "humor", "monarch"],
      },
      {
        username: "stone.cold.poise",
        meaning: "Immovable composure during unexpected chaos.",
        tags: ["stone cold", "composure", "calm"],
      },
      {
        username: "subzero.comebacks",
        meaning: "Freezing haters with effortless 2-word replies.",
        tags: ["subzero", "comebacks", "sharp"],
      },
      {
        username: "unfazed.sovereign",
        meaning: "A king who doesn't blink when waves hit the ship.",
        tags: ["unfazed", "sovereign", "calm"],
      },
      {
        username: "venom.in.moderation",
        meaning: "Saving sharp retorts only for bullies.",
        tags: ["venom", "justice", "anti-bully"],
      },
      {
        username: "savage.silence.x",
        meaning: "Letting silence serve as the ultimate insult.",
        tags: ["silence", "savage", "mature"],
      },
      {
        username: "cool.and.unreachable",
        meaning: "DMs closed to low-value gossip and drama.",
        tags: ["unreachable", "cool", "focus"],
      },
      {
        username: "zero.tolerance.hub",
        meaning: "Zero tolerance for disrespect or disloyalty.",
        tags: ["zero tolerance", "loyalty", "respect"],
      },
      {
        username: "iron.clad.comeback",
        meaning: "Unbreakable counter-arguments backed by facts.",
        tags: ["ironclad", "facts", "debate"],
      },
      {
        username: "unmoved.monolith",
        meaning: "Standing tall while temporary storms rage.",
        tags: ["unmoved", "monolith", "steady"],
      },
      {
        username: "ruthless.boundaries",
        meaning: "Protecting peace of mind with concrete walls.",
        tags: ["boundaries", "peace", "protection"],
      },
      {
        username: "chill.par.dangerous",
        meaning: "Relaxed smile until core values are tested.",
        tags: ["chill", "dangerous", "values"],
      },
      {
        username: "savage.architect",
        meaning: "Designing a life where toxic people cannot enter.",
        tags: ["architect", "clean life", "boundaries"],
      },
      {
        username: "ice.in.my.veins.x",
        meaning: "Clutch composure when the final whistle blows.",
        tags: ["ice in veins", "clutch", "athlete"],
      },
      {
        username: "unapologetic.cool",
        meaning: "Cool demeanor born from deep self-acceptance.",
        tags: ["unapologetic", "self acceptance", "cool"],
      },
      {
        username: "apex.savage.mind",
        meaning: "Sharp mental razor slicing through propaganda.",
        tags: ["apex", "savage", "mind"],
      },
    ],
  },
  {
    id: "short-punchy",
    label: "Short & Punchy Attitude",
    emoji: "⚡",
    description: "High-impact, concise attitude handles under 8 characters for clean branding.",
    usernames: [
      {
        username: "bad.boy.x",
        meaning: "Compact bad boy attitude with a modern twist.",
        tags: ["short", "bold", "modern"],
      },
      {
        username: "fierce.q",
        meaning: "One-word power statement with sharp tone.",
        tags: ["strong", "short", "attitude"],
      },
      {
        username: "no.hype",
        meaning: "Direct attitude with zero exaggeration.",
        tags: ["direct", "minimal", "confident"],
      },
      {
        username: "icy.gal",
        meaning: "Cool, distant, and stylish attitude names for instagram for girl.",
        tags: ["cool", "short", "fashion"],
      },
      {
        username: "void.x",
        meaning: "Mysterious attitude in two characters.",
        tags: ["mysterious", "short", "edgy"],
      },
      {
        username: "she.burns",
        meaning: "Brief, fierce, and impossible to ignore.",
        tags: ["brief", "fierce", "bold"],
      },
      {
        username: "royal.no",
        meaning: "A commanding rejection that still feels luxe.",
        tags: ["royal", "rejection", "short"],
      },
      {
        username: "raw.grit",
        meaning: "Hard work without complaints or excuses.",
        tags: ["grit", "raw", "short"],
      },
      {
        username: "raw.x",
        meaning: "Three letters, pure unfiltered power.",
        tags: ["raw", "power", "short"],
      },
      {
        username: "vex.st",
        meaning: "Sharp confusing counterattack.",
        tags: ["vex", "sharp", "short"],
      },
      {
        username: "ash.x",
        meaning: "What remains after burning obstacles.",
        tags: ["ash", "fire", "remains"],
      },
      {
        username: "nox.co",
        meaning: "Goddess of the deep night.",
        tags: ["nox", "night", "dark"],
      },
      {
        username: "hex.raw",
        meaning: "Cursed strike to anyone crossing paths.",
        tags: ["hex", "curse", "strike"],
      },
      {
        username: "war.fit",
        meaning: "Perpetual conflict against weakness.",
        tags: ["war", "fitness", "strength"],
      },
      {
        username: "rip.st",
        meaning: "Tearing through artificial barriers.",
        tags: ["rip", "tear", "barriers"],
      },
      {
        username: "zag.ltd",
        meaning: "Zik-zagging past predictable competitors.",
        tags: ["zag", "unpredictable", "speed"],
      },
      {
        username: "vow.boy",
        meaning: "A solemn blood oath kept forever.",
        tags: ["vow", "oath", "forever"],
      },
      {
        username: "rad.raw",
        meaning: "Radiating intense nuclear confidence.",
        tags: ["rad", "nuclear", "confidence"],
      },
      {
        username: "ace.st",
        meaning: "The hidden card up the dark sleeve.",
        tags: ["ace", "sleeve", "card"],
      },
      {
        username: "zen.raw",
        meaning: "Peace achieved through absolute strength.",
        tags: ["zen", "strength", "peace"],
      },
      {
        username: "foe.ltd",
        meaning: "A terrifying enemy to false friends.",
        tags: ["foe", "enemy", "warning"],
      },
      {
        username: "ice.boy",
        meaning: "Zero room temperature, pure frost.",
        tags: ["ice", "frost", "cold"],
      },
      {
        username: "bat.raw",
        meaning: "Nocturnal creature navigating radar.",
        tags: ["bat", "nocturnal", "radar"],
      },
      {
        username: "rex.raw",
        meaning: "King of the prehistoric jungle.",
        tags: ["rex", "king", "primal"],
      },
      {
        username: "fox.raw",
        meaning: "Too cunning for traps set by fools.",
        tags: ["fox", "cunning", "traps"],
      },
      {
        username: "max.st",
        meaning: "The ultimate ceiling of human effort.",
        tags: ["max", "effort", "ceiling"],
      },
      {
        username: "dax.raw",
        meaning: "Modern cybernetic ruthless warrior.",
        tags: ["dax", "cyber", "warrior"],
      },
      {
        username: "kai.raw",
        meaning: "Forged in tidal waves and storms.",
        tags: ["kai", "tidal", "waves"],
      },
      {
        username: "jax.raw",
        meaning: "Street brawler with golden fists.",
        tags: ["jax", "brawler", "fists"],
      },
      {
        username: "rio.raw",
        meaning: "Wild white water rafting through rocks.",
        tags: ["rio", "rapids", "wild"],
      },
      {
        username: "leo.raw",
        meaning: "Golden mane, claws out, roar ready.",
        tags: ["leo", "lion", "claws"],
      },
      {
        username: "taj.fit",
        meaning: "An unshakeable marble monument.",
        tags: ["taj", "marble", "fit"],
      },
      {
        username: "van.raw",
        meaning: "Leading the front guard in combat.",
        tags: ["van", "frontline", "guard"],
      },
      {
        username: "zac.raw",
        meaning: "Quick blade cutting through excuses.",
        tags: ["zac", "blade", "excuses"],
      },
      {
        username: "ted.raw",
        meaning: "A fortress wall that never crumbles.",
        tags: ["ted", "fortress", "wall"],
      },
      {
        username: "eli.raw",
        meaning: "Ascended master observing human folly.",
        tags: ["eli", "ascended", "folly"],
      },
      {
        username: "fin.raw",
        meaning: "Predator dorsal fin cutting surface water.",
        tags: ["fin", "predator", "shark"],
      },
      {
        username: "jay.raw",
        meaning: "Screeching warning to the forest.",
        tags: ["jay", "warning", "forest"],
      },
      {
        username: "ray.fit",
        meaning: "Ultraviolet beam burning through haze.",
        tags: ["ray", "beam", "burn"],
      },
      {
        username: "sam.raw",
        meaning: "The steadfast companion holding the shield.",
        tags: ["sam", "shield", "companion"],
      },
      {
        username: "ben.raw",
        meaning: "The pillar supporting family honour.",
        tags: ["ben", "pillar", "honour"],
      },
      {
        username: "ian.fit",
        meaning: "Fierce highland warrior spirit.",
        tags: ["ian", "highland", "warrior"],
      },
      {
        username: "ken.raw",
        meaning: "Sharp sword edge drawn in defense.",
        tags: ["ken", "sword", "edge"],
      },
      {
        username: "dan.fit",
        meaning: "Judging himself with extreme severity.",
        tags: ["dan", "discipline", "judge"],
      },
      {
        username: "rob.raw",
        meaning: "Stealing victory from the jaws of defeat.",
        tags: ["rob", "victory", "defeat"],
      },
      {
        username: "tom.raw",
        meaning: "Twin swords striking in harmony.",
        tags: ["tom", "swords", "strike"],
      },
      {
        username: "lee.raw",
        meaning: "Sheltered stone fortress in valleys.",
        tags: ["lee", "stone", "fortress"],
      },
      {
        username: "roy.fit",
        meaning: "The crown won through manual labor.",
        tags: ["roy", "crown", "labor"],
      },
      {
        username: "vic.raw",
        meaning: "Vanquisher of weakness and fatigue.",
        tags: ["vic", "vanquish", "strength"],
      },
      {
        username: "ned.raw",
        meaning: "Honor kept when all around betray.",
        tags: ["ned", "honor", "stark"],
      },
      {
        username: "kit.raw",
        meaning: "Armed with toolkits for survival.",
        tags: ["kit", "survival", "tools"],
      },
      {
        username: "hal.fit",
        meaning: "Commanding digital subroutines.",
        tags: ["hal", "digital", "command"],
      },
      {
        username: "gus.raw",
        meaning: "Royal majesty that needs no crown.",
        tags: ["gus", "majesty", "crown"],
      },
      {
        username: "cal.raw",
        meaning: "Fierce wolf protecting the cub.",
        tags: ["cal", "wolf", "protector"],
      },
      {
        username: "sid.raw",
        meaning: "Wide ocean meeting horizon skies.",
        tags: ["sid", "ocean", "horizon"],
      },
      {
        username: "kip.raw",
        meaning: "Spring loaded kinetic energy.",
        tags: ["kip", "kinetic", "spring"],
      },
      {
        username: "war.raw",
        meaning: "Living on the battle lines of self-mastery.",
        tags: ["war", "mastery", "raw"],
      },
      {
        username: "vex.raw",
        meaning: "Unpredictable counterattack shattering plans.",
        tags: ["vex", "speed", "tactics"],
      },
      {
        username: "nox.raw",
        meaning: "Deep night silence holding infinite power.",
        tags: ["nox", "night", "power"],
      },
      {
        username: "kold.raw",
        meaning: "Unemotional baseline operating with cold precision.",
        tags: ["kold", "raw", "short"],
      },
      {
        username: "vile.edge",
        meaning: "Dangerous edge keeping false friends at bay.",
        tags: ["edge", "sharp", "short"],
      },
      {
        username: "rage.zero",
        meaning: "All fury converted into cold productive energy.",
        tags: ["rage", "zero", "focus"],
      },
      {
        username: "grim.hq",
        meaning: "Serious headquarters for ambitious conquerors.",
        tags: ["grim", "hq", "serious"],
      },
      {
        username: "iron.zed",
        meaning: "Final letter of ultimate iron determination.",
        tags: ["iron", "zed", "final"],
      },
      {
        username: "raw.wolf",
        meaning: "Untamed lone canine hunting on open ridges.",
        tags: ["raw", "wolf", "canine"],
      },
      {
        username: "void.axe",
        meaning: "Chopping through confusion with absolute silence.",
        tags: ["void", "axe", "sharp"],
      },
      {
        username: "dark.rex",
        meaning: "Shadow king ruling nocturnal creative hours.",
        tags: ["dark", "rex", "king"],
      },
      {
        username: "burn.fit",
        meaning: "Burning calories and bad habits to build steel.",
        tags: ["burn", "fit", "fitness"],
      },
      {
        username: "grim.aim",
        meaning: "Uncompromising focus locked onto high targets.",
        tags: ["grim", "aim", "target"],
      },
      {
        username: "apex.zed",
        meaning: "The ultimate final peak of performance.",
        tags: ["apex", "zed", "peak"],
      },
      {
        username: "cold.jaw",
        meaning: "Clenched jaw enduring hardship without tears.",
        tags: ["cold", "jaw", "grit"],
      },
      {
        username: "fist.iron",
        meaning: "Punching through barriers with iron knuckles.",
        tags: ["fist", "iron", "strength"],
      },
      {
        username: "grit.raw",
        meaning: "Unvarnished perseverance over decades.",
        tags: ["grit", "raw", "perseverance"],
      },
      {
        username: "wolf.zen",
        meaning: "Alpha predator resting in quiet contemplation.",
        tags: ["wolf", "zen", "peace"],
      },
      {
        username: "apex.raw",
        meaning: "Natural, unadorned apex predator efficiency.",
        tags: ["apex", "raw", "natural"],
      },
      {
        username: "iron.cruz",
        meaning: "Crossroads of iron courage and noble duty.",
        tags: ["iron", "cruz", "duty"],
      },
      {
        username: "dark.flux",
        meaning: "Mysterious transformation occurring in darkness.",
        tags: ["dark", "flux", "change"],
      },
      {
        username: "grim.lord",
        meaning: "Sovereign leader who doesn't sugarcoat reality.",
        tags: ["grim", "lord", "truth"],
      },
      {
        username: "volt.edge",
        meaning: "Electrifying razor edge that cuts hesitation.",
        tags: ["volt", "edge", "energy"],
      },
      {
        username: "void.grip",
        meaning: "Holding onto goals with an inescapable grip.",
        tags: ["void", "grip", "tenacity"],
      },
      {
        username: "zero.flaw",
        meaning: "Striving for immaculate execution in all deeds.",
        tags: ["zero flaw", "execution", "precision"],
      },
      {
        username: "fury.mode",
        meaning: "Unleashing explosive energy when the time calls.",
        tags: ["fury", "mode", "power"],
      },
      {
        username: "iron.fury.x",
        meaning: "Controlled anger turned into heavy iron reps.",
        tags: ["iron", "fury", "gym"],
      },
      {
        username: "dusk.wolf.x",
        meaning: "Twilight predator moving across silent hills.",
        tags: ["dusk", "wolf", "night"],
      },
    ],
  },
  {
    id: "dark-moody",
    label: "Dark Moody & Nocturnal",
    emoji: "🌑",
    description: "Shadow aesthetics, nocturnal themes, and mysterious attitude handles.",
    usernames: [
      {
        username: "night.havoc",
        meaning: "Late night chaos for unbothered creators.",
        tags: ["night", "chaos", "dark"],
      },
      {
        username: "shadow.vibe",
        meaning: "Low key, high value presence in the dark.",
        tags: ["shadow", "minimal", "dark"],
      },
      {
        username: "grim.reign",
        meaning: "Ruling the shadows with steady composure.",
        tags: ["grim", "reign", "dark"],
      },
      {
        username: "dusk.predator",
        meaning: "Hunting opportunities as the sun sets.",
        tags: ["dusk", "predator", "dark"],
      },
      {
        username: "eclipse.fury",
        meaning: "Rare cosmic event concealing intense power.",
        tags: ["eclipse", "fury", "dark"],
      },
      {
        username: "obsidian.fable",
        meaning: "Sharp black volcanic glass woven into myth.",
        tags: ["obsidian", "fable", "dark"],
      },
      {
        username: "nocturne.nemesis",
        meaning: "Night walker waiting for moonlight.",
        tags: ["nocturne", "night", "moon"],
      },
      {
        username: "abyssal.reign",
        meaning: "Reigning over deep oceanic trenches.",
        tags: ["abyssal", "ocean", "depths"],
      },
      {
        username: "shadow.monolith.fit",
        meaning: "A black stone absorbing all light.",
        tags: ["shadow", "monolith", "black"],
      },
      {
        username: "eclipse.phantom",
        meaning: "When the dark moon covers the bright sun.",
        tags: ["eclipse", "phantom", "moon"],
      },
      {
        username: "void.walker.boy",
        meaning: "Walking through emptiness without fear.",
        tags: ["void", "walker", "empty"],
      },
      {
        username: "obsidian.wrath",
        meaning: "Sharp volcanic glass carved for war.",
        tags: ["obsidian", "volcanic", "wrath"],
      },
      {
        username: "midnight.spectre",
        meaning: "Appearing at the stroke of 12 AM.",
        tags: ["midnight", "spectre", "ghost"],
      },
      {
        username: "cryptic.commander",
        meaning: "Orders written in ancient ciphers.",
        tags: ["cryptic", "cipher", "command"],
      },
      {
        username: "gothic.monarch",
        meaning: "Cathedral gargoyles watching his throne.",
        tags: ["gothic", "cathedral", "monarch"],
      },
      {
        username: "black.out.syndicate",
        meaning: "Power grids shut down; he moves freely.",
        tags: ["blackout", "grid", "stealth"],
      },
      {
        username: "phantom.sorrow",
        meaning: "Carrying dark pain as personal armour.",
        tags: ["phantom", "sorrow", "armour"],
      },
      {
        username: "nocturnal.predator",
        meaning: "Eyes adapted to zero light hunting.",
        tags: ["nocturnal", "predator", "eyes"],
      },
      {
        username: "darkness.falls.fit",
        meaning: "Embracing the twilight as true home.",
        tags: ["darkness", "twilight", "home"],
      },
      {
        username: "grim.relic.boy",
        meaning: "An ancient artifact cursed by history.",
        tags: ["grim", "relic", "history"],
      },
      {
        username: "dusk.wanderer.x",
        meaning: "Walking desolate plains when sun sets.",
        tags: ["dusk", "wanderer", "plains"],
      },
      {
        username: "velvet.vampire.fit",
        meaning: "Immortal elegance drinking nocturnal air.",
        tags: ["vampire", "velvet", "night"],
      },
      {
        username: "ashen.rebel",
        meaning: "Rising from the cremated remains of doubt.",
        tags: ["ashen", "rebel", "doubt"],
      },
      {
        username: "shadow.bound.boy",
        meaning: "Tied to shadows, free from spotlight.",
        tags: ["shadow", "bound", "free"],
      },
      {
        username: "nocturne.drifter",
        meaning: "Drifting through midnight fog in leather.",
        tags: ["nocturne", "fog", "leather"],
      },
      {
        username: "cimmerian.shade",
        meaning: "Darkness perpetual and impenetrable.",
        tags: ["cimmerian", "darkness", "shade"],
      },
      {
        username: "void.architect",
        meaning: "Building structures out of pure negative space.",
        tags: ["void", "space", "architect"],
      },
      {
        username: "spectral.striker",
        meaning: "Striking like a ghost through locked doors.",
        tags: ["spectral", "ghost", "strike"],
      },
      {
        username: "stygian.depths",
        meaning: "The river Styx flowing through cold veins.",
        tags: ["stygian", "styx", "depths"],
      },
      {
        username: "morbid.monk",
        meaning: "Meditating on mortality to live fully.",
        tags: ["morbid", "mortality", "monk"],
      },
      {
        username: "dark.matter.boy",
        meaning: "Invisible gravity holding galaxies together.",
        tags: ["darkmatter", "gravity", "space"],
      },
      {
        username: "eclipse.drifter",
        meaning: "Chasing solar totality across oceans.",
        tags: ["eclipse", "totality", "drifter"],
      },
      {
        username: "midnight.monolith",
        meaning: "A tower that rises when others fall asleep.",
        tags: ["midnight", "tower", "monolith"],
      },
      {
        username: "phantom.overlord",
        meaning: "Ruling from the shadows with quiet orders.",
        tags: ["phantom", "overlord", "shadows"],
      },
      {
        username: "crypt.crawler.fit",
        meaning: "Finding treasure in forgotten catacombs.",
        tags: ["crypt", "catacombs", "treasure"],
      },
      {
        username: "gloom.and.glory",
        meaning: "Finding beauty in dark stormy afternoons.",
        tags: ["gloom", "glory", "storm"],
      },
      {
        username: "blackout.baron",
        meaning: "Monopoly on dark nocturnal operations.",
        tags: ["blackout", "baron", "night"],
      },
      {
        username: "nocturnal.nomad.fit",
        meaning: "Home is wherever the midnight stars shine.",
        tags: ["nocturnal", "nomad", "stars"],
      },
      {
        username: "abyss.watcher.boy",
        meaning: "Guarding the gate so monsters stay inside.",
        tags: ["abyss", "gate", "monster"],
      },
      {
        username: "shadow.craft.x",
        meaning: "Forging weapons out of dark cold steel.",
        tags: ["shadow", "craft", "weapons"],
      },
      {
        username: "vampire.virtuoso",
        meaning: "Timeless classical melodies played at 3 AM.",
        tags: ["vampire", "melody", "3am"],
      },
      {
        username: "dusk.phantom",
        meaning: "A silhouette vanishing as twilight deepens.",
        tags: ["dusk", "silhouette", "vanish"],
      },
      {
        username: "ashen.monarch",
        meaning: "King of ruins who will rebuild an empire.",
        tags: ["ashen", "ruins", "rebuild"],
      },
      {
        username: "shadow.sovereign.fit",
        meaning: "Ruling the unseen world with justice.",
        tags: ["shadow", "sovereign", "justice"],
      },
      {
        username: "void.sculptor",
        meaning: "Chiseling reality from nothingness.",
        tags: ["void", "sculptor", "reality"],
      },
      {
        username: "spectral.sovereign",
        meaning: "The ghost king who cannot be killed.",
        tags: ["spectral", "ghost", "king"],
      },
      {
        username: "stygian.soldier",
        meaning: "Marching through underworld trials.",
        tags: ["stygian", "underworld", "soldier"],
      },
      {
        username: "morbid.mastery",
        meaning: "Embracing memento mori as fuel for work.",
        tags: ["memento", "mori", "fuel"],
      },
      {
        username: "dark.current.boy",
        meaning: "Deep ocean water flowing beneath waves.",
        tags: ["current", "ocean", "deep"],
      },
      {
        username: "eclipse.emperor",
        meaning: "When the eclipse crowns him with gold corona.",
        tags: ["eclipse", "corona", "crown"],
      },
      {
        username: "midnight.marauder",
        meaning: "Raid completed before dawn breaks.",
        tags: ["midnight", "marauder", "dawn"],
      },
      {
        username: "phantom.pilot",
        meaning: "Flying dark skies beneath radar coverage.",
        tags: ["phantom", "pilot", "radar"],
      },
      {
        username: "cryptic.creator",
        meaning: "Coding algorithms that baffle professors.",
        tags: ["cryptic", "algorithms", "tech"],
      },
      {
        username: "gothic.gladiator",
        meaning: "Fighting in dark stone amphitheaters.",
        tags: ["gothic", "gladiator", "stone"],
      },
      {
        username: "abyssal.monarch",
        meaning: "Ruler of the deepest oceanic silent trenches.",
        tags: ["abyssal", "monarch", "depths"],
      },
      {
        username: "shadow.phantom.x",
        meaning: "Passing through solid walls without a trace.",
        tags: ["shadow", "phantom", "stealth"],
      },
      {
        username: "nocturne.sovereign",
        meaning: "Reigning when the sun descends past the horizon.",
        tags: ["nocturne", "sovereign", "night"],
      },
      {
        username: "nocturne.overseer",
        meaning: "Watching over sleeping cities from tall balconies.",
        tags: ["nocturne", "overseer", "city"],
      },
      {
        username: "cipher.phantom.x",
        meaning: "Encrypted ghost that vanishes when approached.",
        tags: ["cipher", "phantom", "ghost"],
      },
      {
        username: "velvet.eclipse",
        meaning: "Soft black velvet moon swallowing solar light.",
        tags: ["velvet", "eclipse", "dark"],
      },
      {
        username: "obsidian.monolith",
        meaning: "Impenetrable volcanic glass obelisk of mystery.",
        tags: ["obsidian", "monolith", "obelisk"],
      },
      {
        username: "dusk.architect.co",
        meaning: "Designing shadowy structures between daylight and dark.",
        tags: ["dusk", "architect", "architecture"],
      },
      {
        username: "hollow.sovereign",
        meaning: "A king who traded worldly warmth for dark vision.",
        tags: ["hollow", "sovereign", "vision"],
      },
      {
        username: "shadow.syndicate.x",
        meaning: "Underground alliance operating in secrecy.",
        tags: ["shadow", "syndicate", "secret"],
      },
      {
        username: "spectral.emperor",
        meaning: "Ghostly ruler whose empire outlasts mortal bodies.",
        tags: ["spectral", "emperor", "immortal"],
      },
      {
        username: "umbra.warlord",
        meaning: "Leading legions from the darkest shadow core.",
        tags: ["umbra", "warlord", "shadow"],
      },
      {
        username: "monochrome.tyrant",
        meaning: "Dictator of black and white aesthetic principles.",
        tags: ["monochrome", "tyrant", "minimal"],
      },
      {
        username: "silent.cenotaph",
        meaning: "Monument honoring virtues lost to modern noise.",
        tags: ["cenotaph", "honor", "virtue"],
      },
      {
        username: "darkness.unbound",
        meaning: "Unleashing nocturnal creative potential freely.",
        tags: ["darkness", "creative", "night"],
      },
      {
        username: "midnight.baron.x",
        meaning: "Noble lord of 3am inspiration and focus.",
        tags: ["midnight", "baron", "focus"],
      },
      {
        username: "cryptic.monarch",
        meaning: "A ruler whose decrees are encoded in riddles.",
        tags: ["cryptic", "monarch", "riddle"],
      },
      {
        username: "nocturnal.supremacy",
        meaning: "Thriving exclusively when the sun goes down.",
        tags: ["nocturnal", "supremacy", "night"],
      },
      {
        username: "blackout.protocol",
        meaning: "Turning off outside noise to achieve total peace.",
        tags: ["blackout", "protocol", "peace"],
      },
      {
        username: "dread.specter.co",
        meaning: "Spreading quiet respect through undeniable power.",
        tags: ["dread", "specter", "power"],
      },
      {
        username: "subterranean.king",
        meaning: "Underground creator building subterranean empires.",
        tags: ["subterranean", "king", "underground"],
      },
      {
        username: "hollow.echo.monarch",
        meaning: "Voice that echoes through cathedral ruins.",
        tags: ["hollow", "echo", "ruins"],
      },
      {
        username: "abyssal.sovereignty",
        meaning: "Absolute autonomy in the darkest waters.",
        tags: ["abyssal", "sovereignty", "autonomy"],
      },
      {
        username: "void.whisperer.x",
        meaning: "Listening to the quiet truths of the void.",
        tags: ["void", "whisperer", "truth"],
      },
      {
        username: "shadow.overseer.co",
        meaning: "Watching over trends without jumping on bandwagon.",
        tags: ["shadow", "overseer", "original"],
      },
      {
        username: "nocturne.conqueror",
        meaning: "Conquering midnight fatigue to finish the mission.",
        tags: ["nocturne", "conqueror", "mission"],
      },
      {
        username: "slate.monarch.x",
        meaning: "A stone sovereign weathered by centuries of rain.",
        tags: ["slate", "monarch", "weathered"],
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
  title: "360+ Instagram Name Attitude (2026) – Savage & Bold Handles",
  description:
    "Copy 360+ bold Instagram name attitude handles. Explore stylish attitude names for Instagram for girl and fierce boy handles that command respect in 1 click.",
  canonical: "https://www.biosstyle.com/usernames/attitude-instagram-usernames",
  keywords: [
    "attitude instagram usernames",
    "instagram name attitude",
    "instagram username ideas",
    "best instagram handles 2026",
  ],
};

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "508+ Handles · Updated 2026",
    titlePrimary: "Instagram Name Attitude",
    titleSecondary: "Savage, Queen & Bad Boy Handles",
    subheading:
      "Unleash raw confidence and untouchable aura with 360+ fierce Instagram name attitude presets for girls, boys, and independent creators.",
    stats: [
      { value: "508+", label: "Attitude Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "🔥",
      title: "Balance Ferocity with Class",
      text: "Top attitude names for instagram for girl combine luxury aesthetic textures with lethal boundaries (e.g. @velvet.assassin).",
    },
    {
      icon: "👑",
      title: "Desi Swag & Royal Authority",
      text: "Keywords like shaan, rajput, and sher resonate powerfully with high engagement across Indian communities.",
    },
    {
      icon: "❄️",
      title: "Sub-Zero Cold Vibe",
      text: "Pairing icy terms with punchy nouns creates a detached, untouchable aura that commands respect.",
    },
    {
      icon: "⚡",
      title: "Keep Lowercase & Single-Dot",
      text: "A clean single dot between two words looks far more authoritative than messy digits or repeated symbols.",
    },
  ],

  faqs: [
    {
      question: "How do I choose the best attitude instagram usernames?",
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
    title: "360+ Instagram Name Attitude (2026) – Savage & Bold Handles",
    paragraphs: [
      "When your energy is magnetic and your standards are non-negotiable, an ordinary username simply won't suffice. Finding the ultimate instagram name attitude establishes an immediate aura of power, independence, and unapologetic self-worth.",
      "Browse through curated savage lines, including viral stylish attitude names for instagram for girl and fearless attitude names for instagram for girl alongside bad-boy titles designed to stop people from taking your presence lightly.",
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
