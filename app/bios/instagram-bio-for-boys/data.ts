export const heroContent = {
  badge: "540+ Cool, Stylish & Attitude Bios · Updated 2026",
  heading: "Instagram Bio for Boys",
  subheading:
    "The most complete collection of stylish, attitude-packed, and impressive Instagram bios for boys — copy, paste, dominate.",
  stats: [
    { value: "540+", label: "Unique Bios" },
    { value: "15+", label: "Categories" },
    { value: "2026", label: "Fresh & Updated" },
  ],
};

export type BioCategory = {
  id: string;
  title: string; // used in H2/H3      — keyword-rich
  description: string; // 1-2 lines for intro text — keyword placement
  emoji: string;
  accent: "pink" | "purple" | "cyan" | "mixed" | "amber" | "emerald";
  bios: BioEntry[];
};

export type BioEntry = {
  id: string;
  text: string;
  tags: string[];
  lang?: "en" | "hi" | "pa" | "mr" | "gu";
  emoji?: boolean;
};

export const attitudeBios: BioCategory = {
  id: "attitude",
  title: "Attitude & VIP Bios for Boys",
  emoji: "👑",
  accent: "amber",
  description: "Best Attitude & VIP Bios for Boys curated for modern profiles.",
  bios: [
    {
      id: "att-01",
      text: "👑 King of my own sovereign world\nnot everyone can afford my vibe! ⚡\nRoyal Bengal Stride 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-02",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated Mindset ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-03",
      text: "⚡ Underestimate me at your own risk\nprice tag high, standards higher! 💎\nPure Elite Class 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-04",
      text: "🔥 Born savage, raised legendary\nI don't follow footsteps, I leave trails! 🐾\nBoss Mode Always 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-05",
      text: "💎 High standards, zero compromises\nrespect is commanded, never begged! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-06",
      text: "⚔️ Cross my path only if prepared\nfriendly until provoked! 🔥\nSavage Energy 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-07",
      text: "👑 Too focused on my empire to notice critics\nresults make all the noise! ⚡\nUnshakable Crown 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-08",
      text: "🦁 Lion doesn't lose sleep over sheep\nrunning my kingdom my way! 👑\nSovereign Spirit 🚩",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-09",
      text: "⚡ Built from pressure, hardened into steel\nyou can't break what lives in fire! 🔥\nInvincible Soul ⚔️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-10",
      text: "🔥 Polite smile, ruthless execution\nmoving in silence until victory is won! 🦁\nSilent Predator ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-11",
      text: "👑 Master of my destiny, captain of my fate\nno room for common excuses! 💎\nHigh Value Boy 🌟",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-12",
      text: "⚔️ My loyalty is expensive, don't expect it cheap\nreal recognize real! 🔥\nHonor Above All 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-13",
      text: "⚡ Living without a script, winning without doubt\noriginal edition, never a copy! 🦁\nOne of One 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-14",
      text: "🔥 Don't test the patience of a calm warrior\nlightning strikes without a warning! ⚡\nDangerous Stillness ⚔️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-15",
      text: "👑 King energy with street intelligence\nplaying chess while they play checkers! ♟️\nMastermind Move 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-16",
      text: "🦁 Lone wolf wandering through concrete jungles\nfearless because I started from zero! 👑\nUnstoppable Drive 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-17",
      text: "💎 Class is permanent, hype fades away\ntaste of vintage, ambition of modern kings! ⚡\nTimeless Heritage 🏛️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-18",
      text: "⚔️ I don't compete; I dominate my lane\nyesterday's me was already formidable! 🔥\nLeague of My Own 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-19",
      text: "🔥 Keep your distance if energy doesn't match\nstrictly premium vibes allowed! ⚡\nSelective Circle 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-20",
      text: "👑 Crown heavy, head held higher\nstanding tall when the storm hits hardest! 🦁\nUnyielding Pride 🚩",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-21",
      text: "⚡ Words are cheap, show me the receipts\nresults are my only resume! 🔥\nProof Over Promises 💼",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-22",
      text: "🦁 Walking into every room like I belong\nquiet confidence beats loud arrogance! 👑\nRegal Presence 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-23",
      text: "🔥 Forged in struggle, polished by ambition\nfalling seven times, standing eight! ⚡\nResilient Beast ⚔️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-24",
      text: "👑 Not here to fit in, here to conquer\nmy playground, my terms, my rules! 🦁\nAbsolute Ruler 🌟",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-25",
      text: "⚔️ Forgive quickly, but forget nothing\nsecond chances are earned in blood! 🔥\nIron Memory ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-26",
      text: "💎 Rare breed in a world of clones\ncrafted for historic achievements! 👑\nMasterpiece in Motion 🏛️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-27",
      text: "⚡ Controlled temper, lethal focus\ncalmer than the sea, deadlier than lightning! 🦁\nStorm Architect 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-28",
      text: "🔥 My attitude is a reflection of your worth\ndon't blame the mirror you look into! ⚔️\nCold Truth 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-29",
      text: "👑 Self-made from the ground floor up\nnever took a shortcut, never took a handout! 🦁\nUndisputed Heir 🌟",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-30",
      text: "🦁 Born to stand tall, built to outlast\na king is crowned in the wilderness! 👑\nWilderness King 🚩",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-31",
      text: "⚡ High altitude thinking, grounded boots\neagles don't fly with pigeons! 🔥\nPeak Dominion 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-32",
      text: "🔥 You know my name, not my story\nkeep guessing while I keep winning! 🦁\nMysterious Power ⚔️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-33",
      text: "👑 Clean conscience, heavy hands, sharp brain\nchoosing battles that rewrite history! ⚡\nStrategic Emperor 🏛️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-34",
      text: "⚔️ When duty calls, I answer without hesitation\ndiscipline over temporary mood! 🔥\nIron Soldier 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-35",
      text: "💎 Luxury is a state of mind, power is a habit\nliving strictly on my sovereign terms! ⚡\nPenthouse Perspective 🌟",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-36",
      text: "🦁 Undefeated inside my own arena\ncritics bark from outside the cage! 👑\nArena Master 🚩",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-37",
      text: "🔥 Zero apologies for prioritizing greatness\nwhat drains my energy gets cut off! ⚔️\nRuthless Boundary ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-38",
      text: "👑 Royalty is character, not a pedigree\nacting like a monarch to reign like one! 🦁\nTrue Nobility 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-39",
      text: "⚡ Turn wounds into wisdom, scars into armor\nnothing can pierce an iron soul! 🔥\nBattle Hardened ⚔️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-40",
      text: "🦁 Silent moves, thunderous conclusions\nnever reveal your cards before the fold! 👑\nPoker Face King 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-41",
      text: "🔥 I don't beg for seats, I build the table\narchitect of my own sovereign fortune! ⚡\nTable Builder 🌟",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-42",
      text: "👑 Evolving daily, apologizing to no one\nthe upgrade was strictly personal! 🦁\nNext Level Boy 🚩",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-43",
      text: "⚔️ My handshake is a contract, my word is gold\nold school honor in modern times! 🔥\nGolden Word 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-44",
      text: "💎 Dangerously calm, relentlessly focused\nthe sniper takes his time before the strike! ⚡\nSniper Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-45",
      text: "🦁 Respect everyone, fear nobody on earth\nbowing only to the almighty! 👑\nFearless Devotion 🚩",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-46",
      text: "🔥 Out of sight, ahead of the curve\noperating in darkness, conquering in light! ⚔️\nShadow Monarch ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-47",
      text: "👑 Too proud to bend, too tough to break\ncarved out of sheer willpower! 🦁\nGranite Will 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-48",
      text: "⚡ A man without vision is already dead\neyes locked on the summit forever! 🔥\nVisionary King 🌟",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-49",
      text: "🦁 Brotherhood over fake crowds\nfour quarters beat a hundred pennies! 👑\nLoyal Pack 🚩",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-50",
      text: "🔥 I don't look back; the horizon ahead is brighter\nyesterday is dead, today is mine! ⚔️\nForward March ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-51",
      text: "👑 My aura speaks before I say a syllable\npresence that commands the entire room! 🦁\nCommanding Stride 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-52",
      text: "⚔️ Never let them see you sweat or shake\nice in my veins, fire in my heart! 🔥\nIce & Fire 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-53",
      text: "💎 Elite thoughts, bespoke reality\ndon't measure my ocean with your cup! ⚡\nOceanic Mind 🏛️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-54",
      text: "🦁 Tough times produce dangerous men\nI am the storm they failed to predict! 👑\nUnpredicted Force 🚩",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-55",
      text: "🔥 Value yourself before asking the world to\nmy self-worth is non-negotiable! ⚔️\nNon Negotiable 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-56",
      text: "👑 Crowned with conviction, shielded by dignity\nwalking tall into every battlefield! 🦁\nDignified Monarch 🌟",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-57",
      text: "⚡ Gamble on myself every single round\nfull confidence in my own execution! 🔥\nSelf Made Wager 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-58",
      text: "🦁 The prototype that broke the mould\nnever compare me to the average! 👑\nUnmatched Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-59",
      text: "🔥 Live with fire, walk with honor, strike with poise\nthe world steps aside for genuine force! ⚔️\nSupreme Stride ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-60",
      text: "👑 Master of the craft, commander of destiny\nthis is my reign, welcome to the show! 🦁\nRoyal Finale 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
  ],
};

export const stylishBios: BioCategory = {
  id: "stylish",
  title: "Instagram Bio for Boys Stylish Font",
  emoji: "✨",
  accent: "purple",
  description: "Best Instagram Bio for Boys Stylish Font curated for modern profiles.",
  bios: [
    {
      id: "sty-01",
      text: "★彡[ 𝓥.𝓘.𝓟 𝓑𝓸𝔂 ]彡★\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n💎 Unicode Class",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-02",
      text: "♛ 𝕶𝖎𝖓𝖌 𝖔𝖋 𝖒𝖞 𝖔𝖜𝖓 𝖜𝖔𝖗𝖑𝖉 ♛\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n⚡ Aesthetic Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-03",
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ʀᴇꜱᴜʟᴛꜱ 🔥\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-04",
      text: "꧁༺ ₦ł₲Ⱨ₮ ⱤłĐɆⱤ ༻꧂\nᴄᴀʟᴍ ᴇʏᴇꜱ • ᴅᴀɴɢᴇʀᴏᴜꜱ ᴍɪɴᴅ ⚔️\n🖤 Dark Vibe",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-05",
      text: "★ 𝓤𝓷𝓼𝓽𝓸𝓹𝓹𝓪𝓫𝓵𝓮 𝓢𝓹𝓲𝓻𝓲𝓽 ★\nꜱᴛᴀɴᴅɪɴɢ ᴛᴀʟʟ ᴀʟᴡᴀʏꜱ 🦁\n👑 Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-06",
      text: "⚔️ 𝕭𝖔𝖗𝖓 𝖙𝖔 𝕽𝖚𝖑𝖊 ⚔️\nᴜɴᴅᴇꜰᴇᴀᴛᴇᴅ • ᴜɴʙᴏᴛʜᴇʀᴇᴅ ⚡\n💎 Boss Text",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-07",
      text: "❖ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ❖\nᴄʟᴀꜱꜱ ɪꜱ ᴘᴇʀᴍᴀɴᴇɴᴛ 👑\n✨ Elite Aesthetic",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-08",
      text: "『 𝕾𝖎𝖑𝖊𝖓𝖙 𝕶𝖎𝖑𝖑𝖊𝖗 』\nᴀᴄᴛɪᴏɴꜱ ꜱᴘᴇᴀᴋ ʟᴏᴜᴅᴇꜱᴛ 🦁\n🔥 Savage Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-09",
      text: "✦ 𝒢𝑒𝓃𝓉𝓁𝑒𝓂𝒶𝓃 ✦\nᴘᴜʀᴇ ʜᴏɴᴏʀ • ᴢᴇʀᴏ ᴇxᴄᴜꜱᴇꜱ 💎\n🏛️ Bespoke Text",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-10",
      text: "★彡[ 𝕭𝖔𝖘𝖘 𝕸𝖎𝖓𝖉𝖘𝖊𝖙 ]彡★\nɢʀɪɴᴅɪɴɢ ɪɴ ᴛʜᴇ ꜱʜᴀᴅᴏᴡꜱ ⚡\n🚀 Empire Builder",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-11",
      text: "♛ 𝓣𝓱𝓮 𝓒𝓱𝓸𝓼𝓮𝓷 𝓞𝓷𝓮 ♛\nᴏɴᴇ ᴏꜰ ᴏɴᴇ • ɴᴇᴠᴇʀ ᴀ ᴄᴏᴘʏ 🌟\n💎 Unique Style",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-12",
      text: "꧁༺ 𝕱𝖊𝖆𝖗𝖑𝖊𝖘𝖘 ༻꧂\nᴄᴏɴQᴜᴇʀɪɴɢ ᴇᴠᴇʀʏ ꜱᴛᴏʀᴍ ⚔️\n🔥 Iron Will",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-13",
      text: "✦ 𝓥.𝓘.𝓟 𝓛𝓲𝓯𝓮𝓼𝓽𝔂𝓵𝓮 ✦\nʜɪɢʜ ꜱᴛᴀɴᴅᴀʀᴅꜱ ᴏɴʟʏ 👑\n✨ Penthouse Vibe",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-14",
      text: "★ 𝕿𝖍𝖊 𝕬𝖑𝖕𝖍𝖆 ★\nʟᴇᴀᴅɪɴɢ ᴡɪᴛʜᴏᴜᴛ ꜰᴇᴀʀ 🦁\n⚡ Dominant Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-15",
      text: "❖ 𝓢𝓾𝓹𝓻𝓮𝓶𝓮 𝓚𝓲𝓷𝓰 ❖\nᴄʀᴏᴡɴ ᴘᴏʟɪꜱʜᴇᴅ ᴅᴀɪʟʏ 👑\n💎 Golden Text",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-16",
      text: "『 𝕯𝖆𝖗𝖐 𝕶𝖓𝖎𝖌𝖍𝖙 』\nᴘʀᴏᴛᴇᴄᴛɪɴɢ ᴍʏ ᴘᴇᴀᴄᴇ 🖤\n⚔️ Midnight Soul",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-17",
      text: "★彡[ 𝓤𝓷𝓽𝓸𝓾𝓬𝓱𝓪𝓫𝓵𝓮 ]彡★\nʙᴇʏᴏɴᴅ ʏᴏᴜʀ ʀᴇᴀᴄʜ ⚡\n🔥 High Altitude",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-18",
      text: "♛ 𝕷𝖔𝖓𝖊 𝖂𝖔𝖑𝖋 ♛\nʜᴜɴᴛɪɴɢ ɪɴ ꜱᴏʟɪᴛᴜᴅᴇ 🦁\n❄️ Frost Aura",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-19",
      text: "✦ 𝓒𝓱𝓪𝓶𝓹𝓲𝓸𝓷 ✦\nʙᴜɪʟᴛ ꜰʀᴏᴍ ꜱᴄʀᴀᴛᴄʜ 🏆\n💪 Unstoppable",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-20",
      text: "꧁༺ 𝕽𝖔𝖞𝖆𝖑 𝕰𝖓𝖊𝖗𝖌𝖞 ༻꧂\nᴍʏ ᴠɪʙᴇ ɪꜱ ᴇxᴘᴇɴꜱɪᴠᴇ 💎\n👑 Crown Aesthetic",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-21",
      text: "★ 𝓣𝓱𝓮 𝓜𝓪𝓿𝓮𝓻𝓲𝓬𝓴 ★\nʀᴇᴡʀɪᴛɪɴɢ ᴀʟʟ ᴛʜᴇ ʀᴜʟᴇꜱ 🚀\n⚡ Electric Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-22",
      text: "❖ 𝕲𝖔𝖑𝖉𝖊𝖓 𝕭𝖔𝖞 ❖\nꜱʜɪɴɪɴɢ ᴛʜʀᴏᴜɢʜ ᴛʜᴇ ᴅᴀʀᴋ 🌟\n✨ Solar Radiance",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-23",
      text: "『 𝓘𝓻𝓸𝓷 𝓗𝓮𝓪𝓻𝓽 』\nᴜɴʙʀᴇᴀᴋᴀʙʟᴇ ʀᴇꜱᴏʟᴠᴇ ⚔️\n🔥 Forged in Fire",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-24",
      text: "✦ 𝕭𝖑𝖆𝖈𝖐 𝕯𝖎𝖆𝖒𝖔𝖓𝖉 ✦\nʀᴀʀᴇ • ᴘʀᴇᴄɪᴏᴜꜱ • ᴛᴏᴜɢʜ 💎\n🏛️ Bespoke Soul",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-25",
      text: "★彡[ 𝓒𝓪𝓵𝓶 𝓢𝓽𝓸𝓻𝓶 ]彡★\nQᴜɪᴇᴛ ʙᴇꜰᴏʀᴇ ᴛʜᴇ ꜱᴛʀɪᴋᴇ ⚡\n🌊 Deep Ocean",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-26",
      text: "♛ 𝕿𝖍𝖊 𝕻𝖍𝖔𝖊𝖓𝖎𝖝 ♛\nʀɪꜱɪɴɢ ꜰʀᴏᴍ ᴛʜᴇ ᴀꜱʜᴇꜱ 🔥\n🌟 Eternal Rise",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-27",
      text: "꧁༺ 𝓥𝓲𝓼𝓲𝓸𝓷𝓪𝓻𝔂 ༻꧂\nꜱᴇᴇɪɴɢ ᴡʜᴀᴛ ᴏᴛʜᴇʀꜱ ᴍɪꜱꜱ 👁️\n🚀 Future Bound",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-28",
      text: "✦ 𝕻𝖚𝖗𝖊 𝕾𝖆𝖛𝖆𝖌𝖊 ✦\nᴢᴇʀᴏ ꜰᴀᴋᴇ ꜱᴍɪʟᴇꜱ 🦁\n⚔️ Cold Precision",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-29",
      text: "★ 𝓚𝓲𝓷𝓰 𝓜𝓲𝓷𝓭𝓼𝓮𝓽 ★\nꜱᴏᴠᴇʀᴇɪɢɴ ᴅᴇᴄɪꜱɪᴏɴꜱ 👑\n💎 Imperial Text",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-30",
      text: "❖ 𝕿𝖍𝖊 𝕸𝖆𝖘𝖙𝖊𝖗 ❖\nᴍᴀꜱᴛᴇʀɪɴɢ ᴍʏ ᴏᴡɴ ꜰᴀᴛᴇ ⚡\n✨ Elite Mastery",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-31",
      text: "『 𝓤𝓷ꜰ𝓲𝓵𝓽𝓮𝓻𝓮𝓭 』\nᴛᴀᴋᴇ ᴍᴇ ᴀꜱ ɪ ᴀᴍ 🔥\n🖤 Raw Reality",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-32",
      text: "✦ 𝕷𝖊𝖌𝖊𝖓𝖉 ✦\nᴡʀɪᴛɪɴɢ ʜɪꜱᴛᴏʀʏ ᴛᴏᴅᴀʏ 📜\n👑 Timeless Mark",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-33",
      text: "★彡[ 𝓓𝓮𝓼𝓽𝓲𝓷𝔂 ]彡★\nᴄʜᴀꜱɪɴɢ ɢʀᴇᴀᴛɴᴇꜱꜱ ᴅᴀɪʟʏ 🚀\n💎 Stellar Glow",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-34",
      text: "♛ 𝕭𝖔𝖗𝖓 𝕷𝖊𝖆𝖉𝖊𝖗 ♛\nɴᴇᴠᴇʀ ꜰᴏʟʟᴏᴡɪɴɢ ᴛʜᴇ ᴘᴀᴄᴋ 🦁\n🚩 Royal Stride",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-35",
      text: "꧁༺ 𝓢𝓽𝓮𝓪𝓵𝓽𝓱 ༻꧂\nᴍᴏᴠɪɴɢ ᴜɴᴅᴇᴛᴇᴄᴛᴇᴅ ⚡\n⚔️ Shadow Blade",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-36",
      text: "✦ 𝕿𝖍𝖊 𝕲𝖊𝖓𝖎𝖚𝖘 ✦\nᴛʜɪɴᴋɪɴɢ ᴛᴇɴ ꜱᴛᴇᴘꜱ ᴀʜᴇᴀᴅ ♟️\n🧠 Master Strategy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-37",
      text: "★ 𝓥𝓮𝓵𝓿𝓮𝓽 𝓚𝓲𝓷𝓰 ★\nꜱᴏꜰᴛ ᴍᴀɴɴᴇʀꜱ • ɪʀᴏɴ ɢʀɪᴘ 💎\n🏛️ High Society",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-38",
      text: "❖ 𝕯𝖊𝖆𝖉𝖑𝖞 𝕮𝖆𝖑𝖒 ❖\nꜱᴛɪʟʟ ᴡᴀᴛᴇʀꜱ ʀᴜɴ ᴅᴇᴇᴘ 🌊\n⚡ Thunder Hidden",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-39",
      text: "『 𝓡𝓮𝓫𝓮𝓵 𝓢𝓸𝓾𝓵 』\nʙᴏᴜɴᴅ ʙʏ ɴᴏ ᴄʜᴀɪɴꜱ 🦅\n🔥 Pure Freedom",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-40",
      text: "✦ 𝕿𝖍𝖊 𝕺𝖗𝖎𝖌𝖎𝖓𝖆𝖑 ✦\nʏᴏᴜ ᴄᴀɴɴᴏᴛ ᴄᴏᴘʏ ᴛʜɪꜱ 🌟\n💎 Custom Made",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-41",
      text: "★彡[ 𝓘𝓷𝓿𝓲𝓬𝓽𝓾𝓼 ]彡★\nᴜɴᴄᴏɴQᴜᴇʀᴀʙʟᴇ ꜱᴘɪʀɪᴛ ⚔️\n👑 Iron Armor",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-42",
      text: "♛ 𝕲𝖔𝖑𝖉𝖊𝖓 𝕰𝖗𝖆 ♛\nᴍʏ ᴛɪᴍᴇ ʜᴀꜱ ᴀʀʀɪᴠᴇᴅ ⚡\n✨ Golden Hour",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-43",
      text: "꧁༺ 𝓝𝓸𝓬𝓽𝓾𝓻𝓷𝓪𝓵 ༻꧂\nᴡᴏʀᴋɪɴɢ ᴡʜɪʟᴇ ʏᴏᴜ ꜱʟᴇᴇᴘ 🌙\n🚀 5 AM Hustle",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-44",
      text: "✦ 𝕿𝖍𝖊 𝕬𝖗𝖈𝖍𝖎𝖙𝖊𝖈𝖙 ✦\nʙᴜɪʟᴅɪɴɢ ᴍʏ ᴇᴍᴘɪʀᴇ 🏛️\n💼 Blue Chip Life",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-45",
      text: "★ 𝓕𝓲𝓮𝓻𝓬𝓮 𝓛𝓲𝓸𝓷 ★\nᴛᴇʀʀɪᴛᴏʀʏ ᴘʀᴏᴛᴇᴄᴛᴇᴅ 🦁\n🚩 Sacred Ground",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-46",
      text: "❖ 𝕾𝖙𝖆𝖗 𝕭𝖔𝖞 ❖\nꜱʜɪɴɪɴɢ ɪɴ ᴍʏ ᴏᴡɴ ʟᴀɴᴇ 🌟\n💎 Cosmic Glow",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-47",
      text: "『 𝓤𝓷𝓫𝓻𝓸𝓴𝓮𝓷 』\nʀᴇꜱɪʟɪᴇɴᴛ ᴛʜʀᴏᴜɢʜ ꜰɪʀᴇ 🔥\n⚔️ Steel Heart",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-48",
      text: "✦ 𝕿𝖍𝖊 𝕻𝖗𝖎𝖓𝖈𝖊 ✦\nʜᴇɪʀ ᴛᴏ ɢʀᴇᴀᴛɴᴇꜱꜱ 👑\n✨ Royal Heritage",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-49",
      text: "★彡[ 𝓥𝓲𝓬𝓽𝓸𝓻𝔂 ]彡★\nᴡɪɴɴɪɴɢ ɪꜱ ᴍʏ ᴏɴʟʏ ʜᴀʙɪᴛ 🏆\n⚡ Gold Standard",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-50",
      text: "♛ 𝕭𝖑𝖆𝖈𝖐 𝕻𝖊𝖆𝖗𝖑 ♛\nʀᴀʀᴇ ᴀɴᴅ ᴜɴᴛᴀᴍᴇᴅ 🌊\n💎 Deep Ocean Vibe",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-51",
      text: "꧁༺ 𝓡𝓮𝓵𝓮𝓷𝓽𝓵𝓮𝓼𝓼 ༻꧂\nɴᴇᴠᴇʀ ꜱᴛᴏᴘᴘɪɴɢ ᴛʜᴇ ᴄʟɪᴍʙ 🧗\n🚀 Peak Summit",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-52",
      text: "✦ 𝕿𝖍𝖊 𝕰𝖒𝖕𝖊𝖗𝖔𝖗 ✦\nᴅᴏᴍɪɴɪᴏɴ ᴏᴠᴇʀ ᴍʏ ᴍɪɴᴅ 🏛️\n👑 Crown Master",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-53",
      text: "★ 𝓢𝓪𝓿𝓪𝓰𝓮 𝓚𝓲𝓷𝓰 ★\nᴜɴᴀᴘᴏʟᴏɢᴇᴛɪᴄ ꜱᴡᴀɢɢᴇʀ 🦁\n🔥 Boss Energy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-54",
      text: "❖ 𝕴𝖓𝖋𝖎𝖓𝖎𝖙𝖊 ❖\nʟɪᴍɪᴛʟᴇꜱꜱ ᴘᴏᴛᴇɴᴛɪᴀʟ 🌌\n✨ Eternal Star",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-55",
      text: "『 𝓣𝓻𝓾𝓮 𝓗𝓸𝓷𝓸𝓻 』\nᴍʏ ᴡᴏʀᴅ ɪꜱ ᴜɴʙʀᴇᴀᴋᴀʙʟᴇ 🤝\n💎 Pure Gold",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-56",
      text: "✦ 𝕿𝖍𝖊 𝖂𝖆𝖗𝖗𝖎𝖔𝖗 ✦\nꜰɪɢʜᴛɪɴɢ ꜰᴏʀ ᴍʏ ᴅʀᴇᴀᴍꜱ ⚔️\n⚡ Battle Ready",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-57",
      text: "★彡[ 𝓢𝓸𝓿𝓮𝓻𝓮𝓲𝓰𝓷 ]彡★\nʀᴜʟɪɴɢ ᴍʏ ᴏᴡɴ ꜱᴘᴀᴄᴇ 👑\n🚩 Independent",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-58",
      text: "♛ 𝕿𝖍𝖊 𝕲𝖚𝖆𝖗𝖉𝖎𝖆𝖓 ♛\nᴘʀᴏᴛᴇᴄᴛɪɴɢ ᴍʏ ᴄɪʀᴄʟᴇ 🛡️\n🦁 Lion Heart",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-59",
      text: "꧁༺ 𝓤𝓵𝓽𝓲𝓶𝓪𝓽𝓮 ༻꧂\nᴛʜᴇ ʜɪɢʜᴇꜱᴛ ʟᴇᴠᴇʟ ᴏꜰ ᴄʟᴀꜱꜱ 💎\n✨ Sovereign Aura",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-60",
      text: "✦ 𝕿𝖍𝖊 𝕰𝖓𝖉𝖌𝖆𝖒𝖊 ✦\nᴠɪᴄᴛᴏʀʏ ɪꜱ ɪɴᴇᴠɪᴛᴀʙʟᴇ 🏆\n👑 Final Reign",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
  ],
};

export const twoLineBios: BioCategory = {
  id: "twoLine",
  title: "2 Line Bio for Boys",
  emoji: "⚡",
  accent: "cyan",
  description: "Best 2 Line Bio for Boys curated for modern profiles.",
  bios: [
    {
      id: "two-01",
      text: "👑 King of my own sovereign world.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-02",
      text: "⚡ Don't judge my path until you walk it.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-03",
      text: "🦁 I don't follow trends, I set them.\n👑 Standing tall through every single storm.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-04",
      text: "🔥 Silence is my loudest attitude.\n⚡ Calmer than the sea, deadlier than lightning.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-05",
      text: "⚔️ Underestimate me at your own peril.\n👑 Undefeated inside my personal arena.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-06",
      text: "👑 My circle is small because value matters.\n🔥 Respect is earned, never begged.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-07",
      text: "⚡ I play the game strictly by my rules.\n🦁 Born to lead, never to follow.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-08",
      text: "🔥 Controlled temper with a sharp mind.\n⚡ Moving in silence until checkmate.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-09",
      text: "👑 Crown heavy, but my head held higher.\n🦁 Unshakable posture in every crisis.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-10",
      text: "⚔️ Forgive quickly, but never forget.\n🔥 Second chances are earned, not granted.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-11",
      text: "👑 Born to stand out, never to blend in.\n⚡ Master of my craft, commander of destiny.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-12",
      text: "🦁 Speak less than you know, have more than you show.\n🔥 Power is felt, never advertised.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-13",
      text: "⚡ I don't have an attitude issue; I have standards.\n👑 Not everyone is invited to my table.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-14",
      text: "🔥 A gentleman in public, a warrior in battle.\n⚔️ Loyalty in veins, fire in soul.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-15",
      text: "👑 Fly with eagles or stay on the ground.\n🦁 Alone or with an army, stride never shakes.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-16",
      text: "⚡ Too busy building an empire to hate.\n🔥 Winning in quiet while critics talk.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-17",
      text: "🦁 Lion doesn't lose sleep over opinions of sheep.\n👑 My trajectory is already locked.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-18",
      text: "⚔️ Cross my line only if prepared for impact.\n🔥 Polite until given a reason not to be.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-19",
      text: "👑 I don't chase, I attract.\n⚡ What is meant for me never passes by.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-20",
      text: "🔥 Calm eyes, disciplined heart, deadly focus.\n🦁 Don't mistake patience for weakness.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-21",
      text: "⚡ Built from broken pieces into a fortress.\n👑 Scars prove where I conquered.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-22",
      text: "🦁 Self-made, unfiltered, and unapologetic.\n🔥 Real recognize real every time.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-23",
      text: "👑 Not arrogant, just aware of my worth.\n⚡ Price is high because authenticity is rare.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-24",
      text: "⚔️ Fear is a choice; I chose courage.\n🔥 Walking through valleys without doubt.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-25",
      text: "🔥 Polite smile, ruthless execution.\n🦁 Touch the fire, expect the burn.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-26",
      text: "⚡ Only competing with yesterday's mirror.\n👑 Constantly evolving into a formidable man.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-27",
      text: "👑 Keep distance if energy doesn't align.\n🔥 Zero room for counterfeit handshakes.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-28",
      text: "🦁 Walk like you own the earth.\n⚡ Absolute certainty in every single footstep.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-29",
      text: "⚔️ Silence before strike, honor after victory.\n👑 True champions never boast about swords.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-30",
      text: "🔥 My vibe isn't for everyone, and that's fine.\n⚡ Rare by nature, elite by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-31",
      text: "👑 Scars into stars, wounds into wisdom.\n🦁 Rising every time they bet on my fall.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-32",
      text: "⚡ Didn't come this far to only come this far.\n🔥 Best chapter is being authored right now.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-33",
      text: "🦁 Eyes on summit, boots on solid rock.\n👑 Unshakable foundation, limitless ambition.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-34",
      text: "⚔️ Zero apologies for putting growth first.\n🔥 If it drains my energy, it's cut.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-35",
      text: "👑 Confidence is silent, insecurities scream.\n⚡ The highest bidder can't buy my honor.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-36",
      text: "🔥 Keep moves private, results obvious.\n🦁 You know my alias, not my struggle.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-37",
      text: "⚡ Don't test the calm of a focused man.\n👑 Anger is a weapon I choose when to draw.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-38",
      text: "🦁 Throw stones, I'll build a palace.\n🔥 Every doubt adds fuel to inner drive.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-39",
      text: "👑 Living unscripted, winning without debate.\n⚡ Unpredictable moves, permanent results.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-40",
      text: "⚔️ Expensive loyalty, don't expect it cheap.\n🔥 Straightforward truth over comforting lies.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-41",
      text: "🔥 No sugarcoating, no backstabbing, just facts.\n🦁 Take me as I am or keep walking.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-42",
      text: "⚡ Built with grit, seasoned with experience.\n👑 Success tastes sweeter when self-earned.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-43",
      text: "👑 Standing in storms and calling it sunshine.\n🦁 Chaos is where I feel most focused.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-44",
      text: "⚔️ Clean conscience, heavy hands, sharp brain.\n🔥 Choosing battles that rewrite history.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-45",
      text: "🔥 I don't seek validation from observers.\n⚡ The mirror is my only true judge.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-46",
      text: "🦁 High standards filter out wrong crowds.\n👑 Peace of mind over public popularity.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-47",
      text: "👑 Never fold, never yield, never surrender.\n⚡ Hard times forged me, good times reward me.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-48",
      text: "⚔️ Fight only battles worth winning.\n🔥 Preserving energy for historic milestones.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-49",
      text: "🔥 Underestimate my stillness at your peril.\n🦁 The marksman waits for the right breath.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-50",
      text: "⚡ Small circle, massive loyalty.\n👑 Four quarters beat a hundred pennies.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-51",
      text: "👑 Self-respect is the crown never removed.\n🔥 Dignity over applause, always.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-52",
      text: "🦁 Writing my rules, editing as I grow.\n⚡ Stubbornly obsessed with my vision.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-53",
      text: "⚔️ Laugh at my dreams, pay for my time later.\n🔥 The comeback is louder than setback.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-54",
      text: "🔥 Not here to impress, here to evolve.\n👑 If inspired, join; if not, goodbye.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-55",
      text: "⚡ Unbreakable focus, unstoppable rhythm.\n🦁 Step aside or prepare to get passed.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-56",
      text: "👑 Royalty is mindset, not ancestry.\n🔥 Carry yourself like royalty to reign.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-57",
      text: "⚔️ Never let them see you shake or sweat.\n⚡ Stone-cold composure in every crisis.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-58",
      text: "🔥 I am the danger they forgot to mention.\n🦁 Quietly formidable, effortlessly sharp.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-59",
      text: "⚡ Don't beg for seats when you build tables.\n👑 Architect of my sovereign destiny.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-60",
      text: "👑 Live with fire, walk with honor, strike true.\n🦁 The universe bows to authentic force.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
  ],
};

export const swagBios: BioCategory = {
  id: "swag",
  title: "Swag & Drip Bios for Boys",
  emoji: "🕶️",
  accent: "mixed",
  description: "Best Swag & Drip Bios for Boys curated for modern profiles.",
  bios: [
    {
      id: "swa-01",
      text: "🕶️ Sneakerhead with supreme drip\ncool, calm, and collected! 🌊\nStreet Vibe 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-02",
      text: "👟 Streetwear aesthetic, executive mindset\nmaking waves wherever I step! 🌊\nUrban Cool 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-03",
      text: "🔥 Too cold to care, too fly to notice\ndrip so clean it speaks for itself! ❄️\nFresh Drop 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-04",
      text: "🕶️ Fresh kicks, fresh vision, zero drama\nstepping out with unmatched swagger! 👟\nDrip Season 🌊",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-05",
      text: "🌊 Riding my own wave, never copying the tide\nswag on point from head to toe! 🕶️\nWave Maker 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-06",
      text: "👟 Walking like I own the boulevard\nmaking heads turn without saying a word! 🌊\nStreet Royalty 👑",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-07",
      text: "🔥 Ice in my veins, heat in my step\ncleanest silhouette in the room! ❄️\nUrban Legend 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-08",
      text: "🕶️ Vintage leather, modern swagger\nclassic taste with street-smart instincts! 👟\nTimeless Cool 🌊",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-09",
      text: "👟 Oversized hoodie, oversized ambition\nliving life on my personal runway! 🚀\nHigh Fashion Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-10",
      text: "🌊 Unbothered, moisturized, and thriving\ndrip is an attitude, not a price tag! 💎\nEffortless Swag 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-11",
      text: "🕶️ Black shades hiding multi-million plans\nsmiling at the hustle, loving the drip! 💼\nShades On 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-12",
      text: "👟 Streetwear connoisseur, midnight creator\nstitching my dreams into luxury fabric! 🧵\nDesigner Mindset 🌊",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-13",
      text: "🔥 Stay fly or stay home\nconfidence tailored to supreme perfection! 🕶️\nFly Boy 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-14",
      text: "🕶️ Low-key moves, high-key impact\nstyle so sharp it cuts through the noise! 👟\nSharp Silhouette 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-15",
      text: "🌊 Smooth operator in a chaotic town\nstaying fresh while making heavy moves! 🕶️\nSmooth Operator 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-16",
      text: "👟 Kicks clean enough to eat off\npresence bold enough to command respect! 👑\nSneaker King 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-17",
      text: "🔥 Neon lights, midnight rides, heavy bass\nswag that leaves a lasting impression! 🕶️\nNight Vibe 🌃",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-18",
      text: "🕶️ Don't study my style, you can't replicate it\none of one, strictly custom-made! 💎\nBespoke Swag 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-19",
      text: "👟 Walking through life in limited edition\nrare colorway, unmatched aura! 🌊\nLimited Drop 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-20",
      text: "🌊 Cool breeze on a summer rooftop\nsipping iced cold brew while charting wins! 🕶️\nRooftop Chills 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-21",
      text: "🕶️ Minimal drip, maximum charisma\nthe jacket is vintage, the swagger is eternal! 👟\nVintage Cool 👑",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-22",
      text: "👟 Street poetry walking on two sneakers\nrhythm in my stride, ambition in my eye! 🌊\nUrban Poet 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-23",
      text: "🔥 Dressed like success, smelling like victory\nyou can't buy this level of poise! 🕶️\nPriceless Aura 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-24",
      text: "🕶️ Hood up, headphones on, world on mute\nbuilding an empire in silent swagger! 🎧\nZone In 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-25",
      text: "🌊 Drifting through the city with electric calm\nsunset colors reflecting off my sunglasses! 🕶️\nNeon Sunset 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-26",
      text: "👟 Retro vibes, futuristic aspirations\nalways three steps ahead of the trend! 🚀\nTrendsetter 👑",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-27",
      text: "🔥 Cold stares, warm heart, supreme swag\nnot everyone deserves VIP entry! 🕶️\nExclusive Access 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-28",
      text: "🕶️ Tailored streetwear, effortless charm\nmaking simplicity look like high luxury! 👟\nMinimal Drip 🌊",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-29",
      text: "👟 Stepping out with swagger and substance\nstyle without intellect is just clothes! 🧠\nSmart Swag 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-30",
      text: "🌊 Smooth like jazz, dangerous like rock\nplaying the soundtrack to my own life! 🕶️\nSonic Swag 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-31",
      text: "🕶️ Polarized lenses, focused mindset\nblocking out glare, catching all opportunities! 👟\nLaser Focused 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-32",
      text: "👟 Fresh pair of retros, timeless swagger\nwalking on sunshine and heavy ambition! 🌊\nRetro Classic 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-33",
      text: "🔥 Swag is what you carry inside\nclothes just introduce who you already are! 🕶️\nPure Presence 👑",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-34",
      text: "🕶️ Monochromatic aesthetic, colorful thoughts\nblack on black with a silver chain! 👟\nMonochrome Swag 🖤",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-35",
      text: "🌊 Ice on my wrist, fire in my stride\nbalancing extremes with effortless balance! 🕶️\nBalanced Ice 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-36",
      text: "👟 Sidewalks are my runway, city is my playground\nleaving sneaker prints across history! 🚀\nCity Explorer 👑",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-37",
      text: "🔥 Supreme posture, relaxed cadence\nnever rushing, always arriving right on time! 🕶️\nPerfect Timing 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-38",
      text: "🕶️ Sunglasses indoors because my future is bright\nquiet confidence beats loud bling! 👟\nBright Future 🌊",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-39",
      text: "👟 Stepping up the game one fit at a time\ncurating my appearance like fine art! 🎨\nArt in Motion 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-40",
      text: "🌊 Drip that commands attention without screaming\nunderstated supremacy in every thread! 🕶️\nUnderstated Drip 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-41",
      text: "🕶️ Fast lane living with a steady hand\nstreet-smart gentleman rewriting the codes! 👟\nStreet Gent 👑",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-42",
      text: "👟 Vintage denim, modern posture, fearless soul\nold school flavor that never expires! 🌊\nDenim Classic 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-43",
      text: "🔥 Sharp cuts, clean fades, lethal aura\nlooking sharp is just my baseline! 🕶️\nClean Cut 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-44",
      text: "🕶️ City nights, glowing neon, midnight drip\nlost in the music, found in the groove! 👟\nMidnight Groove 🌃",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-45",
      text: "🌊 Swimming in fresh energy every single morning\ndrip so natural it feels like breathing! 🕶️\nNatural Flow 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-46",
      text: "👟 Sneaker box tower reaching for the ceiling\ncollecting grails and closing major deals! 💼\nGrail Collector 👑",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-47",
      text: "🔥 You can copy the clothes, not the swagger\nauthenticity is my rarest luxury! 🕶️\nAuthentic Swagger 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-48",
      text: "🕶️ Dark shades, heavy rings, quiet demeanor\na mystery wrapped in bespoke cotton! 👟\nMystery Man 🌊",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-49",
      text: "👟 Street royalty walking among the crowd\nstaying grounded while head is in clouds! 🚀\nGrounded Star 👑",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-50",
      text: "🌊 Smooth moves, calculated decisions, ice cold drip\nnever flustered, always tailored! 🕶️\nTailored Calm 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-51",
      text: "🕶️ High contrast, high impact, high frequency\nstepping into every room with authority! 👟\nHigh Frequency 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-52",
      text: "👟 Kicks laced tight, ambition tied tighter\nrunning toward greatness without slowing! 🌊\nLaced Up 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-53",
      text: "🔥 Cool aesthetic backed by iron work ethic\npretty fits mean nothing without heavy sweat! 🕶️\nSweat & Swag 👑",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-54",
      text: "🕶️ Sunglasses down, eye on the prize\nswag is the reward of inner freedom! 👟\nFree Spirit 🌊",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-55",
      text: "🌊 Ocean breeze and city lights\naesthetic boy living his best era! 🕶️\nBest Era 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-56",
      text: "👟 Stacking sneakers and stacking capital\nstreet hustle turned into high finance! 💼\nFinance & Drip 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-57",
      text: "🔥 Crisp white tee, clean kicks, golden aura\nperfection in pure minimalism! 🕶️\nWhite Tee Classic 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-58",
      text: "🕶️ Unrivaled drip, unbothered attitude\nwalking through life like the credits are rolling! 👟\nMovie Life 🎬",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-59",
      text: "👟 Retro sneakers, forward trajectory\nthe golden standard of modern streetwear! 🌊\nStreet Standard 👑",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-60",
      text: "🔥 Peak swag, sovereign mindset, legendary stride\nthis is how an icon walks! 🕶️\nIconic Stride 🌟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
  ],
};

export const motivationalBios: BioCategory = {
  id: "motivational",
  title: "Motivational & Hustle Bios for Boys",
  emoji: "🚀",
  accent: "emerald",
  description: "Best Motivational & Hustle Bios for Boys curated for modern profiles.",
  bios: [
    {
      id: "mot-01",
      text: "🚀 Grind in silence, celebrate in luxury\nno handouts, earned every single inch! 🏋️\nIron Mindset 💪",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-02",
      text: "📈 Discipline beats motivation every time\nrelentless work ethic, zero complaints! 💪\nGrind Mode ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-03",
      text: "💼 Making moves in the dark, shining in daylight\ncompounding effort until success is inevitable! 📈\nSilent Ambition 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-04",
      text: "⚡ 5 AM alarms and million-dollar dreams\nsacrificing comfort today for freedom tomorrow! 🌅\nEarly Riser 💼",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-05",
      text: "🧠 Educate mind, train body, multiply assets\nthe holy trinity of complete self-mastery! 🏋️\nTriad of Growth ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-06",
      text: "🏆 Built from ground zero with raw grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-07",
      text: "🚀 Don't announce goals, announce finished results\nexecution beats talk every single round! 💼\nResults Driven 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-08",
      text: "📈 Turning setbacks into fuel for historic comebacks\nquitting is for everyone else, not me! ⚡\nUnstoppable Drive 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-09",
      text: "💼 Busy building an empire my family inherits\ngenerational wealth strictly in the making! 👑\nLegacy Builder 🏛️",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-10",
      text: "⚡ Sleep is temporary, regret is forever\nputting in the 10,000 hours of pure mastery! ⏳\nMaster of Craft 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-11",
      text: "🧠 Clear vision, zero excuses, maximum output\ndoing what they won't, to achieve what they can't! 💼\nPeak Performance 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-12",
      text: "📈 Work like broke, invest like wealthy\ndiscipline is choosing future over now! 💰\nSmart Capital ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-13",
      text: "🚀 Hustle until idols become business partners\nrespect the steep climb, trust the process! 🏔️\nSummit Bound 👑",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-14",
      text: "💼 Less talking, more invoicing and shipping\nquiet progress is the most lethal progress! 📈\nStealth Execution 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-15",
      text: "⚡ Plant seeds in shadows, harvest under sun\ngrowth happens when nobody is watching you! 🌾\nSilent Growth 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-16",
      text: "🧠 No safety nets, no plan B, just resolve\nburn the boats and conquer the island! 🏝️\nAll In 💼",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-17",
      text: "📈 Master of schedule, owner of my time\nfreedom is bought with discipline and sweat! ⏳\nTime Freedom ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-18",
      text: "🚀 Every failure taught lessons colleges couldn't\nresilience is my highest yielding stock! 📈\nResilient Investor 💎",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-19",
      text: "💼 Saturday night grind over temporary hype\nlaying bricks while the world parties! 🧱\nEmpire Foundation 👑",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-20",
      text: "⚡ Your network is your net worth; pick wisely\nsurrounding myself with killers and visionaries! 🧠\nElite Circle 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-21",
      text: "📈 Market pays for value, not for tears\nstop wishing, start calculating, start shipping! 💼\nValue Engine 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-22",
      text: "🚀 Stay low-key, stack chips, stay dangerous\nloud flexes are for empty bank accounts! 🤫\nQuiet Wealth 💎",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-23",
      text: "💼 Consistency is the superpower nobody copies\nshowing up especially on days I hate it! 🏋️\nIron Consistency ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-24",
      text: "⚡ From ground zero to the highest penthouse\nwriting a story history has to remember! 📜\nHistoric Rise 👑",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-25",
      text: "🧠 Train mind to see opportunity in crisis\nadversity is cheap tuition for greatness! 💡\nCrisis Proof 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-26",
      text: "📈 Every sunrise is a new contract with future\noutworking yesterday's highest limits! 🌅\nLimit Breaker 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-27",
      text: "🚀 Cashflow is king, but mindset is emperor\ncontrolling inputs, multiplying all outputs! 👑\nEmperor Mind 💼",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-28",
      text: "💼 Don't count the hours, make hours count\npassion without stamina is wishful thinking! ⏳\nStamina King ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-29",
      text: "⚡ Long-term vision destroys short-term traps\na marathon runner in a world of sprinters! 🏃\nLong Game 🧠",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-30",
      text: "🧠 Fall down seven times, expand business eight\nthe grind never lied to an honest man! 📈\nHonest Grind 💎",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-31",
      text: "📈 Trade your excuses for revenue streams\nexcuses don't pay bills, execution does! 💼\nRevenue Focused 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-32",
      text: "🚀 Specialize until the world pays top dollar\nmastery of one skill opens every door! 🗝️\nSupreme Leverage 👑",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-33",
      text: "💼 In love with the struggle and the summit\nthe journey makes the destination taste sweet! 🏔️\nJourney Loving ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-34",
      text: "⚡ Chasing mastery, not superficial validation\nwhen excellence is standard, wealth follows! 🏆\nExcellence First 🧠",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-35",
      text: "🧠 Building systems that generate cash while asleep\ntrue wealth is waking up when you want! 🛌\nSystem Wealth 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-36",
      text: "📈 High output, low maintenance, zero drama\npeak efficiency is my everyday lifestyle! ⚡\nLean Machine 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-37",
      text: "🚀 Outwork everyone in the room, then change rooms\nleveling up requires leaving comfort zones! 🚪\nNext Room 💼",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-38",
      text: "💼 Be so good they can't afford to ignore you\ncraftsmanship over cheap surface marketing! 🔨\nMaster Craftsman 👑",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-39",
      text: "⚡ Vision clear, hands calloused, spirit tough\nan architect designing his own fortune! 🏛️\nFortune Architect 💎",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-40",
      text: "🧠 Compounding interest is the eighth wonder\nsave less than made, invest all kept! 📈\nCompound King 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-41",
      text: "📈 Don't fear starting small, fear staying small\nevery giant was once a crazy startup! 🌱\nSeed to Giant 💼",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-42",
      text: "🚀 Mind over mood every single morning\ndoing the hard work before checking phone! 📱\nMind Over Mood ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-43",
      text: "💼 Speed and accuracy win the modern game\nwhile they debate, I already shipped! 🚢\nFast Shipping 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-44",
      text: "⚡ Hungry wolf climbs mountains faster than full one\nkeeping the fire blazing after every win! 🐺\nHungry Climber 👑",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-45",
      text: "🧠 Turn pain into profit, doubts into drive\nbest revenge is massive, quiet success! 📈\nSilent Revenge 💎",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-46",
      text: "📈 Comfort zone is where potential goes to die\nstepping into friction to trigger expansion! ⚡\nFriction Growth 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-47",
      text: "🚀 Calculating risks, executing bold bets\nscared money never makes history books! 🎲\nBold Bets 💼",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-48",
      text: "💼 Daily habits determine annual dividends\nreading fifty pages, lifting heavy, closing deals! 📚\nDaily Rituals 👑",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-49",
      text: "⚡ Work ethic that makes raw talent look lazy\nfirst to arrive, last to leave the desk! 💼\nRelentless Work 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-50",
      text: "🧠 Forward motion, no matter how steep\nbuilding bridges where others see chasms! 🌉\nBridge Builder 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-51",
      text: "📈 Underdog to undisputed champion\nthe documentary will inspire millions! 🎥\nChampion Arc 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-52",
      text: "🚀 Solve high-value problems, never worry for cash\nservice to many leads directly to greatness! 🌍\nProblem Solver 💼",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-53",
      text: "💼 Clean money, sound sleep, strong foundation\nnever trade dignity for a quick dollar! 🛌\nClean Capital ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-54",
      text: "⚡ Attacking each day with ferocious grit\nblessings follow relentless dedication! 🌅\nGrit & Grace 🧠",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-55",
      text: "🧠 Learn, unlearn, relearn, and dominate\nadaptability is the ultimate competitive moat! 🏰\nAdaptable Mind 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-56",
      text: "📈 Time is the only non-refundable asset\nstop scrolling reels, start building equity! ⏳\nEquity Builder 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-57",
      text: "🚀 Do hard things early, live easy later\nthe math of disciplined living never lies! 🧮\nLife Math 💼",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-58",
      text: "💼 Always obsessed with the final outcome\nstaying hungry long after the meal is won! 🍽️\nForever Hungry 👑",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-59",
      text: "⚡ Blueprint is in my own two hands\ndesigning an extraordinary reality daily! 📐\nReality Designer 💎",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-60",
      text: "👑 Legacy etched in steel and discipline\nmaster of my own financial universe! 🚀\nFinancial Sovereign 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
  ],
};

export const hindiBios: BioCategory = {
  id: "hindi",
  title: "Hindi & Desi Swag Bios for Boys",
  emoji: "🚩",
  accent: "pink",
  description: "Best Hindi & Desi Swag Bios for Boys curated for modern profiles.",
  bios: [
    {
      id: "hin-01",
      text: "👑 अपनी मर्जी के मालिक हैं जनाब\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Boy 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-02",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-03",
      text: "🚩 तेवर हमारे खानदानी हैं, किसी के मोहताज नहीं\nसिर उठा के चले हैं, सिर उठा के चलेंगे! 👑\nKhandani Tevar 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-04",
      text: "⚡ नाम भले ही छोटा हो लेकिन पहचान अपने दम पर है\nहमारी कामयाबी ही दुश्मनों का काल है! 👑\nApna Dum 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-05",
      text: "🔥 जलने वाले जलते रहें हमारा क्या जाता है\nजो हमारे उसूलों को तोड़ेगा, वो टूटेगा! ⚔️\nAsul Ke Pakke 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-06",
      text: "👑 वक्त आने पर जवाब ऐसा देंगे कि इतिहास याद रखेगा\nयारों के लिए जान, दुश्मनों के लिए काल! 🔥\nKaal For Enemies 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-07",
      text: "🦁 खामोशी को हमारी कमजोरी मत समझना\nशेर जब चुप होता है तो शिकार बड़ा होता है! 🚩\nShant Sher 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-08",
      text: "🚩 संस्कार हमें झुकना सिखाते हैं, कायरों के आगे नहीं\nअकड़ हमारी रगों में दौड़ती है! ⚡\nDesi Swag 🇮🇳",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-09",
      text: "🔥 बाप के सामने अय्याशी नहीं और हमारे सामने बदमाशी नहीं\nसीधा हिसाब, नो बकवास! 🦁\nSeedha Hisab ⚔️",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-10",
      text: "👑 पहचान ऐसी बनाओ कि जहां खड़े हो महफिल सज जाए\nअपनी धुन में मस्त रहने वाले मुसाफिर! ⚡\nMahfil King 💎",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-11",
      text: "⚔️ सुन बेटा, बराबरी हमारी तू क्या करेगा\nतेरी औकात से बड़ा तो हमारा नाम है! 🔥\nAukaat Se Bada 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-12",
      text: "🦁 जंगल में शेर और शहर में हमारा नाम\nदोनों का खौफ बराबर रहता है! 👑\nBarabar Khauf 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-13",
      text: "🚩 जो सुधर जाए वो हम नहीं\nऔर जो हमें सुधार दे उसमें इतना दम नहीं! ⚡\nSudhre Hue Nahi 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-14",
      text: "🔥 हम वो नहीं जो किस्मत पर रोते हैं\nहम वो हैं जो अपनी किस्मत खुद लिखते हैं! 👑\nKismat Ke Baap 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-15",
      text: "⚡ बात जब औकात की आती है तो मुकाम दिखा देते हैं\nअकेले चलने का हुनर सीख लिया है! 🔥\nAkela Kafi ⚔️",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-16",
      text: "👑 दिल में रहम और दिमाग में तूफान रखते हैं\nतेवर भी हम अपने खानदानी रखते हैं! 🦁\nDil Me Reham 💎",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-17",
      text: "🦁 शेर का शिकार और हमारा दीदार\nहर किसी की किस्मत में नहीं होता! 👑\nKismat Wala 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-18",
      text: "🚩 जिस दिन हमने अपना असली रूप दिखाया\nउस दिन तुम्हारा पूरा इतिहास बदल जाएगा! ⚡\nItihas Badlega 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-19",
      text: "🔥 खौफ तो आवारा कुत्तों का होता है\nशेर की तो सिर्फ आहट ही काफी होती है! 🦁\nAahat Hi Kafi 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-20",
      text: "👑 इज्जत दोगे तो इज्जत पाओगे\nअकड़ दिखाओगे तो उखाड़ दिए जाओगे! ⚔️\nIzzat Se Jio ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-21",
      text: "⚡ हमारी शख्सियत का अंदाजा इसी से लगा लो\nसलाम वो भी करते हैं जो देखना नहीं चाहते! 🔥\nBada Rutba 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-22",
      text: "🦁 चुपचाप अपना काम करते हैं\nक्योंकि दहाड़ से ज्यादा वार खतरनाक होता है! 👑\nKhatarnak Vaar 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-23",
      text: "🚩 मिट्टी की पकड़ मजबूत होती है जनाब\nसंगमरमर पर तो अक्सर पैर फिसलते हैं! ⚡\nMitti Se Jude 💎",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-24",
      text: "🔥 वक्त बदलेगा, दौर बदलेगा\nपर हमारा रुतबा कभी नहीं बदलेगा! 🦁\nRutba Amar 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-25",
      text: "👑 न किसी से कोई बैर है, पर जिसने छेड़ा उसकी खैर नहीं\nखेल जब हम शुरू करते हैं तो खत्म भी हम ही करते हैं! ⚔️\nKhel Khatam ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-26",
      text: "⚡ खेल ताश का हो या जिंदगी का\nइक्का जब निकलता है तो खेल खत्म हो जाता है! 🔥\nIkka King 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-27",
      text: "🦁 हमसे उलझने से पहले सोच लेना\nक्योंकि हमारा कोई दूसरा वार नहीं होता! 👑\nEk Hi Vaar 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-28",
      text: "🚩 उसूलों पर आंच आए तो टकराना जरूरी है\nअगर जिंदा हो तो जिंदा नजर आना जरूरी है! ⚡\nZinda Dili 💎",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-29",
      text: "🔥 मेरी औकात मेरे फैसलों से है, किसी की खैरात से नहीं\nबुरे हैं तो बुरे ही सही, दोगले तो नहीं! 🦁\nNo Dogla ⚔️",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-30",
      text: "👑 दिल बड़ा है और तेवर कड़े हैं\nदुश्मनों के होश उड़ाने को हम अकेले ही बड़े हैं! ⚡\nAkela Yoddha 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-31",
      text: "🦁 जो उड़ने का शौक रखते हैं वो गिरने का खौफ नहीं पालते\nहमारी खामोशी हमारा सब्र है, और सब्र दुश्मनों की कब्र है! 🚩\nSabr Ki Qabr 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-32",
      text: "🚩 हम वो आग हैं जो बुझाई नहीं जा सकती\nहम वो तूफान हैं जो रोका नहीं जा सकता! ⚡\nAag Aur Toofan 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-33",
      text: "🔥 अपनी नजरों में अच्छे हैं, दुनिया का ठेका नहीं लिया\nजीत की आदत है और हार हमें स्वीकार नहीं! 👑\nNo Theka 💎",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-34",
      text: "👑 जहां कद्र न हो वहां रुकना नहीं\nऔर जहां स्वाभिमान खोए वहां झुकना नहीं! ⚔️\nSwabhiman First 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-35",
      text: "⚡ बाप के पैसे पर उड़ने वाले परिंदे नहीं\nअपने बाजुओं के दम पर आसमान छूते हैं! 🔥\nApne Baju 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-36",
      text: "🦁 जलने वालों की तादाद बढ़ रही है\nइसका मतलब हमारा मुकाम और ऊंचा हो रहा है! 👑\nOoncha Mukaam ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-37",
      text: "🚩 मतलबी लोगों से दूरी भली\nक्योंकि अपनी महफिल में सच्चे यार ही जमते हैं! 💎\nSachhe Yaar 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-38",
      text: "🔥 चेहरे पर मुस्कान और सीने में आग\nयही है हमारी असली पहचान का राज! ⚔️\nAsli Pehchan 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-39",
      text: "👑 किसी के आगे झुकना संस्कारों में नहीं\nशौक से नहीं, अपनी अकड़ से जाने जाते हैं! ⚡\nShauk Nahi Akad 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-40",
      text: "⚡ हमें समझने के लिए दिल चाहिए\nदिमाग लगाओगे तो पागल हो जाओगे! 🔥\nDil Se Samjho 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-41",
      text: "🦁 हम तो अपनी कहानी खुद लिखते हैं\nकिसी के किरदार के मोहताज नहीं! 👑\nApni Kahani 💎",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-42",
      text: "🚩 जो दिल में है वही जुबान पर है\nइसलिए शायद हम कईयों को चुभते हैं! ⚡\nKhari Baat ⚔️",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-43",
      text: "🔥 दुश्मनी में यमराज और दोस्ती में भगवान हैं\nक्योंकि हम समझौते की जिंदगी नहीं जीते! 🦁\nNo Samjhauta 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-44",
      text: "👑 अपनी चाल में मस्त रहते हैं\nकुत्तों के भौंकने से शेर रास्ता नहीं बदलते! ⚡\nSher Ki Chaal 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-45",
      text: "⚡ जिंदगी अपनी शर्तों पर जीते हैं\nक्योंकि तूफान आने से पहले सन्नाटा ही होता है! 🔥\nApni Shartein 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-46",
      text: "🦁 खामोशी से अपनी सल्तनत बना रहे हैं\nजब तख्त सजेगा तो शोर पूरी दुनिया सुनेगी! 👑\nTakht Sajega 💎",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-47",
      text: "🚩 हमारे रास्ते भले ही कठिन हों\nपर हमारी मंजिल हमेशा शाही होती है! ⚡\nShahi Manzil ⚔️",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-48",
      text: "🔥 सिर पर कफ़न बांध के चलते हैं\nमौत भी सलाम ठोक के गुजरती है! 🦁\nBeparwah Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-49",
      text: "👑 शौक बड़े हैं तो मेहनत भी तगड़ी है\nकिस्मत भी हमारी जिद के आगे अड़ी है! ⚡\nZiddi Boy 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-50",
      text: "⚔️ बात औकात की मत कर पगले\nतेरी पूरी सल्तनत से महंगी हमारी मुस्कान है! 🔥\nMehengi Muskan 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-51",
      text: "🦁 शेर भूखा रह सकता है पर घास नहीं खाता\nगरीब हो सकते हैं पर उसूल नहीं बेचते! 👑\nAsul Amar 💎",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-52",
      text: "🚩 दोस्ती निभाई तो जान दे देंगे\nऔर दगाबाजी की तो कब्र भी नसीब नहीं होगी! ⚡\nDagabaaz Door ⚔️",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-53",
      text: "🔥 राजा की तरह जीना हमारा शौक है\nऔर दुश्मनों को धूल चटाना हमारा कर्तव्य! 🦁\nRaja Ki Zindagi 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-54",
      text: "👑 आंखों में अंगारे और जिगर में दम\nकिसी के आगे नहीं झुकेंगे हम! ⚡\nJigar Me Dum 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-55",
      text: "⚡ रास्ते खुद बनाते हैं हम\nकिसी के पीछे चलना फितरत में नहीं! 🔥\nApna Rasta 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-56",
      text: "🦁 तमाशा न बना मेरी खामोशी का\nजिस दिन भड़केंगे उस दिन राख भी नहीं मिलेगी! 👑\nKhamosh Toofan 💎",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-57",
      text: "🚩 अपने दम पर उड़ना सीखो\nदूसरों के कंधों पर तो सिर्फ जनाजे उठते हैं! ⚡\nApne Dum Par ⚔️",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-58",
      text: "🔥 दुनिया की भीड़ से अलग हैं हम\nअपने उसूलों के खुद ही जज हैं हम! 🦁\nAlag Andaaz 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-59",
      text: "👑 जिंदगी खेलती भी उसी के साथ है जो खिलाड़ी बेहतरीन होता है\nजीतेंगे हम ही, ये हमारा वादा है! ⚡\nBehtareen Khiladi 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
    {
      id: "hin-60",
      text: "⚡ शान से जीना और शान से मरना\nयही हमारे खानदान की रीत है! 🦁\nShaan Se Jio 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
      lang: "hi",
    },
  ],
};

export const simpleBios: BioCategory = {
  id: "simple",
  title: "Simple & Minimalist Bios for Boys",
  emoji: "🤍",
  accent: "purple",
  description: "Best Simple & Minimalist Bios for Boys curated for modern profiles.",
  bios: [
    {
      id: "sim-01",
      text: "🤍 Just a boy with big aspirations\npeace over drama, always! 🕊️\nQuiet Life ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-02",
      text: "☕ Coffee, coding, and peaceful vibes\nkindness is my strongest virtue! 🌿\nPeaceful Vibe ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-03",
      text: "🌿 Simple soul living in a noisy generation\nunbothered by superficial hype! 🤍\nMinimal Boy 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-04",
      text: "✨ Observing quietly, speaking gently\nfinding beauty in small ordinary things! ☕\nQuiet Mind 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-05",
      text: "🤍 Soft heart, strong boundaries\nchoosing serenity over arguments every day! 🕊️\nGentle Heart ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-06",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-07",
      text: "☕ Books, acoustic melodies, and silence\nhappy within my own private space! 🤍\nPrivate Peace 📖",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-08",
      text: "🌿 Breathing in calm, exhaling expectations\nslow living in a fast world! 🕊️\nSlow Pace ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-09",
      text: "✨ Living simply so others may simply live\nzero clutter, infinite peace! ☕\nLess is More 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-10",
      text: "🤍 Early morning runs, cold showers, deep thoughts\nmastering the art of being content! 🏃\nSimple Rituals 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-11",
      text: "🌱 A quiet walk under open skies\nno filters needed for authentic peace! 🕊️\nOpen Skies ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-12",
      text: "☕ Black coffee and honest conversations\nquality of moments over quantity! 🤍\nHonest Moments 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-13",
      text: "✨ Unfiltered life, genuine smiles\navoiding the spotlight, enjoying the glow! 🕊️\nGentle Light ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-14",
      text: "🤍 Walking gently upon the earth\nno loud statements, just true presence! 🌿\nGentle Footsteps ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-15",
      text: "🌿 Finding comfort in grey skies and rain\nsolitude is where my soul breathes! 🌧️\nRain & Tea 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-16",
      text: "✨ Grateful heart, contented soul\nrich in moments that money can't touch! 🕊️\nInner Wealth ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-17",
      text: "🤍 Mind at ease, spirit untangled\npeace is my highest ambition! 🌿\nPeace Above All ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-18",
      text: "🌱 Water your own garden first\ncalmness is my everyday superpower! 🕊️\nGarden of Mind 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-19",
      text: "☕ Warm sweater, cold night, good book\ncozy lifestyle in an uncozy era! 📚\nCozy Vibe 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-20",
      text: "✨ Silent progress, gentle demeanor\nletting my peace speak for me! 🕊️\nSilent Peace 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-21",
      text: "🤍 Loving simply, living honestly\nzero desire to compete with anyone! 🌿\nPure Honesty ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-22",
      text: "🌱 Clean lines, clear thoughts, quiet room\ncreating space for what truly matters! 🕊️\nClear Space ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-23",
      text: "☕ Late night stargazing and quiet prayers\ngrateful for every breath I take! 🌌\nStarry Night 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-24",
      text: "✨ Soft spoken, deeply attentive\nlistening is a rare gift in loud times! 👂\nAttentive Soul 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-25",
      text: "🤍 No drama zone, peaceful frequency\nprotecting my inner child forever! 🕊️\nProtected Peace ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-26",
      text: "🌱 Simple clothes, high morals, genuine heart\nsophistication through subtraction! 🌿\nSubtract Excess ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-27",
      text: "☕ A cup of green tea and fresh notebook\nscribbling thoughts before dawn breaks! ✍️\nDawn Pages 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-28",
      text: "✨ Finding symmetry in simple days\nnot searching for perfection, just peace! 🕊️\nSymmetry of Life 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-29",
      text: "🤍 Unhurried steps, unbothered posture\nthe world can wait, peace cannot! ☕\nUnhurried Life ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-30",
      text: "🌱 Humble beginnings, modest lifestyle\npeace of mind is my luxury villa! 🏡\nModest Mind 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-31",
      text: "☕ Cozy corners and thoughtful silence\nwhere words fail, peace speaks! 🕊️\nCozy Corner 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-32",
      text: "✨ Walking my path without looking left or right\ncontent in my own small universe! 🌌\nOwn Universe 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-33",
      text: "🤍 Simple boy with grounded principles\nintegrity before anything else! 🌿\nGrounded Heart ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-34",
      text: "🌱 Planting peace wherever I walk\nkindness costs nothing but gives everything! 🕊️\nKind Seeds ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-35",
      text: "☕ Warm mugs in cold hands\nslow sips, deeper realizations! 🤍\nDeep Realization 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-36",
      text: "✨ Embracing the calm between the beats\nlife is beautiful when you slow down! 🕊️\nSlow Down ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-37",
      text: "🤍 Lighthearted boy, heavy values\nlaughing easily, loving deeply! 🌿\nLighthearted ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-38",
      text: "🌱 Soil beneath boots, open horizon ahead\nsimple connection to Mother Nature! 🌾\nEarth Connection 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-39",
      text: "☕ Midnight playlists on shuffle\nfinding harmony in quiet chords! 🎵\nQuiet Harmony 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-40",
      text: "✨ Clean slate every morning\nforgiving yesterday, welcoming today! 🕊️\nFresh Slate 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-41",
      text: "🤍 Soft manner, solid spine\npeaceful does not mean weak! 🌿\nSolid Spine ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-42",
      text: "🌱 Less stuff, more memories\nbackpack on, exploring quiet roads! 🎒\nQuiet Roads ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-43",
      text: "☕ Filter coffee and morning sunshine\nsweetest pleasures in life are free! ☀️\nMorning Sun 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-44",
      text: "✨ Serenity is my signature scent\ncarrying calm into every room! 🕊️\nCalm Signature 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-45",
      text: "🤍 Private life, peaceful heart\nsharing only with those who matter! 🔒\nPrivate Heart ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-46",
      text: "🌱 Living in rhythm with the seasons\naccepting winter to cherish spring! 🌸\nSeasonal Rhythm ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-47",
      text: "☕ A quiet bench under an old banyan tree\nspectator of the passing world! 🌳\nQuiet Bench 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-48",
      text: "✨ Honest smile, transparent soul\nwhat you see is who I am! 🕊️\nTransparent Soul 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-49",
      text: "🤍 Drifting along peaceful streams\nletting life unfold naturally! 🌊\nNatural Stream ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-50",
      text: "🌱 Low maintenance boy with high peace\nhappy with simple meals and honest friends! 🍲\nLow Maintenance ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-51",
      text: "☕ Warm chai on a rainy veranda\nlistening to the rain wash the world! 🌧️\nRainy Chai 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-52",
      text: "✨ Quietly grateful for ordinary blessings\nbreathing in peace, breathing out love! 🕊️\nOrdinary Blessings 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-53",
      text: "🤍 Anchored in serenity, floating in hope\nstormy seas cannot drown a calm mind! ⚓\nAnchored Mind ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-54",
      text: "🌱 Soft tones, gentle steps, calm voice\nquiet strength that moves mountains! 🏔️\nQuiet Strength ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-55",
      text: "☕ Sunday mornings with nowhere to rush\nslow coffee, zero agenda! 🛋️\nLazy Sunday 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-56",
      text: "✨ Life is sweet when you stop overthinking\naccepting things as they come! 🕊️\nNo Overthinking 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-57",
      text: "🤍 Uncluttered schedule, peaceful spirit\nvaluing empty space in calendar and mind! 📅\nEmpty Calendar ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-58",
      text: "🌱 Rooted in humility, expanding in joy\nsimple days create happy lives! 🌿\nHappy Days ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-59",
      text: "☕ Warm tea, gentle breeze, open heart\nthe perfect recipe for contentment! 🤍\nRecipe for Peace 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-60",
      text: "✨ Quiet boy, golden heart, tranquil soul\nliving softly and loving truly! 🌿\nTranquil Soul 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
  ],
};

export const savageBios: BioCategory = {
  id: "savage",
  title: "Savage & Dark Aesthetic Bios for Boys",
  emoji: "😈",
  accent: "pink",
  description: "Best Savage & Dark Aesthetic Bios for Boys curated for modern profiles.",
  bios: [
    {
      id: "sav-01",
      text: "😈 The villain in someone's pathetic story\ndon't confuse my silence with ignorance! 💀\nLone Wolf 🐺",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-02",
      text: "🖤 Cold heart, razor-sharp mind\nsmiling at those who wish to see me fall! 😏\nCold Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-03",
      text: "🔥 I don't hold grudges, I replace people\nyour absence made my life peaceful! 🚪\nReplaced Fast 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-04",
      text: "💀 Underestimate my stillness, suffer the strike\ncalmly watching clowns play their games! 🎪\nSavage Watcher 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-05",
      text: "😈 Play stupid games, win stupid consequences\nI don't argue with people beneath my level! ⚡\nZero Debate 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-06",
      text: "🖤 My toxicity is just matching your energy\ndon't complain about the mirror you look into! 🪞\nMirror Strike 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-07",
      text: "🔥 Too busy leveling up to acknowledge haters\nyour hate doesn't interrupt my bank account! 💸\nUnbothered Savage 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-08",
      text: "💀 The devil whispered you can't survive\nI whispered back I am the devil's nightmare! ⚔️\nNightmare Mode 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-09",
      text: "😈 Friendly on the outside, lethal within\ndon't push buttons you can't afford to break! 🛑\nLethal Inside 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-10",
      text: "🖤 Heart of ice, soul of steel\nyour tears won't melt an iceberg! 🧊\nIceberg Soul 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-11",
      text: "🔥 I remember every insult and every doubt\nrevenge is a dish I serve freezing cold! ❄️\nCold Revenge 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-12",
      text: "💀 Cut the grass low, spotted all snakes\nnow walking barefoot with zero fear! 🐍\nNo Snakes 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-13",
      text: "😈 You left me in the cold, I returned with winter\nprepare for the frostbite! 🌨️\nWinter Has Come 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-14",
      text: "🖤 I didn't change, I just woke up\nyour opinion was discarded at the door! 🗑️\nTrash Discarded 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-15",
      text: "🔥 Don't talk about loyalty when your price is cheap\nI pay in silence and collect in full! 💰\nFull Price 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-16",
      text: "💀 Smile like an angel, strike like a reaper\nyou never see the final blow coming! 🗡️\nReaper Stride 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-17",
      text: "😈 I don't compete with amateurs\nmy league doesn't accept participation trophies! 🏆\nNo Amateurs 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-18",
      text: "🖤 Poison in my veins, venom in my stare\ndon't provoke what you cannot tame! 🦂\nUntamable Beast 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-19",
      text: "🔥 Cancel my invitation, I own the venue anyway\nstepping over small minds with giant boots! 👢\nVenue Owner 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-20",
      text: "💀 Your worst nightmare disguised as a gentleman\nmanners polished, instincts ruthless! 👔\nRuthless Gent 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-21",
      text: "😈 Never bite the hand that fed you\nbecause when it turns to a fist, it hurts! 👊\nHeavy Fist 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-22",
      text: "🖤 Silence is the best weapon against fools\nthey dig their own grave while I watch! 🕳️\nGrave Digger 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-23",
      text: "🔥 Don't test my loyalty, it's already documented\nonce crossed, you cease to exist! 📴\nErased From Life 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-24",
      text: "💀 Blood on the sword, ice on the face\nmercy is a luxury I rarely dispense! ⚔️\nZero Mercy 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-25",
      text: "😈 I am the plot twist you didn't prepare for\nruining your narrative with pure facts! 📖\nPlot Twist 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-26",
      text: "🖤 Emotionally unavailable, financially ambitious\nsave your drama for someone who cares! 📵\nNo Drama 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-27",
      text: "🔥 Cold stares, calculated steps\nyou bark from safety, I bite from darkness! 🐺\nDark Biter 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-28",
      text: "💀 The bridge you burned lit my way forward\nthanks for the illumination! 🔥\nBurning Bridges 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-29",
      text: "😈 I didn't lose you, you lost me\ncheck the scoreboard before talking trash! 📊\nScoreboard Leader 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-30",
      text: "🖤 Too dangerous to care about validation\nI am the fire that consumes the forest! 🌲\nForest Fire 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-31",
      text: "🔥 My silence means I'm plotting, not defeated\nwatch the fallout from a safe distance! ☢️\nFallout Zone 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-32",
      text: "💀 Don't ask for a second chance when you blew the first\nI don't recycle trash! ♻️\nNo Recycling 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-33",
      text: "😈 Dangerously calm in the face of betrayal\nbecause I saw your true colors months ago! 🎨\nSeen Through 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-34",
      text: "🖤 Heart closed for renovation, mindset lethal\nbuilding a fortress where nobody enters! 🏰\nFortress Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-35",
      text: "🔥 You wanted a villain, now enjoy the show\nplaying the antagonist with supreme elegance! 🎭\nSupreme Villain 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-36",
      text: "💀 Zero tolerance for counterfeit humans\ncut off clean like a surgical blade! 🔪\nSurgical Cut 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-37",
      text: "😈 I don't chase butterflies, I build the net\nwhen you're powerful, they come crawling! 🕸️\nPower Net 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-38",
      text: "🖤 Smiling because I know what you did\nwaiting for karma to strike with my help! ⏳\nKarma Delivery 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-39",
      text: "🔥 I don't fight fair, I fight to eliminate\nsave your rules for kindergarten! 🥊\nNo Rules 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-40",
      text: "💀 Dead inside to fake emotional pleas\nspeak to my manager, which is nobody! 💼\nNo Manager 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-41",
      text: "😈 Built to outlive your petty games\ncheckmate before you even moved your pawn! ♟️\nEarly Checkmate 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-42",
      text: "🖤 Cold gaze that freezes excuses\ncome with results or don't come at all! 🧊\nCold Gaze 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-43",
      text: "🔥 I don't give second chances to snakes\nchopping heads off at the first hiss! 🐍\nHead Chopper 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-44",
      text: "💀 Walking through your nightmares like a casual stroll\nfear doesn't live at this address! 🏠\nFearless Savage 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-45",
      text: "😈 Too sharp for fragile egos\nyour feelings aren't my responsibility! 💔\nFragile Egos Down 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-46",
      text: "🖤 Poison tastes sweet to those who deserve it\nsipping cold vengeance with a grin! 🍷\nSweet Poison 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-47",
      text: "🔥 I don't apologize for being the best\nmediocrity hates excellence, and that's okay! 🥇\nMediocrity Down 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-48",
      text: "💀 You can't hurt someone who feels no pain\ncalloused heart, titanium skeleton! 🦾\nTitanium Soul 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-49",
      text: "😈 Master of psychological warfare\nsitting back while you destroy yourself! 🍿\nSelf Destruction Watcher 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-50",
      text: "🖤 My circle is closed, the locks are changed\nno re-entry for those who doubted! 🔐\nLocked Out 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-51",
      text: "🔥 The monster under your bed grew up\nand now he runs the entire block! 🏙️\nBlock Boss 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-52",
      text: "💀 Don't preach morality when you live in filth\nyour hypocrisy smells from miles away! 🦨\nNo Hypocrites 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-53",
      text: "😈 Cold calculation over warm impulses\nevery move is designed to conquer! 🎯\nConquering Stride 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-54",
      text: "🖤 I buried the old version of me\ndon't dig him up unless ready for ghosts! 🪦\nGrave Keeper 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-55",
      text: "🔥 Savage energy flowing through every vein\nunapologetic, relentless, and deadly! ⚡\nSavage Current 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-56",
      text: "💀 You tried to bury me, forgot I'm a seed\nnow I'm a forest you can't cut down! 🌲\nDeep Forest 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-57",
      text: "😈 Smiling at the critics because their time is up\nmy reign is just getting started! 👑\nReign Starts Now 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-58",
      text: "🖤 Cold heart, iron stomach, sharp intellect\na predator in a world of prey! 🦁\nApex Predator 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-59",
      text: "🔥 Treat me like an option, I'll show you the exit\ndoors lock from the inside! 🚪\nExit Shown 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-60",
      text: "💀 Final chapter: savage dominance\nno apologies, no compromises, pure victory! 🏆\nFinal Victory 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
  ],
};

export const loveBios: BioCategory = {
  id: "love",
  title: "Romantic & Gentleman Bios for Boys",
  emoji: "💜",
  accent: "amber",
  description: "Best Romantic & Gentleman Bios for Boys curated for modern profiles.",
  bios: [
    {
      id: "lov-01",
      text: "💜 Gentleman by nature, loyal by choice\nher happiness is my favorite achievement! 🌹\nLoyal Heart 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-02",
      text: "🌹 Looking for a love that feels like poetry\nholding doors, keeping promises, staying true! ✨\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-03",
      text: "🕊️ Treating her like the queen she is\nfaithful, respectful, and committed forever! 👑\nQueen's Protector 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-04",
      text: "💜 One woman man in a world of temporary flings\nloyalty is the highest form of luxury! 💎\nOne Woman Man 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-05",
      text: "🌹 Old school romance in modern times\nhandwritten letters and midnight strolls! 📜\nOld School Soul 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-06",
      text: "✨ Her smile is the only approval I seek\nprotecting her peace with everything I have! 🛡️\nPeace Protector 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-07",
      text: "💜 Faithful, respectful, and unwavering\nher happiness is my everyday milestone! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-08",
      text: "🌹 Holding her hand through every storm\nreal men stay when roads get rocky! 🏔️\nRock Solid 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-09",
      text: "🕊️ Soft for her, dangerous for the world\na shield in front, a lover behind! ⚔️\nShield of Love 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-10",
      text: "💜 Coffee dates, forehead kisses, deep loyalty\nsimple moments that last forever! ☕\nForehead Kisses 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-11",
      text: "🌹 She gave me her trust, I gave her my life\nkeeping promises written in gold! 💍\nGolden Promise 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-12",
      text: "✨ Loving one girl so deeply she never doubts her worth\nthat is true masculinity! 👑\nTrue Masculinity 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-13",
      text: "💜 In love with her mind, anchored in her heart\nbeauty fades, but her soul is eternal! 🌸\nEternal Soul 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-14",
      text: "🌹 Treating her like poetry in a world of loud prose\nevery chapter dedicated to her! 📖\nDedicated Chapter 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-15",
      text: "🕊️ Walking beside her, never ahead, never behind\npartners in life, love, and empire! 🏛️\nEmpire Partners 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-16",
      text: "💜 Gentle hands, loyal heart, unshakable vows\nher safety is my sacred duty! 🛡️\nSacred Duty 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-17",
      text: "🌹 She is my sanctuary in a chaotic world\ncoming home to her smile beats any victory! 🏡\nHome Sweet Home 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-18",
      text: "✨ Falling in love with the same girl every sunrise\nloyalty is an everyday decision! 🌅\nDaily Devotion 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-19",
      text: "💜 Bringing flowers without needing a reason\nromance is alive as long as I breathe! 💐\nRandom Flowers 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-20",
      text: "🌹 A true king bows only to crown his queen\nrespecting her like royalty! 👑\nQueen Crowned 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-21",
      text: "🕊️ Her laugh is my favorite melody in the universe\nplaying it on repeat inside my soul! 🎶\nFavorite Melody 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-22",
      text: "💜 Strong enough to protect, gentle enough to care\nbalance of a real gentleman! ⚖️\nGentleman's Balance 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-23",
      text: "🌹 Standing by her side when the crowd leaves\ntrue love is tested in dark valleys! 🌑\nLight in the Dark 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-24",
      text: "✨ Deep love, pure honesty, zero games\nplaying with cards open, heart exposed! 🃏\nNo Games 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-25",
      text: "💜 She believed in my vision when nobody did\nnow she shares every single reward! 🏆\nShared Glory 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-26",
      text: "🌹 Holding umbrellas in the rain for her\nputting her warmth above my own! ☔\nWarmth First 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-27",
      text: "🕊️ A man's greatest flex is a happy woman by his side\nsmiling because she feels cherished! 💎\nCherished Queen 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-28",
      text: "💜 Loving her flaws, celebrating her wins\npartner, best friend, and eternal soulmate! 🤝\nBest Friend Forever 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-29",
      text: "🌹 Late night talks about our future empire\ndreaming together, building together! 🏰\nBuilding Future 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-30",
      text: "✨ Her eyes hold the peace I searched the world for\nfound my home inside her gaze! 👁️\nHome in Her Eyes 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-31",
      text: "💜 Faithful in private, proud in public\nshouting my love without hesitation! 📢\nProud Lover 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-32",
      text: "🌹 Listening to her day like it's the biggest news\npresence is the finest gift! 🎁\nGift of Presence 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-33",
      text: "🕊️ Soft spoken words, fierce protective instincts\ntouch her and meet the warrior! ⚔️\nWarrior's Guard 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-34",
      text: "💜 One heart, one girl, one lifetime\nnever tempted by temporary illusions! 🚫\nNo Temptations 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-35",
      text: "🌹 Bringing tea when she's stressed, holding her tight\nsmall gestures make grand love stories! ☕\nSmall Gestures 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-36",
      text: "✨ Her happiness is my daily KPI\nwinning at love is winning at life! 📈\nWinning at Love 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-37",
      text: "💜 Respecting her boundaries, honoring her dreams\nsupporting her ascent to greatness! 🚀\nHer Biggest Fan 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-38",
      text: "🌹 Romance isn't dead, it just requires a real man\nopening doors, pulling chairs, loving deep! 🚪\nChivalry Lives 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-39",
      text: "🕊️ Anchored in her love, sailing toward peace\nshe is the compass of my heart! 🧭\nHeart Compass 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-40",
      text: "💜 Loving her through every season and mood\nsteady as the mountain, gentle as the rain! 🏔️\nSteady Mountain 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-41",
      text: "🌹 A gentleman speaks with honor and acts with devotion\nher name is carved in my soul! 🕊️\nCarved in Soul 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-42",
      text: "✨ Seeing her smile after a long day melts all stress\nshe is my peaceful haven! 🏡\nPeaceful Haven 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-43",
      text: "💜 Building a life that gives her everything she dreamed of\nshe deserves the whole sky! 🌌\nSky Full of Stars 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-44",
      text: "🌹 Loyal when she's present, loyal when she's away\nintegrity is who I am! 💎\nPure Integrity 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-45",
      text: "🕊️ Her hand in mine fits like custom tailored silk\nmade for each other by destiny! 🧵\nDestiny's Pair 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-46",
      text: "💜 She turned my cold world into a blooming garden\ngrateful for her gentle magic! 🌸\nBlooming Garden 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-47",
      text: "🌹 Holding her close while the storm passes outside\nsafe in my arms forever! 🛡️\nSafe in Arms 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-48",
      text: "✨ Real men don't collect hearts, they cherish one\nmy heart belongs strictly to her! 🔒\nHeart Locked 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-49",
      text: "💜 Protecting her dignity like family honor\nnever letting a harsh word touch her! 🕊️\nNoble Protection 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-50",
      text: "🌹 Every love song finally makes sense with her\nshe is the lyrics to my heartbeat! 🎵\nHeartbeat Lyrics 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-51",
      text: "🕊️ Watching her sleep peacefully brings tears of gratitude\nswearing to protect her smile forever! 🥺\nSilent Vow 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-52",
      text: "💜 Standing tall so she can lean on my shoulder\na pillar of strength for my queen! 🏛️\nPillar of Strength 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-53",
      text: "🌹 True love is patient, kind, and unbreakable\ngrowing together through every hurdle! 🌿\nGrowing Together 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-54",
      text: "✨ She is my answered prayer, my sweetest blessing\nthanking the universe every single night! 🤲\nAnswered Prayer 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-55",
      text: "💜 Her hand is the only one I ever want to hold\nwalking toward eternity together! 🚶‍♂️🚶‍♀️\nWalking Together 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-56",
      text: "🌹 Soft kisses, warm hugs, deep conversations\nthe simple luxury of being truly loved! ☕\nTrue Love Luxury 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-57",
      text: "🕊️ A king's duty is to make his queen feel invincible\nshe rules this heart forever! 👑\nQueen of Hearts 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-58",
      text: "💜 Faithful to one woman through thick and thin\nloyalty is my greatest badge of honor! 🎖️\nBadge of Honor 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-59",
      text: "🌹 Love that endures beyond time, space, and seasons\nforever and always, strictly hers! ♾️\nStrictly Hers 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-60",
      text: "✨ Two souls, one journey, infinite love\nmy life began the day I met her! 💍\nEternal Journey 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
  ],
};

// ─────────────────────────────────────────────
//  ALL CATEGORIES EXPORT
// ─────────────────────────────────────────────
export const allCategories: BioCategory[] = [
  attitudeBios,
  stylishBios,
  twoLineBios,
  swagBios,
  motivationalBios,
  hindiBios,
  simpleBios,
  savageBios,
  loveBios,
];

// ─────────────────────────────────────────────
//  FAQ — Targets "People also ask" SERP feature
// ─────────────────────────────────────────────
export const faqItems = [
  {
    id: "faq-01",
    question: "What is the best Instagram bio for boys in 2025?",
    answer:
      "The best Instagram bio for boys in 2025 combines attitude, originality, and a bit of swag. Short lines like 'Born to stand out' or stylish font bios like '𝓗𝓾𝓼𝓽𝓵𝓮 𝓲𝓷 𝓼𝓲𝓵𝓮𝓷𝓬𝓮 💜' perform best. Choose one that reflects your real personality.",
  },
  {
    id: "faq-02",
    question: "How do I write an attitude bio for Instagram for boys?",
    answer:
      "An impressive attitude bio for Instagram for boys should be brief (1–3 lines), confident, and memorable. Avoid clichés. Use power words, neon emojis, and stylish fonts. Examples: 'I don't follow trends. I set them. 👑' or 'My silence is my attitude.'",
  },
  {
    id: "faq-03",
    question: "What are some cool 2 line bios for Instagram for boys?",
    answer:
      "Cool 2 line bios pair a bold first line with a punchy second. Try: 'Silent moves, loud results. / Watch me. 👀' or 'Chasing dreams, not people. / Future belongs to those who believe. 🌠'",
  },
  {
    id: "faq-04",
    question: "How to use stylish fonts in Instagram bio for boys?",
    answer:
      "Copy the stylish bio text directly from our list — the special Unicode characters are Instagram-compatible. Just paste them straight into your Instagram bio editor and they'll display with the custom font style.",
  },
  {
    id: "faq-05",
    question: "Are Hindi bios good for Instagram profiles?",
    answer:
      "Absolutely. Instagram bio for boys in Hindi connects deeply with Indian audiences and shows cultural authenticity. Lines like 'खामोश रहना भी एक जवाब है' carry powerful attitude that English sometimes can't match.",
  },
];

// ─────────────────────────────────────────────
//  SEO CONTENT BLOCKS  (for body copy — keyword density)
// ─────────────────────────────────────────────
export const seoIntro = {
  heading: "Why Finding the Best Bio for Instagram for Boys Matters",
  paragraphs: [
    "Your Instagram bio is the first thing anyone sees when they visit your profile — and for boys, it's the single line between a follow and a pass. A strong bio for instagram for boys communicates your personality, attitude, and vibe in under 150 characters. Whether you want to craft an impressive instagram bio for boys or use an instagram bio for boys stylish font, the right words make all the difference.",
    "We've curated over 540 of the best bio for instagram for boys across every style — from attitude-packed one-liners to an impressive instagram bio for boys, from swag-heavy quotes to a 2 line bio for instagram for boy. Every bio here is copy-paste ready, fresh for 2026, and built to make your profile impossible to scroll past.",
  ],
};

export const seoTips = {
  heading: "Tips to Pick an Impressive Instagram Bio for Boys",
  tips: [
    {
      icon: "🎯",
      title: "Match Your Vibe",
      body: "An impressive instagram bio for boys works only when it feels authentic. If you're chill, pick a cool or simple bio. If you're competitive, go for motivational or attitude bios.",
    },
    {
      icon: "✏️",
      title: "Try a 2 Line Bio for Instagram for Boy",
      body: "Instagram shows only 150 characters in your bio. A 2 line bio for instagram for boy is punchy, clear, and doesn't get cut off on mobile screens.",
    },
    {
      icon: "😎",
      title: "Add 1–2 Emojis",
      body: "Emojis act as visual anchors. The best bio for instagram for boys uses the right emojis to look polished and stand out in search results and suggested profiles.",
    },
    {
      icon: "🔠",
      title: "Use an Instagram Bio for Boys Stylish Font",
      body: "An instagram bio for boys stylish font using Unicode text immediately signals that you put effort into your profile. Copy from our stylish font section and paste directly.",
    },
    {
      icon: "🔄",
      title: "Keep It Fresh",
      body: "The best bio for instagram for boys in 2026 is timely. Update your bio every few months to reflect your new achievements, goals, and attitude.",
    },
  ],
};

import type { CollectionPageData, ContentCategory } from "@/types/content";

export const pageMetadata = {
  title: "Instagram Bio for Boys (2026) – 500+ Stylish Font & Cool Bios",
  description:
    "Copy 500+ best instagram bio for boys. Explore instagram bio for boys stylish font ideas, cool 2 line bio for instagram for boy, and VIP templates.",
  keywords: [
    "instagram bio for boys",
    "instagram bio for boys stylish font",
    "2 line bio for instagram for boy",
  ],
  canonical: "https://www.biosstyle.com/bios/instagram-bio-for-boys",
  lastModified: "2026-10-27",
};

const rawCategories: ContentCategory[] = allCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  description: cat.description,
  emoji: cat.emoji,
  accent: cat.accent || "cyan",
  items: cat.bios.map((b) => ({
    id: b.id,
    text: b.text,
    tags: b.tags,
  })),
}));

const faqs = [
  {
    question: "How do I choose the best bio for instagram for boys?",
    answer:
      "To pick the best bio for instagram for boys, match your real personality. If you want a bold profile, pick an attitude or swag bio. For a minimal look, go with an impressive instagram bio for boys or a 2 line bio for instagram for boy. Copy directly and paste into your Instagram profile editor.",
  },
  {
    question: "How do I add a bio on Instagram?",
    answer:
      "Tap your profile icon → Edit profile → Bio field → Paste your chosen bio → Tap Done/Save. You can also add links and action buttons in the same screen.",
  },
  {
    question: "What are some good 2 line bio for instagram for boy ideas?",
    answer:
      "A 2 line bio for instagram for boy works best when the first line hits hard and the second line explains your mindset. Try pairing confidence with ambition for maximum impact.",
  },
  {
    question: "Can I use an instagram bio for boys stylish font?",
    answer:
      "Yes! An instagram bio for boys stylish font uses special Unicode characters that render cleanly in the Instagram app. Simply copy any stylish font bio from our collection and paste it directly.",
  },
  {
    question: "What makes an impressive instagram bio for boys?",
    answer:
      "An impressive instagram bio for boys combines confidence, clarity, and subtle styling. Avoiding clichés and using punchy lines like 'King of my own kingdom' or 'Grind in silence' creates a memorable profile impression.",
  },
];

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "540+ Ready-to-Copy Bios · Updated 2026",
    titlePrimary: "Instagram Bio for Boys",
    titleSecondary: "500+ Stylish Font & Cool Ideas (2026)",
    subheading:
      "Discover the best instagram bio for boys. Clean 2-line formats, stylish Unicode fonts, and cool aesthetic templates built for one-click copy paste.",
    stats: [
      { value: "540+", label: "Unique Bios" },
      { value: "15+", label: "Genres" },
      { value: "2026", label: "Fresh Collection" },
    ],
  },
  categories: rawCategories,
  tips: [
    {
      icon: "🎯",
      title: "Choose the Best Bio for Instagram for Boys",
      text: "Pick the best bio for instagram for boys that reflects your energy. If you're calm, choose a simple line. If you're bold, choose attitude or swag.",
    },
    {
      icon: "✏️",
      title: "Try a 2 Line Bio for Instagram for Boy",
      text: "A 2 line bio for instagram for boy is easy to scan and memorable. Short bios fit cleanly on every smartphone screen.",
    },
    {
      icon: "😎",
      title: "Impressive Instagram Bio for Boys",
      text: "To build an impressive instagram bio for boys, use one strong emoji that anchors your text without cluttering your profile.",
    },
    {
      icon: "🔠",
      title: "Instagram Bio for Boys Stylish Font",
      text: "Use an instagram bio for boys stylish font from our collection to give your VIP account a unique aesthetic presence.",
    },
    {
      icon: "🔄",
      title: "Update it often",
      text: "Switch your bio for instagram for boys with your goals or seasonal milestones to keep your profile active.",
    },
  ],
  faqs,
  relatedPages: [
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "👸",
      description: "Aesthetic, cute, and attitude bios for girls.",
    },
    {
      href: "/bios/instagram-bio-for-boys-attitude",
      title: "Attitude Bio for Boys",
      emoji: "⚡",
      description: "Savage, king energy, and bold bios.",
    },
    {
      href: "/bios/instagram-bio-shayari-hindi",
      title: "Instagram Bio Shayari Hindi",
      emoji: "📜",
      description: "Soulful Hindi shayari and poetry for bios.",
    },
    {
      href: "/bios/instagram-stylish-bio",
      title: "Instagram Stylish Bio",
      emoji: "✨",
      description: "Fancy fonts, symbols, and VIP aesthetics.",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Usernames for Boys",
      emoji: "👑",
      description: "Cool and unique Instagram handles for boys.",
    },
    {
      href: "/usernames/attitude-instagram-usernames",
      title: "Attitude Usernames",
      emoji: "⚡",
      description: "Savage, boss, and stylish attitude handles for boys.",
    },
  ],
  siloTeaser: {
    badge: "Boys Sub-Categories",
    title: "Looking for Savage Attitude Bios?",
    description:
      "Explore our dedicated attitude and king mindset collections designed specifically for boys.",
    items: [
      {
        title: "Boys Attitude Bios",
        href: "/bios/instagram-bio-for-boys-attitude",
        emoji: "👑",
        badge: "Savage & King",
        description: "King energy, sigma mindset, and killer attitude bios for boys.",
        ctaText: "View Attitude Bios →",
      },
      {
        title: "Instagram Stylish Bio",
        href: "/bios/instagram-stylish-bio",
        emoji: "✨",
        badge: "VIP Fonts",
        description: "Fancy Unicode symbols, VIP borders, and stylish font generator.",
        ctaText: "Generate Stylish Fonts →",
      },
    ],
  },
  seoIntro: {
    title: "Why Finding the Best Bio for Instagram for Boys Matters",
    paragraphs: [
      "Every guy wants a profile that commands respect at first glance. Setting up a standout instagram bio for boys defines your personality, lifestyle, and ambitions in just 150 characters.",
      "We handpicked hundreds of options featuring instagram bio for boys stylish font typography alongside clean 2 line bio for instagram for boy formats that look sharp on mobile screens.",
    ],
  },
  contentType: "bio",
  accentColor: "cyan",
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
    name: "Instagram Bio for Boys",
    numberOfItems: rawCategories.reduce((sum, c) => sum + c.items.length, 0),
    itemListElement: rawCategories
      .flatMap((cat) => cat.items)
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
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
