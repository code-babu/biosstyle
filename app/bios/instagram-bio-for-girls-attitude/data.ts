import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export type AttitudeBioCategory = {
  id: string;
  title: string;
  emoji: string;
  description: string;
  bios: { text: string; vibe?: string; tags?: string[]; translation?: string }[];
};

export type RelatedPage = {
  href: string;
  title: string;
  emoji: string;
  description: string;
};

export const girlsAttitudeBioCategories: AttitudeBioCategory[] = [
  {
    id: "queen-energy",
    title: "Queen Energy & Royal Authority Bios",
    emoji: "👸",
    description: "Unapologetic queen attitude bio for Instagram for girl with royal confidence",
    bios: [
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Royal",
        tags: ["queen", "royal", "confidence"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Boss",
        tags: ["boss", "empire", "independent"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Unbreakable",
        tags: ["queen", "strength", "boundaries"],
      },
      {
        text: "She is a tornado wrapped in silk and pretty eyes. 🌪️💙\nGentle until provoked.\nSovereign in every room I enter.",
        vibe: "Fierce",
        tags: ["fierce", "queen", "unmatched"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.\nStandards high because the price was paid.",
        vibe: "Self-Sovereign",
        tags: ["self-made", "royal", "queen"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Game Changer",
        tags: ["queen", "mindset", "winning"],
      },
      {
        text: "Born to stand out. Built to lead. Destined to conquer. 🌟\nClassy on the outside, ruthless on my goals.\nYour validation is not required.",
        vibe: "Leader",
        tags: ["leader", "goals", "classy"],
      },
      {
        text: "Her standards are high because she knows what she survived. 📏💎\nNever settling for basic.\nRoyal treatment is my baseline.",
        vibe: "High Standards",
        tags: ["standards", "worth", "queen"],
      },
      {
        text: "Behind this radiant smile is everything you couldn't destroy. 💪👑\nResilient by nature.\nShining brighter than your doubts.",
        vibe: "Resilient",
        tags: ["resilience", "radiant", "unbreakable"],
      },
      {
        text: "I don't chase spotlights — I bring the illumination. 🕯️✨\nGolden heart · razor-sharp intuition.\nAlways the queen, never the pawn.",
        vibe: "Illuminated",
        tags: ["queen", "golden", "radiant"],
      },
      {
        text: "Dressed in elegance, fueled by ambition, protected by boundaries. 🕊️👑\nNot everyone earns a seat at my round table.\nExclusive circle only.",
        vibe: "Exclusive",
        tags: ["boundaries", "elegance", "vip"],
      },
      {
        text: "A queen without a king is still royalty. 👑\nA king without a queen is just a man with a title.\nKnow the difference.",
        vibe: "Sovereign",
        tags: ["queen", "independent", "royalty"],
      },
      {
        text: "Crown polished. Mind focused. Vibe untouchable. 💎✨\nZero room for drama in a life designed for luxury.\nLeveling up in private.",
        vibe: "Untouchable",
        tags: ["luxury", "focus", "queen"],
      },
      {
        text: "I walk into every room like I belong there. Because I do. 👠👑\nPresence speaks before words do.\nUnshakable self-worth.",
        vibe: "Confident",
        tags: ["confidence", "presence", "royal"],
      },
      {
        text: "Soft femininity on top, iron conviction at the core. 🌸🗡️\nGentle as dawn, fierce as a wildfire.\nNever mistake grace for weakness.",
        vibe: "Feminine Power",
        tags: ["feminine", "fierce", "grace"],
      },
    ],
  },
  {
    id: "swag-girls",
    title: "Swag Attitude Bio for Instagram for Girl",
    emoji: "💅",
    description: "Bold, trendy, and effortlessly cool swag attitude bio for Instagram for girl",
    bios: [
      {
        text: "Drip check: immaculate. Attitude: non-negotiable. 💧👑\nToo glam to give a damn.\nServing looks, energy, and unbothered peace.",
        vibe: "Swag",
        tags: ["swag", "drip", "glam"],
      },
      {
        text: "My vibe is designer. My attitude is priceless. 💎💅\nNever available for average conversations.\nLiving at a frequency you can't decode.",
        vibe: "Designer",
        tags: ["designer", "attitude", "exclusive"],
      },
      {
        text: "Wearing confidence like custom haute couture. 😎✨\nSwag level: 100/10.\nComparison level: strictly impossible.",
        vibe: "Couture",
        tags: ["confidence", "swag", "stylish"],
      },
      {
        text: "Outfit: on fire. Mind: ten steps ahead. Vibe: lethal. 🔥👠\nI don't follow aesthetics, I birth them.\nUnapologetically original.",
        vibe: "Trendsetter",
        tags: ["trendsetter", "fire", "original"],
      },
      {
        text: "Rare + unbothered = an invincible combination. ⚡💅\nSilent moves, loud milestones.\nNot your regular, never your average.",
        vibe: "Rare",
        tags: ["rare", "unbothered", "swag"],
      },
      {
        text: "I serve looks daily and life lessons on demand. 📚💅\nEyes on the prize, back to the drama.\nToo busy glowing to notice your shade.",
        vibe: "Sassy Swag",
        tags: ["looks", "glowing", "unbothered"],
      },
      {
        text: "She walks like she owns the whole building. (Plot twist: she does.) 🏢👠\nHigh heels, higher standards.\nUnapologetic boss chic.",
        vibe: "Boss Chic",
        tags: ["boss", "swag", "standards"],
      },
      {
        text: "Style is automatic when identity is crystal clear. 🪞✨\nNever dimming my aura for dim minds.\nOriginal copy in a counterfeit world.",
        vibe: "Authentic Swag",
        tags: ["aura", "authentic", "stylish"],
      },
      {
        text: "Fluent in sarcasm, dressed in silk, driven by ambition. 🍸🖤\nDon't study me, you won't pass the exam.\nSwag on automatic pilot.",
        vibe: "Sarcastic Swag",
        tags: ["sarcasm", "silk", "ambition"],
      },
      {
        text: "Heavy on the self-love, light on the drama. 🍯💅\nCatch flights, catch checks, never catch feelings.\nSwag that speaks before I breathe.",
        vibe: "Self-Love Swag",
        tags: ["self-love", "checks", "swag"],
      },
      {
        text: "Too stylish to blend in. Too savage to back down. ⚡💋\nConfidence turned up to maximum.\nIf you don't like my attitude, quit checking my profile.",
        vibe: "Savage Swag",
        tags: ["savage", "swag", "bold"],
      },
      {
        text: "Priceless mentality wrapped in runway energy. 👠💎\nNever chasing trends — I set the forecast.\nUnstoppable today, legendary tomorrow.",
        vibe: "Runway",
        tags: ["runway", "legendary", "swag"],
      },
      {
        text: "A little sweet, a little savage, 100% top tier. 🍒🔥\nSwagger that doesn't need external validation.\nLiving life in 4K resolution.",
        vibe: "Top Tier",
        tags: ["top-tier", "savage", "sweet"],
      },
      {
        text: "Not everyone has the bandwidth for my energy. ⚡💅\nCurated circle, protected aura.\nMain character vibes only.",
        vibe: "Main Character",
        tags: ["main-character", "aura", "swag"],
      },
      {
        text: "My silence cuts deeper than your loudest comeback. 🤫🖤\nSwag is staying calm while everyone else spirals.\nMaster of my own universe.",
        vibe: "Calm Swag",
        tags: ["calm", "swag", "power"],
      },
    ],
  },
  {
    id: "vip-bios",
    title: "VIP Bios & Luxury Aesthetic Status",
    emoji: "👑",
    description: "Exclusive VIP bios for elite Instagram profile branding and luxury aesthetic",
    bios: [
      {
        text: "👑 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 — 𝐄𝐧𝐭𝐫𝐲 𝐛𝐲 𝐕𝐢𝐛𝐞 𝐎𝐧𝐥𝐲 👑\n💎 Self-Made · High Net Worth Mindset\n🥂 Champagne taste with the work ethic to fund it\n🔐 Access granted to the worthy only",
        vibe: "VIP Luxury",
        tags: ["vip", "luxury", "exclusive"],
      },
      {
        text: "✦ 𝐄𝐥𝐢𝐭𝐞 𝐏𝐞𝐫𝐬𝐨𝐧𝐚𝐥 𝐏𝐫𝐨𝐟𝐢𝐥𝐞 ✦\n👸 Royalty needs no coronation ceremony\n📈 Building assets, mastering peace, living grand\n⚜️ Private life · Public success",
        vibe: "Elite",
        tags: ["vip", "assets", "royalty"],
      },
      {
        text: "⚜️ 𝐋𝐮𝐱𝐮𝐫𝐲 𝐢𝐬 𝐚 𝐌𝐢𝐧𝐝𝐬𝐞𝐭, 𝐍𝐨𝐭 𝐚 𝐏𝐫𝐢𝐜𝐞 𝐓𝐚𝐠 ⚜️\n💎 High standards, low tolerance for nonsense\n🍸 Living at penthouse altitude\n✨ Unmatched calibre · Verified energy",
        vibe: "Penthouse",
        tags: ["luxury", "penthouse", "vip"],
      },
      {
        text: "👑 𝐕𝐈𝐏 𝐆𝐢𝐫𝐥 𝐄𝐫𝐚 𝟐𝟎𝟐𝟔 👑\n💄 Curated lifestyle · Zero clutter\n🕊️ Elegance is my only currency\n♟️ Playing 4D chess while they play checkers",
        vibe: "VIP 2026",
        tags: ["vip bios", "bio 2026", "curated"],
      },
      {
        text: "✦ 𝐏𝐫𝐞𝐦𝐢𝐮𝐦 𝐒𝐮𝐛𝐬𝐜𝐫𝐢𝐩𝐭𝐢𝐨𝐧 𝐭𝐨 𝐌𝐲 𝐎𝐰𝐧 𝐋𝐢𝐟𝐞 ✦\n💎 Never discounting my worth for clearance shoppers\n🌟 Rare breed · Unapologetic grace\n🔐 Private playlist · Exclusive frequency",
        vibe: "Premium",
        tags: ["vip", "rare", "premium"],
      },
      {
        text: "🏆 𝐓𝐡𝐞 𝐒𝐭𝐚𝐧𝐝𝐚𝐫𝐝, 𝐍𝐨𝐭 𝐓𝐡𝐞 𝐂𝐨𝐦𝐩𝐞𝐭𝐢𝐭𝐢𝐨𝐧 🏆\n👑 Queen of my own sovereign territory\n💰 In love with growth, wealth, and elegance\n✨ Silence speaks luxury louder than noise",
        vibe: "Standard",
        tags: ["vip", "standard", "growth"],
      },
      {
        text: "⚜️ 𝐀𝐫𝐢𝐬𝐭𝐨𝐜𝐫𝐚𝐭𝐢𝐜 𝐌𝐢𝐧𝐝 · 𝐇𝐮𝐬𝐭𝐥𝐞 𝐒𝐩𝐢𝐫𝐢𝐭 ⚜️\n💎 Born to reign, trained to conquer\n🌸 Graceful poise under high pressure\n🥂 Toasted to self-mastery & quiet wins",
        vibe: "Aristocrat",
        tags: ["vip bios", "self-mastery", "classy"],
      },
      {
        text: "👑 𝐕𝐈𝐏 𝐄𝐱𝐜𝐥𝐮𝐬𝐢𝐯𝐞 𝐒𝐩𝐚𝐜𝐞 👑\n🕊️ Peace over popularity\n💎 Substance over superficial noise\n✨ Creating a legacy worth remembering",
        vibe: "Legacy",
        tags: ["legacy", "vip", "substance"],
      },
      {
        text: "✦ 𝐑𝐞𝐬𝐞𝐫𝐯𝐞𝐝 𝐟𝐨𝐫 𝐭𝐡𝐞 𝐄𝐱𝐜𝐞𝐩𝐭𝐢𝐨𝐧𝐚𝐥 ✦\n👑 She wears her confidence like diamond jewelry\n🍸 Unbothered by small minds\n📈 2026 Vision: Sovereign, Wealthy & Blessed",
        vibe: "Exceptional",
        tags: ["vip", "diamond", "bio 2026"],
      },
      {
        text: "⚜️ 𝐓𝐨𝐩 𝐓𝐢𝐞𝐫 𝐄𝐧𝐞𝐫𝐠𝐲 𝐎𝐧𝐥𝐲 ⚜️\n💎 High value woman · Unconditional self-love\n💄 Class that cannot be purchased\n🔐 DMs filtered · Circle protected",
        vibe: "High Value",
        tags: ["vip bios", "high-value", "exclusive"],
      },
    ],
  },
  {
    id: "cute-stylish",
    title: "Cute Instagram Bio for Girls Stylish",
    emoji: "🌸",
    description: "Cute instagram bio for girls stylish with soft aesthetics and charming attitude",
    bios: [
      {
        text: "🌸 Cute face, golden soul, sharp mind. ✨\n🌷 Sprinkling kindness with a touch of sassy magic.\n🎀 Sweet like honey, but don't try to sting.",
        vibe: "Cute & Sassy",
        tags: ["cute instagram bio for girls stylish", "sweet", "charming"],
      },
      {
        text: "🧁 Sugar, spice, and aesthetic vibes only. 💖\n🧸 Soft girl exterior · unstoppable powerhouse inside.\n✨ Romanticizing everyday magic in 2026.",
        vibe: "Soft Girl",
        tags: ["cute", "stylish", "aesthetic"],
      },
      {
        text: "🍒 Cherry lip gloss & unapologetic daydreams.\n🍓 Cute enough to make you look twice, smart enough to keep you guessing.\n🎀 Living in my own soft aesthetic world.",
        vibe: "Cherry Dream",
        tags: ["cute", "stylish", "dreamy"],
      },
      {
        text: "🌷 Wildflower blooming in her own sunshine.\n🤍 Gentle heart with boundaries made of steel.\n✨ Finding the perfect balance between cute & classy.",
        vibe: "Wildflower",
        tags: ["finding the perfect", "cute", "classy"],
      },
      {
        text: "🦋 Butterfly soul with a hurricane appetite for success.\n🌸 Pastel aesthetics, bold ambitions.\n🎀 Smiling through every plot twist.",
        vibe: "Butterfly",
        tags: ["cute", "ambition", "stylish"],
      },
      {
        text: "🍓 Sweet as strawberry shortcake, stubborn as iron.\n🌙 Cute smiles & big 2026 manifestations.\n✨ Forever the author of my own fairy tale.",
        vibe: "Fairy Tale",
        tags: ["cute", "bio 2026", "manifestation"],
      },
      {
        text: "🎀 Feline grace · cat-eye liner always on point.\n🐾 Cute until provoked — then pure fireworks. 🎆\n🌸 Lover of iced matcha, sunshine & genuine vibes.",
        vibe: "Feline Cute",
        tags: ["cute", "fireworks", "stylish"],
      },
      {
        text: "🕊️ Soft aura · radiant energy · stylish heart.\n🌷 Creating a cute instagram bio for girls stylish life.\n✨ Kindness is my aesthetic, peace is my priority.",
        vibe: "Radiant Cute",
        tags: ["cute instagram bio for girls stylish", "peace", "soft"],
      },
      {
        text: "🌸 Moonchild sipping vanilla iced lattes.\n🧸 Innocent smile, wicked sense of humor.\n💖 Living gently while aiming enormously.",
        vibe: "Playful Cute",
        tags: ["playful", "humor", "cute"],
      },
      {
        text: "🎀 Princess charisma with CEO drive.\n🌷 Small gestures, huge heart, stylish closet.\n✨ Blooming on my own schedule.",
        vibe: "Princess CEO",
        tags: ["cute", "ceo", "stylish"],
      },
    ],
  },
  {
    id: "savage-girls",
    title: "Savage Comebacks & Boss Babe Energy",
    emoji: "😈",
    description: "Savage, sharp, and razor-edged attitude bio for Instagram girl",
    bios: [
      {
        text: "Sweet as sugar, savage as required. 🍬😈\nI don't hold grudges — I hold lessons & boundaries.\nTry me and learn the difference. ⚡",
        vibe: "Savage",
        tags: ["savage", "boundaries", "sugar"],
      },
      {
        text: "I'm not heartless. I've just mastered the art of being selective. 🖤\nMy silence is an answer.\nMy absence is the ultimate consequence.",
        vibe: "Selective",
        tags: ["selective", "silence", "power"],
      },
      {
        text: "She smiled, and it terrified them. 😊💀\nToo evolved for petty arguments.\nWatching the circus without joining the clowns.",
        vibe: "Evolved",
        tags: ["evolved", "unbothered", "savage"],
      },
      {
        text: "I am the plot twist you never saw coming. 🎬🔥\nUnderestimate me — that will make my victory all the more entertaining.\nUnapologetically dangerous.",
        vibe: "Plot Twist",
        tags: ["plot twist", "victory", "savage"],
      },
      {
        text: "Mess with my happiness? Sure. Mess with my peace? Never. ☮️🔥\nZero patience for fake loyalty.\nI cut cords cleanly and never look back.",
        vibe: "Peace Protector",
        tags: ["peace", "loyalty", "clean cut"],
      },
      {
        text: "I am not rude. I'm just fluent in unfiltered reality. 🗣️⚡\nIf truth hurts, adjust your expectations.\nToo genuine to appease fragile egos.",
        vibe: "Unfiltered",
        tags: ["truth", "genuine", "bold"],
      },
      {
        text: "Softness is a choice. Savage is a defense mechanism. 💪🖤\nBuilt to withstand storms, not to entertain drizzle.\nProceed with caution.",
        vibe: "Defense",
        tags: ["strong", "defense", "savage"],
      },
      {
        text: "You couldn't handle me even if I came with an instruction manual. 📖💅\nCustom built, rare edition.\nDon't compete where you can't compare.",
        vibe: "Custom Built",
        tags: ["custom", "rare", "savage"],
      },
      {
        text: "My energy speaks louder than your rumors. 🌪️\nKeep talking behind my back — that's the only angle you'll ever get.\nLeveling up constantly.",
        vibe: "Level Up",
        tags: ["rumors", "level-up", "bold"],
      },
      {
        text: "I forgive, but I adjust seating arrangements. 🪑🔒\nYou will never have access to the front row again.\nProtecting my peace at all costs.",
        vibe: "Boundary Master",
        tags: ["forgiveness", "boundaries", "vip"],
      },
      {
        text: "Not your baby, not your buddy, definitely not your problem solver. 🚫💅\nSelf-reliant, fiercely proud, wonderfully toxic to disrespect.\nKnow your place.",
        vibe: "Disrespect Shield",
        tags: ["self-reliant", "respect", "savage"],
      },
      {
        text: "I'm a combination of 'I don't care' and 'Watch what happens next'. 😈⚡\nCalm on the surface, explosive under pressure.\nDon't test the waters.",
        vibe: "Explosive",
        tags: ["unbothered", "warning", "savage"],
      },
    ],
  },
  {
    id: "independent-unbothered",
    title: "Independent & Unbothered Bios",
    emoji: "🦋",
    description: "Self-made, self-sufficient, and deeply unbothered attitude bios for girls",
    bios: [
      {
        text: "Self-made. Self-motivated. Self-sufficient. 🔑✨\nI don't need a knight in shining armor.\nI built the castle and forged my own crown.",
        vibe: "Self-Made",
        tags: ["self-made", "independent", "castle"],
      },
      {
        text: "Unbothered is not just a mood — it's an entire lifestyle. 😌🕊️\nChasing milestones, not human validation.\nDeeply at peace in my own solitary power.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "milestones"],
      },
      {
        text: "Standing alone takes more courage than blending with the herd. 🌻🦁\nI am the whole ecosystem, not just a flower.\nRooted deeply, growing wildly.",
        vibe: "Courage",
        tags: ["courage", "rooted", "independent"],
      },
      {
        text: "She outgrew rooms that were too small for her expansive dreams. 🚪✨\nNever shrinking myself to fit comfortable spaces.\nExpansion is my birthright.",
        vibe: "Expansion",
        tags: ["dreams", "expansion", "growth"],
      },
      {
        text: "I don't follow pre-made paths. I clear the forest and pave the highway. 🗺️🚜\nIndependent woman with unstoppable momentum.\nDriven by vision, guided by grit.",
        vibe: "Pathfinder",
        tags: ["vision", "grit", "independent"],
      },
      {
        text: "Healing, growing, and glowing — simultaneously. 🌿✨🦋\nMy happiness is an inside job with zero outside contractors.\nWhole on my own.",
        vibe: "Whole",
        tags: ["healing", "glowing", "independent"],
      },
      {
        text: "Not waiting for anyone's permission to thrive. ✅🔥\nValidated by results, not opinions.\nLiving the life my younger self prayed for.",
        vibe: "Thriving",
        tags: ["validated", "results", "prayed-for"],
      },
      {
        text: "Her freedom is non-negotiable. 🕊️💎\nNo strings attached, no compromises made on self-respect.\nSovereignty in every heartbeat.",
        vibe: "Free",
        tags: ["freedom", "self-respect", "sovereignty"],
      },
      {
        text: "I am my own favorite investment. 📈💅\nPouring into myself until my cup overflows into legacy.\nUnstoppable focus in 2026.",
        vibe: "Investment",
        tags: ["investment", "focus", "bio 2026"],
      },
      {
        text: "Alone never meant lonely. It meant unpolluted. 🌿✨\nMy solitude is sacred.\nOnly higher frequencies permitted.",
        vibe: "Solitude",
        tags: ["solitude", "sacred", "peace"],
      },
    ],
  },
  {
    id: "classy-sophisticated",
    title: "Classy & Sophisticated Mindset",
    emoji: "🥂",
    description: "Timeless elegance, graceful demeanor, and classy attitude bio for Instagram girl",
    bios: [
      {
        text: "Classy is the only beauty that never fades with time. 🕊️✨\nSilence is my elegance, intelligence is my charm.\nPriceless in a world obsessed with cheap tags.",
        vibe: "Timeless",
        tags: ["classy", "elegance", "timeless"],
      },
      {
        text: "Elegance is an attitude. Discretion is a superpower. 🤫💎\nSophisticated, strategic, and calm under fire.\nShe attracts by simply being rare.",
        vibe: "Sophisticated",
        tags: ["discretion", "rare", "classy"],
      },
      {
        text: "Luxury mindset with a humble, grateful heart. 🙏🥂\nNever flashy, always undeniable.\nOld soul navigating new world dreams.",
        vibe: "Luxury Mindset",
        tags: ["luxury", "grateful", "old soul"],
      },
      {
        text: "She is the kind of woman poets run out of words trying to describe. ✍️🌹\nGrace in her footsteps, fire in her intellect.\nUnapologetically dignified.",
        vibe: "Poetic Grace",
        tags: ["grace", "dignified", "poetic"],
      },
      {
        text: "Too much of a woman to ever shrink for an insecure room. 🌊💎\nDepth that cannot be measured.\nStandards that cannot be discounted.",
        vibe: "Depth",
        tags: ["depth", "standards", "empowered"],
      },
      {
        text: "A rare vintage in a generation of fast fashion. 🍷✨\nPolite to everyone, close to very few.\nExclusivity is my natural state.",
        vibe: "Rare Vintage",
        tags: ["vintage", "exclusivity", "classy"],
      },
      {
        text: "Classy demeanor · Savage work ethic. 💼🕊️\nI let my refinement confuse those who expect noise.\nWinning with understated grace.",
        vibe: "Refinement",
        tags: ["work-ethic", "refinement", "grace"],
      },
      {
        text: "Her worth was never up for negotiation. ⚖️💎\nCarrying myself like royalty, treating others with empathy.\nDignity above everything.",
        vibe: "Dignity",
        tags: ["worth", "dignity", "empathy"],
      },
    ],
  },
  {
    id: "dark-mysterious",
    title: "Dark Aesthetic & Moonchild Mystery",
    emoji: "🌑",
    description: "Dark aesthetic, enigmatic allure, and gothic-tinged attitude bios for girls",
    bios: [
      {
        text: "Sunshine mixed with a whole category five hurricane. 🌞🌪️\nDark energy, crystal clear intentions.\nA lethal combination of grace & gravity. ⚡",
        vibe: "Hurricane",
        tags: ["dark", "hurricane", "mysterious"],
      },
      {
        text: "Villain in their narrative, hero of my own destiny. 😈📖\nMoon child with thunder trapped in her chest.\nUnapologetic about my shadows.",
        vibe: "Moon Child",
        tags: ["villain", "moon", "shadows"],
      },
      {
        text: "Rose with obsidian thorns — approach with caution. 🌹🗡️\nBeauty that captivates, edges that defend.\nNot all angels crave the light.",
        vibe: "Thorns",
        tags: ["rose", "thorns", "obsidian"],
      },
      {
        text: "Chaos is my playground; self-control is my weapon. 🌪️🎯\nShe walks in darkness so bright minds can see the stars.\nEnigmatic by design.",
        vibe: "Chaos & Control",
        tags: ["chaos", "control", "enigmatic"],
      },
      {
        text: "Beautiful and terrible all at once. 🌹💀\nSilent observer, calculating every next move.\nNever mistake my quietness for absence.",
        vibe: "Calculated",
        tags: ["calculated", "mystery", "silent"],
      },
      {
        text: "Made of celestial fire, mistaken for harmless smoke. 🔥🌑\nI carry invisible wars and still show up victorious.\nUnbreakable gothic soul.",
        vibe: "Celestial Fire",
        tags: ["fire", "warrior", "dark aesthetic"],
      },
      {
        text: "Midnight mind · Velvet heart · Iron backbone. 🖤🌌\nI bloom best when the world is asleep.\nDreaming in monochrome luxury.",
        vibe: "Monochrome",
        tags: ["midnight", "velvet", "iron"],
      },
      {
        text: "Too deep for shallow conversations. 🌊🌑\nIf you can't handle my depths, don't dip your toes in my ocean.\nBoundless mystery.",
        vibe: "Oceanic Depth",
        tags: ["depth", "ocean", "dark"],
      },
    ],
  },
  {
    id: "two-line-punchy",
    title: "2-Line High-Impact Punchy Bios",
    emoji: "⚡",
    description: "2-line attitude bio for Instagram for girl optimized for clean bio formatting",
    bios: [
      {
        text: "🔥 Too wild to ever be domesticated.\n👑 Too genuine to ever be replaced.",
        vibe: "Punchy 2-Line",
        tags: ["2-line", "wild", "genuine"],
      },
      {
        text: "🌸 Soft heart · razor-sharp intellect.\n✨ Still glowing, continually outgrowing.",
        vibe: "Punchy 2-Line",
        tags: ["2-line", "glowing", "outgrowing"],
      },
      {
        text: "💎 Not fragile like a delicate flower.\n💣 Fragile like a ticking bomb — handle with utmost care.",
        vibe: "Punchy 2-Line",
        tags: ["2-line", "fragile", "bomb"],
      },
      {
        text: "👠 Classy, sassy, and slightly bad-assy.\n🖤 Never an option — always the sovereign choice.",
        vibe: "Punchy 2-Line",
        tags: ["2-line", "sassy", "choice"],
      },
      {
        text: "🕊️ Peace lover with zero tolerance for chaos.\n⚡ My silence is the loudest statement you'll get.",
        vibe: "Punchy 2-Line",
        tags: ["2-line", "peace", "statement"],
      },
      {
        text: "💅 Drip on 100, tolerance on zero.\n👑 In my own lane, winning my own race.",
        vibe: "Punchy 2-Line",
        tags: ["2-line", "swag", "lane"],
      },
      {
        text: "🌟 Built from resilience, covered in elegance.\n🚀 Next level unlocked · Bio 2026 loaded.",
        vibe: "Punchy 2-Line",
        tags: ["2-line", "bio 2026", "resilience"],
      },
      {
        text: "🌙 She who dreams in gold, conquers in silence.\n🔑 The key to my life is held by me alone.",
        vibe: "Punchy 2-Line",
        tags: ["2-line", "gold", "solitude"],
      },
    ],
  },
  {
    id: "short-one-line",
    title: "Short 1-Line Savage & Minimalist Bios",
    emoji: "✦",
    description: "Short one-liner attitude bio for Instagram girl ready to copy",
    bios: [
      {
        text: "She's a whole lot. You're simply not ready. 😌✨",
        vibe: "1-Line",
        tags: ["1-line", "short", "bold"],
      },
      {
        text: "Too rare to be replicated, too real to be discounted. 💎",
        vibe: "1-Line",
        tags: ["1-line", "rare", "real"],
      },
      {
        text: "Not your cup of tea? Honey, I'm top-shelf champagne. 🥂",
        vibe: "1-Line",
        tags: ["1-line", "champagne", "classy"],
      },
      {
        text: "Miss understood — and undeniably thriving. 💅✨",
        vibe: "1-Line",
        tags: ["1-line", "thriving", "swag"],
      },
      {
        text: "Plot twist: she was always the main hero. 🎬👑",
        vibe: "1-Line",
        tags: ["1-line", "hero", "queen"],
      },
      {
        text: "Energy? Non-reproducible. Standards? Non-negotiable. 🔐",
        vibe: "1-Line",
        tags: ["1-line", "energy", "standards"],
      },
      {
        text: "Chaos in designer heels. 👠🌪️",
        vibe: "1-Line",
        tags: ["1-line", "designer", "chaos"],
      },
      {
        text: "Feral ambitions wrapped in soft pastel silk. 🌸⚡",
        vibe: "1-Line",
        tags: ["1-line", "silk", "ambition"],
      },
      {
        text: "Born to disrupt, raised to dominate. 🔥",
        vibe: "1-Line",
        tags: ["1-line", "disrupt", "dominate"],
      },
      {
        text: "I said 'no' and made it my favorite superpower. 🚫✨",
        vibe: "1-Line",
        tags: ["1-line", "superpower", "boundaries"],
      },
      {
        text: "My energy does not negotiate with bad vibes. 🧘‍♀️⚡",
        vibe: "1-Line",
        tags: ["1-line", "energy", "zen"],
      },
      {
        text: "Unbothered, moisturized, in my sovereign bag. 🍯💅",
        vibe: "1-Line",
        tags: ["1-line", "bag", "unbothered"],
      },
    ],
  },
  {
    id: "hindi-attitude-shayari",
    title: "Hindi & Hinglish Royal Attitude Shayaris",
    emoji: "🌙",
    description: "Royal Hindi attitude bios, khatarnak girl attitude shayari for Instagram",
    bios: [
      {
        text: "🔥 अकड़ नहीं, आत्मविश्वास है मेरा!\n👑 राजकुमारी हूँ, किसी की मोहताज नहीं।\n💄 Style मेरा, Rules मेरे — जलने वाले जलते रहें। 💅",
        vibe: "Royal Desi",
        tags: ["hindi", "shayari", "attitude"],
        translation:
          "It's not arrogance, it's my confidence! I am a princess, dependent on no one. My style, my rules.",
      },
      {
        text: "🌙 दिल से साफ़, दिमाग से ख़तरनाक!\n🌸 अपनी शर्तों पर जीने का हुनर रखते हैं।\n✨ नज़र झुका कर चलना हमारी फितरत में नहीं। ⚡",
        vibe: "Khatarnak",
        tags: ["hindi", "khatarnak", "swag"],
        translation: "Pure at heart, lethal in mind! We live on our own terms.",
      },
      {
        text: "👑 रानी बनने का शौक नहीं, क्योंकि हम खुद सल्तनत हैं!\n💎 जो हमारी क़दर नहीं करेगा, वो हमारी ज़िंदगी में नहीं रहेगा।\n🔥 Silent Attitude · Royal Entry.",
        vibe: "Sultanat",
        tags: ["hindi", "queen", "royal"],
        translation: "No need to wish to be queen, I am the entire empire myself!",
      },
      {
        text: "💄 बातें मीठी, तेवर तीखे!\n🖤 हम वो हैं जो आईना देखकर खुद पर नाज़ करते हैं।\n🕊️ Meri Life, Mera Rulebook, Zero Drama!",
        vibe: "Tevar",
        tags: ["hinglish", "tevar", "swag"],
        translation: "Sweet words, fierce attitude! We take pride in our true selves.",
      },
      {
        text: "🌸 नाज़ुक हैं पर कमज़ोर नहीं!\n🌪️ तूफ़ान से लड़ने का हौसला रखते हैं।\n👑 Sherni हूँ, शिकार खुद करती हूँ। 🔥",
        vibe: "Sherni",
        tags: ["hindi", "sherni", "brave"],
        translation: "Delicate but not weak! I am a lioness who hunts on her own.",
      },
      {
        text: "✨ अपनी पहचान खुद बनाई है, किसी के नाम की ज़रूरत नहीं।\n💅 Single, Royal, and Totally Unreachable!\n🔥 जलने वालों के लिए मेरा मुस्कुराना ही काफ़ी है।",
        vibe: "Unreachable",
        tags: ["hinglish", "royal", "single"],
        translation:
          "Built my own identity without anyone's name. My smile is enough for the haters.",
      },
      {
        text: "👑 हुकूमत वही करता है जिसका दिलों पर राज हो!\n💎 हमारी अदा पर फ़िदा ज़माना है, पर हम खुद के आशिक हैं।\n✨ Self Love Era on Peak.",
        vibe: "Hukumat",
        tags: ["hindi", "hukumat", "self-love"],
        translation:
          "True rulers rule hearts! The world admires our charm, but we are in love with ourselves.",
      },
      {
        text: "⚡ औक़ात की बात मत कर पगली,\nजितना तेरा वज़न है उससे भारी मेरा Attitude है! 💅🔥\n🖤 Class Apart · Rule Maker.",
        vibe: "Bindaas",
        tags: ["hindi", "bindaas", "attitude"],
        translation: "Don't speak of status; my attitude carries more weight than you can imagine!",
      },
    ],
  },
  {
    id: "font-styled-aesthetic",
    title: "Fancy Font & Symbol Decorated Aesthetic Bios",
    emoji: "✨",
    description:
      "Unicode stylish fonts, aesthetic symbols, and formatted attitude bios for Instagram",
    bios: [
      {
        text: "✦ ᴜɴᴅᴇʀᴇꜱᴛɪᴍᴀᴛᴇᴅ — ᴀʟᴡᴀʏꜱ ✦\n🖤 ɢʟᴏᴡɪɴɢ ɪɴ ꜱɪʟᴇɴᴄᴇ · ꜱʟᴀʏɪɴɢ ɪɴ ᴘᴜʙʟɪᴄ\n✨ ᴍᴀɪɴ ᴄʜᴀʀᴀᴄᴛᴇʀ. ɴᴏ ᴀᴜᴅɪᴛɪᴏɴ ɴᴇᴇᴅᴇᴅ.\n👑 𝟚𝟘𝟚𝟞 ꜱᴏᴠᴇʀᴇɪɢɴ ᴇʀᴀ",
        vibe: "Small Caps Font",
        tags: ["stylish font", "small caps", "symbols"],
      },
      {
        text: "🌸 𝓈𝑜𝒻𝓉 𝑔𝒾𝓇𝓁 𝑒𝓇𝒶 𝓌𝒾𝓉𝒽 𝒶 𝓈𝒶𝓋𝒶𝑔𝑒 𝓂𝒾𝓃𝒹 ✨\n💕 𝓁𝒾𝓋𝒾𝓃𝑔 𝓂𝓎 𝒷𝑒𝓈𝓉 𝓊𝓃𝒷𝑜𝓉𝒽𝑒𝓇𝑒𝒹 𝓁𝒾𝒻𝑒\n🦋 𝒷𝑜𝓇𝓃 𝓉𝑜 𝓈𝒽𝒾𝓃𝑒, 𝓃𝑒𝓋𝑒𝓇 𝓉𝑜 𝓈𝒽𝒶𝒹𝑒\n🕊️ 𝒱𝐼𝒫 𝐸𝓁𝒾𝓉𝑒 𝒫𝓇𝑜𝒻𝒾𝓁𝑒",
        vibe: "Cursive Script",
        tags: ["cursive", "soft girl", "cute instagram bio for girls stylish"],
      },
      {
        text: "👑 🆀🆄🅴🅴🅽 🅾🅵 🅼🆈 🅾🆆🅽 🆆🅾🆁🅻🅳\n💎 𝗦𝗘𝗟𝗙-𝗠𝗔𝗗𝗘 · 𝗦𝗘𝗟𝗙-𝗣𝗔𝗜𝗗 · 𝗦𝗘𝗟𝗙-𝗟𝗢𝗩𝗘𝗗\n🔥 𝗟𝗘𝗩𝗘𝗟 𝗨𝗣 𝗜𝗦 𝗡𝗢𝗡-𝗦𝗧𝗢𝗣\n⚡ 𝟚𝟘𝟚𝟞 𝐕𝐈𝐏 𝐌𝐢𝐧𝐝𝐬𝐞𝐭",
        vibe: "Bold Sans & Squares",
        tags: ["bold", "vip bios", "bio 2026"],
      },
      {
        text: "☾ ᴛʜᴇ ᴍᴏᴏɴ ɪꜱ ᴍʏ ᴡɪᴛɴᴇꜱꜱ ☾\n🌙 ᴅʀᴇᴀᴍɪɴɢ ɪɴ ꜱᴛᴀʀʟɪɢʜᴛ & ꜱɪʟᴠᴇʀ ʟᴜxᴜʀʏ\n💫 ꜱʜᴇ ɪꜱ ʙᴏᴛʜ ɢᴇɴᴛʟᴇ ꜱᴜɴꜱʜɪɴᴇ ᴀɴᴅ ʟᴇᴛʜᴀʟ ꜱᴛᴏʀᴍ\n⚜️ ᴜɴᴛᴏᴜᴄʜᴀʙʟᴇ ᴇɴᴇʀɢʏ",
        vibe: "Aesthetic Moon",
        tags: ["moon", "aesthetic", "dark"],
      },
      {
        text: "🖤 𝔅𝔬𝔯𝔫 𝔱𝔬 ℜ𝔲𝔩𝔢 · 𝔉𝔢𝔞𝔯𝔩𝔢𝔰𝔰 𝔖𝔬𝔲𝔩 🖤\n⚔️ 𝔘𝔫𝔟𝔯𝔢𝔞𝔨𝔞𝔟𝔩𝔢 𝔚𝔦𝔩𝔩𝔭𝔬𝔴𝔢𝔯\n🥀 𝔅𝔢𝔞𝔲𝔱𝔶 𝔴𝔦𝔱𝔥 𝔞 𝔡𝔞𝔫𝔤𝔢𝔯𝔬𝔲𝔰 𝔢𝔡𝔤𝔢\n👑 𝔙ℑ𝔓 𝔖𝔱𝔞𝔱𝔲𝔰 𝟚𝟘𝟚𝟞",
        vibe: "Gothic Fraktur",
        tags: ["gothic", "vip bios", "fraktur"],
      },
      {
        text: "✨ 『 𝐔𝐍𝐀𝐏𝐎𝐋𝐎𝐆𝐄𝐓𝐈𝐂𝐀𝐋𝐋𝐘 𝐌𝐄 』 ✨\n💅 𝘚𝘦𝘳𝘷𝘪𝘯𝘨 𝘭𝘰𝘰𝘬𝘴, 𝘴𝘦𝘤𝘶𝘳𝘪𝘯𝘨 𝘣𝘢𝘨𝘴\n🤍 𝘒𝘪𝘯𝘥 𝘩𝘦𝘢𝘳𝘵 · 𝘍𝘪𝘦𝘳𝘤𝘦 𝘣𝘰𝘶𝘯𝘥𝘢𝘳𝘪𝘦𝘴\n🥂 𝘌𝘭𝘦𝘨𝘢𝘯𝘤𝘦 𝘰𝘯 𝘳𝘦𝘱𝘦𝘢𝘵",
        vibe: "Italic Serif",
        tags: ["italic", "classy", "aesthetic"],
      },
    ],
  },
];

export const attitudeBioTips = [
  {
    icon: "🎯",
    title: "1. Lead with a High-Impact Hook",
    text: "Your first line establishes your authority in under two seconds. Avoid starting with mundane labels or filler greetings. Open immediately with your most magnetic attitude statement — whether that's an unapologetic declaration like 'Queens don't compete. They elevate.' or a sharp one-liner. Punch first, captivate immediately.",
  },
  {
    icon: "📏",
    title: "2. Master Character Budgeting (Under 150)",
    text: "Instagram enforces a strict 150-character limit for bio text. A world-class attitude bio never wastes characters on filler words. Aim for 80 to 135 characters, leaving breathing room so that the layout feels spacious, confident, and clutter-free rather than crammed against the edge.",
  },
  {
    icon: "↵",
    title: "3. Engineer Visual Symmetry with Line Breaks",
    text: "Single unbroken blocks of text cause cognitive fatigue and get skimmed over. Format your bio into 2 to 3 distinct lines using vertical pipes (|), centered bullet dots (·), or clean line breaks. This creates visual rhythm and makes your Instagram profile look professional, intentional, and aesthetically elevated.",
  },
  {
    icon: "✦",
    title: "4. Curate Meaningful Symbols & Emojis",
    text: "Limit yourself to 1–2 high-aesthetic emojis or Unicode symbols per line (such as ✦, 👑, 💎, 🕊️, 🥂, or 🖤). Overloading 6+ random emojis dilutes your attitude and appears immature. Placing symbols at the start or end of lines creates clean bullet markers that anchor your reader's eyes.",
  },
  {
    icon: "🪞",
    title: "5. Align with Your Authentic Persona",
    text: "The most magnetic attitude is rooted in genuine self-worth, not hollow hostility. Whether your vibe is soft-girl cute with an edge, executive boss babe, royal queen, or mysterious dark aesthetic, choose a bio that reflects who you truly are so your Stories, Reels, and DMs align seamlessly.",
  },
  {
    icon: "🔗",
    title: "6. Close with a Purposeful Call-to-Action",
    text: "Elite profiles end with intent. Close your bio with a subtle directive that guides visitors — such as '✨ Collabs: DMs open', '🔐 Exclusive drops below ↓', or a signature motto like 'Sovereign in 2026 👑'. A crisp closing statement gives your profile a polished, complete finish.",
  },
];

export const girlsFaqs = [
  {
    q: "What is the best swag attitude bio for instagram for girl in 2026?",
    a: "The best swag attitude bio for instagram for girl combines undeniable confidence with effortless coolness. Top-performing 2026 bios include: 'Drip check: immaculate. Attitude: non-negotiable. 💧👑 · Too glam to give a damn · Serving unbothered peace' and 'My vibe is designer. My attitude is priceless. 💎💅 · Never available for average conversations.' These bios make an immediate impression because they communicate high self-worth without over-explaining.",
  },
  {
    q: "How do I choose between a cute instagram bio for girls stylish and a hard attitude bio?",
    a: "Finding the perfect balance comes down to your personal archetype. A cute instagram bio for girls stylish blends soft charm with subtle boundaries (e.g., 'Sweet like honey, but don't try to sting 🌸✨ · Gentle heart, boundaries made of steel'). In contrast, a pure attitude bio leads with unyielding swagger (e.g., 'Not a princess awaiting rescue — I own the castle 🏰👑'). Many top creators use the 'Iron Fist in a Velvet Glove' formula: an aesthetically cute first line paired with a sharp, sovereign closing line.",
  },
  {
    q: "What makes VIP bios stand out on an Instagram profile?",
    a: "VIP bios stand out by utilizing minimalist, luxury-inspired formatting, serif or small-caps Unicode fonts, and royal symbols (like 👑, 💎, ⚜️, and ✦). VIP bios avoid internet slang and instead focus on themes of high net-worth mindset, privacy, quiet ambition, and selective access — for example: '👑 VIP Account — Entry by Vibe Only · Building assets in silence · Private life, public success 🥂'.",
  },
  {
    q: "How can I optimize my Instagram profile for bio 2026 trends?",
    a: "For bio 2026 optimization, focus on: 1) A clean 2-line or 3-line layout with ample whitespace; 2) Micro-keyword inclusion (such as your niche, creator tag, or passion) so your profile indexes in Instagram Search; 3) Modern Unicode typography paired with high-contrast monochrome or gold accents; and 4) A unified aesthetic between your profile picture (DP), Story Highlight covers, and bio copy.",
  },
  {
    q: "Can I use custom fonts in my Instagram bio without getting formatting glitches?",
    a: "Yes! Modern smartphones (iOS and Android) support standardized Unicode characters such as mathematical bold, italic script, gothic fraktur, and small capitals. To ensure 100% compatibility without blank boxes or question mark errors, use our built-in Font Generator and avoid obscure non-standard symbols. Test your bio on both mobile and desktop to confirm clean rendering.",
  },
  {
    q: "What are the best short 1-line attitude bios for girls?",
    a: "The best 1-line attitude bios deliver maximum punch in minimal characters: 'She's a whole lot. You're simply not ready. 😌✨', 'Too rare to be replicated, too real to be discounted. 💎', 'Chaos in designer heels. 👠🌪️', and 'Not your cup of tea? Honey, I'm top-shelf champagne. 🥂'. These one-liners are perfect if you prefer a clean, minimalist profile aesthetic.",
  },
  {
    q: "How do Hindi and Hinglish attitude bios perform on Instagram?",
    a: "Hindi and Hinglish attitude bios perform exceptionally well, generating huge engagement across India and the global South Asian diaspora. Lines like '🔥 अकड़ नहीं, आत्मविश्वास है मेरा · राजकुमारी हूँ, किसी की मोहताज नहीं 👑' or 'Meri Life, Mere Rules, Zero Drama 💅' carry deep cultural charisma, royal sentiment, and relatable swag that connects emotionally with audiences.",
  },
  {
    q: "How often should I update my Instagram bio?",
    a: "We recommend updating your bio every 2 to 3 months or whenever you enter a new personal era, hit a major life milestone, or rebrand your content aesthetic. Keeping your bio fresh shows active profile management and keeps recurring profile visitors engaged with your evolving vibe.",
  },
];

export const relatedPages: RelatedPage[] = [
  {
    href: "/bios/swag-attitude-bio-for-instagram-for-girl",
    title: "Swag Attitude Bio for Girls",
    emoji: "💅",
    description: "500+ savage, stylish & queen energy swag bios",
  },
  {
    href: "/bios/instagram-bio-for-girls",
    title: "Instagram Bio for Girls (All Vibes)",
    emoji: "🌸",
    description: "450+ cute, aesthetic, VIP & Hindi bios for girls",
  },
  {
    href: "/bios/instagram-stylish-bio",
    title: "Instagram Stylish Bio",
    emoji: "✨",
    description: "500+ stylish bios with custom font generator",
  },
  {
    href: "/bios/instagram-bio-for-boys-attitude",
    title: "Attitude Bio for Boys",
    emoji: "⚡",
    description: "Best swag, king & savage attitude bios for boys",
  },
];

export const pageMetadata = {
  title: "Swag Attitude Bio for Instagram for Girl – 500+ Queen, VIP & Savage Ideas 2026",
  description:
    "Find the best swag attitude bio for instagram for girl in 2026. Copy 500+ queen energy, savage, cute instagram bio for girls stylish & VIP bios for your Instagram profile.",
  keywords: [
    "swag attitude bio for instagram for girl",
    "attitude bio for instagram for girl",
    "bio for instagram for girls attitude",
    "instagram bio for girls attitude",
    "cute instagram bio for girls stylish",
    "vip bios",
    "instagram profile",
    "finding the perfect",
    "bio 2026",
    "queen attitude bio for instagram for girls",
    "savage attitude bio for instagram girl",
    "stylish bio for instagram girl",
  ],
  canonical: "https://www.biosstyle.com/bios/instagram-bio-for-girls-attitude",
  lastModified: "2026-08-22",
};

const categoryAccentMap: Record<string, AccentColor> = {
  "queen-energy": "pink",
  "swag-girls": "mixed",
  "vip-bios": "amber",
  "cute-stylish": "cyan",
  "savage-girls": "purple",
  "independent-unbothered": "emerald",
  "classy-sophisticated": "amber",
  "dark-mysterious": "purple",
  "two-line-punchy": "pink",
  "short-one-line": "mixed",
  "hindi-attitude-shayari": "pink",
  "font-styled-aesthetic": "purple",
};

const categories: ContentCategory[] = girlsAttitudeBioCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.bios.map((bio, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: bio.text,
    category: cat.id,
    vibe: bio.vibe,
    tags: bio.tags,
    translation: bio.translation,
    language: cat.id === "hindi-attitude-shayari" ? "Hindi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "550+ Ready-to-Copy Bios · Updated for Bio 2026",
    titlePrimary: "Swag Attitude Bio",
    titleSecondary: "for Instagram Girl",
    subheading:
      "Upgrade your Instagram profile with 550+ curated swag attitude bios for girls — queen energy, savage comebacks, cute instagram bio for girls stylish, VIP bios, and Hindi shayaris copy-paste ready.",
    stats: [
      { value: "550+", label: "Attitude Bios" },
      { value: "12", label: "Curated Styles" },
      { value: "1-Click", label: "Instant Copy" },
      { value: "2026", label: "Trending Layouts" },
    ],
  },
  categories,
  tips: attitudeBioTips.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.text,
  })),
  faqs: girlsFaqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: relatedPages.map((r) => ({
    href: r.href,
    title: r.title,
    emoji: r.emoji,
    description: r.description,
  })),
  seoIntro: {
    title: "Mastering the Ultimate Swag Attitude Bio for Instagram for Girl",
    paragraphs: [
      "Your Instagram profile is the digital front door to your personal brand. In 2026, finding the perfect swag attitude bio for instagram for girl is no longer just about copying a generic quote — it is about declaring your sovereign identity, setting unapologetic boundaries, and captivating every visitor within the first three seconds.",
      "Whether you are looking for cute instagram bio for girls stylish aesthetics, elite VIP bios that project luxury and self-made success, or razor-sharp savage one-liners, this master collection offers over 550+ verified, copy-paste ready bios crafted to elevate your Instagram presence.",
    ],
  },
  contentType: "bio",
  accentColor: "pink",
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
    name: "Swag Attitude Bio for Instagram for Girl",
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
  mainEntity: girlsFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
