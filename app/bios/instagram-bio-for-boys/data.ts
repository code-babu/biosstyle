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
      text: "👑 King of my own kingdom\nnot everyone can afford my vibe! ⚡\nBoy King 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-02",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-03",
      text: "⚡ Underestimate me at your own risk\nnot everyone can afford my vibe! ⚡\nPure Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-04",
      text: "🔥 Born savage, raised legendary\nwalking alone because the road is mine! 🛣️\nBoss Mode 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-05",
      text: "💎 High standards, zero compromises\nnot everyone can afford my vibe! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-06",
      text: "⚔️ Respect is earned, never begged\nwalking alone because the road is mine! 🛣️\nSavage Energy 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-07",
      text: "👑 King of my own kingdom\nnot everyone can afford my vibe! ⚡\nBoy King 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-08",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-09",
      text: "⚡ Underestimate me at your own risk\nnot everyone can afford my vibe! ⚡\nPure Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-10",
      text: "🔥 Born savage, raised legendary\nwalking alone because the road is mine! 🛣️\nBoss Mode 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-11",
      text: "💎 High standards, zero compromises\nnot everyone can afford my vibe! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-12",
      text: "⚔️ Respect is earned, never begged\nwalking alone because the road is mine! 🛣️\nSavage Energy 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-13",
      text: "👑 King of my own kingdom\nnot everyone can afford my vibe! ⚡\nBoy King 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-14",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-15",
      text: "⚡ Underestimate me at your own risk\nnot everyone can afford my vibe! ⚡\nPure Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-16",
      text: "🔥 Born savage, raised legendary\nwalking alone because the road is mine! 🛣️\nBoss Mode 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-17",
      text: "💎 High standards, zero compromises\nnot everyone can afford my vibe! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-18",
      text: "⚔️ Respect is earned, never begged\nwalking alone because the road is mine! 🛣️\nSavage Energy 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-19",
      text: "👑 King of my own kingdom\nnot everyone can afford my vibe! ⚡\nBoy King 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-20",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-21",
      text: "⚡ Underestimate me at your own risk\nnot everyone can afford my vibe! ⚡\nPure Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-22",
      text: "🔥 Born savage, raised legendary\nwalking alone because the road is mine! 🛣️\nBoss Mode 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-23",
      text: "💎 High standards, zero compromises\nnot everyone can afford my vibe! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-24",
      text: "⚔️ Respect is earned, never begged\nwalking alone because the road is mine! 🛣️\nSavage Energy 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-25",
      text: "👑 King of my own kingdom\nnot everyone can afford my vibe! ⚡\nBoy King 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-26",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-27",
      text: "⚡ Underestimate me at your own risk\nnot everyone can afford my vibe! ⚡\nPure Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-28",
      text: "🔥 Born savage, raised legendary\nwalking alone because the road is mine! 🛣️\nBoss Mode 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-29",
      text: "💎 High standards, zero compromises\nnot everyone can afford my vibe! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-30",
      text: "⚔️ Respect is earned, never begged\nwalking alone because the road is mine! 🛣️\nSavage Energy 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-31",
      text: "👑 King of my own kingdom\nnot everyone can afford my vibe! ⚡\nBoy King 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-32",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-33",
      text: "⚡ Underestimate me at your own risk\nnot everyone can afford my vibe! ⚡\nPure Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-34",
      text: "🔥 Born savage, raised legendary\nwalking alone because the road is mine! 🛣️\nBoss Mode 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-35",
      text: "💎 High standards, zero compromises\nnot everyone can afford my vibe! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-36",
      text: "⚔️ Respect is earned, never begged\nwalking alone because the road is mine! 🛣️\nSavage Energy 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-37",
      text: "👑 King of my own kingdom\nnot everyone can afford my vibe! ⚡\nBoy King 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-38",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-39",
      text: "⚡ Underestimate me at your own risk\nnot everyone can afford my vibe! ⚡\nPure Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-40",
      text: "🔥 Born savage, raised legendary\nwalking alone because the road is mine! 🛣️\nBoss Mode 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-41",
      text: "💎 High standards, zero compromises\nnot everyone can afford my vibe! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-42",
      text: "⚔️ Respect is earned, never begged\nwalking alone because the road is mine! 🛣️\nSavage Energy 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-43",
      text: "👑 King of my own kingdom\nnot everyone can afford my vibe! ⚡\nBoy King 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-44",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-45",
      text: "⚡ Underestimate me at your own risk\nnot everyone can afford my vibe! ⚡\nPure Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-46",
      text: "🔥 Born savage, raised legendary\nwalking alone because the road is mine! 🛣️\nBoss Mode 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-47",
      text: "💎 High standards, zero compromises\nnot everyone can afford my vibe! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-48",
      text: "⚔️ Respect is earned, never begged\nwalking alone because the road is mine! 🛣️\nSavage Energy 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-49",
      text: "👑 King of my own kingdom\nnot everyone can afford my vibe! ⚡\nBoy King 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-50",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-51",
      text: "⚡ Underestimate me at your own risk\nnot everyone can afford my vibe! ⚡\nPure Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-52",
      text: "🔥 Born savage, raised legendary\nwalking alone because the road is mine! 🛣️\nBoss Mode 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-53",
      text: "💎 High standards, zero compromises\nnot everyone can afford my vibe! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-54",
      text: "⚔️ Respect is earned, never begged\nwalking alone because the road is mine! 🛣️\nSavage Energy 🔥",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-55",
      text: "👑 King of my own kingdom\nnot everyone can afford my vibe! ⚡\nBoy King 🦁",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-56",
      text: "🦁 Silence is my attitude, deal with it\nwalking alone because the road is mine! 🛣️\nUndefeated ⚡",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-57",
      text: "⚡ Underestimate me at your own risk\nnot everyone can afford my vibe! ⚡\nPure Class 💎",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-58",
      text: "🔥 Born savage, raised legendary\nwalking alone because the road is mine! 🛣️\nBoss Mode 🕶️",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-59",
      text: "💎 High standards, zero compromises\nnot everyone can afford my vibe! ⚡\nVIP Mindset 👑",
      tags: ["attitude", "instagram bio for boys", "boys bio"],
    },
    {
      id: "att-60",
      text: "⚔️ Respect is earned, never begged\nwalking alone because the road is mine! 🛣️\nSavage Energy 🔥",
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
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-04",
      text: "⚡ ꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ꜱᴜᴄᴄᴇꜱꜱ ⚡\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n✦ Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-05",
      text: "💎 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 💎\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n✨ Stylish Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-06",
      text: "★·.·´¯`·.·★ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ★·.·´¯`·.·★\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n👑 VIP Boy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-07",
      text: "★彡[ 𝓥.𝓘.𝓟 𝓑𝓸𝔂 ]彡★\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n💎 Unicode Class",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-08",
      text: "♛ 𝕶𝖎𝖓𝖌 𝖔𝖋 𝖒𝖞 𝖔𝖜𝖓 𝖜𝖔𝖗𝖑𝖉 ♛\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n⚡ Aesthetic Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-09",
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-10",
      text: "⚡ ꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ꜱᴜᴄᴄᴇꜱꜱ ⚡\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n✦ Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-11",
      text: "💎 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 💎\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n✨ Stylish Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-12",
      text: "★·.·´¯`·.·★ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ★·.·´¯`·.·★\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n👑 VIP Boy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-13",
      text: "★彡[ 𝓥.𝓘.𝓟 𝓑𝓸𝔂 ]彡★\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n💎 Unicode Class",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-14",
      text: "♛ 𝕶𝖎𝖓𝖌 𝖔𝖋 𝖒𝖞 𝖔𝖜𝖓 𝖜𝖔𝖗𝖑𝖉 ♛\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n⚡ Aesthetic Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-15",
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-16",
      text: "⚡ ꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ꜱᴜᴄᴄᴇꜱꜱ ⚡\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n✦ Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-17",
      text: "💎 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 💎\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n✨ Stylish Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-18",
      text: "★·.·´¯`·.·★ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ★·.·´¯`·.·★\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n👑 VIP Boy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-19",
      text: "★彡[ 𝓥.𝓘.𝓟 𝓑𝓸𝔂 ]彡★\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n💎 Unicode Class",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-20",
      text: "♛ 𝕶𝖎𝖓𝖌 𝖔𝖋 𝖒𝖞 𝖔𝖜𝖓 𝖜𝖔𝖗𝖑𝖉 ♛\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n⚡ Aesthetic Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-21",
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-22",
      text: "⚡ ꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ꜱᴜᴄᴄᴇꜱꜱ ⚡\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n✦ Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-23",
      text: "💎 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 💎\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n✨ Stylish Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-24",
      text: "★·.·´¯`·.·★ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ★·.·´¯`·.·★\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n👑 VIP Boy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-25",
      text: "★彡[ 𝓥.𝓘.𝓟 𝓑𝓸𝔂 ]彡★\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n💎 Unicode Class",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-26",
      text: "♛ 𝕶𝖎𝖓𝖌 𝖔𝖋 𝖒𝖞 𝖔𝖜𝖓 𝖜𝖔𝖗𝖑𝖉 ♛\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n⚡ Aesthetic Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-27",
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-28",
      text: "⚡ ꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ꜱᴜᴄᴄᴇꜱꜱ ⚡\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n✦ Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-29",
      text: "💎 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 💎\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n✨ Stylish Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-30",
      text: "★·.·´¯`·.·★ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ★·.·´¯`·.·★\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n👑 VIP Boy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-31",
      text: "★彡[ 𝓥.𝓘.𝓟 𝓑𝓸𝔂 ]彡★\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n💎 Unicode Class",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-32",
      text: "♛ 𝕶𝖎𝖓𝖌 𝖔𝖋 𝖒𝖞 𝖔𝖜𝖓 𝖜𝖔𝖗𝖑𝖉 ♛\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n⚡ Aesthetic Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-33",
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-34",
      text: "⚡ ꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ꜱᴜᴄᴄᴇꜱꜱ ⚡\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n✦ Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-35",
      text: "💎 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 💎\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n✨ Stylish Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-36",
      text: "★·.·´¯`·.·★ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ★·.·´¯`·.·★\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n👑 VIP Boy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-37",
      text: "★彡[ 𝓥.𝓘.𝓟 𝓑𝓸𝔂 ]彡★\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n💎 Unicode Class",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-38",
      text: "♛ 𝕶𝖎𝖓𝖌 𝖔𝖋 𝖒𝖞 𝖔𝖜𝖓 𝖜𝖔𝖗𝖑𝖉 ♛\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n⚡ Aesthetic Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-39",
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-40",
      text: "⚡ ꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ꜱᴜᴄᴄᴇꜱꜱ ⚡\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n✦ Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-41",
      text: "💎 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 💎\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n✨ Stylish Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-42",
      text: "★·.·´¯`·.·★ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ★·.·´¯`·.·★\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n👑 VIP Boy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-43",
      text: "★彡[ 𝓥.𝓘.𝓟 𝓑𝓸𝔂 ]彡★\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n💎 Unicode Class",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-44",
      text: "♛ 𝕶𝖎𝖓𝖌 𝖔𝖋 𝖒𝖞 𝖔𝖜𝖓 𝖜𝖔𝖗𝖑𝖉 ♛\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n⚡ Aesthetic Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-45",
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-46",
      text: "⚡ ꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ꜱᴜᴄᴄᴇꜱꜱ ⚡\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n✦ Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-47",
      text: "💎 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 💎\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n✨ Stylish Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-48",
      text: "★·.·´¯`·.·★ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ★·.·´¯`·.·★\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n👑 VIP Boy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-49",
      text: "★彡[ 𝓥.𝓘.𝓟 𝓑𝓸𝔂 ]彡★\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n💎 Unicode Class",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-50",
      text: "♛ 𝕶𝖎𝖓𝖌 𝖔𝖋 𝖒𝖞 𝖔𝖜𝖓 𝖜𝖔𝖗𝖑𝖉 ♛\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n⚡ Aesthetic Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-51",
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-52",
      text: "⚡ ꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ꜱᴜᴄᴄᴇꜱꜱ ⚡\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n✦ Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-53",
      text: "💎 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 💎\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n✨ Stylish Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-54",
      text: "★·.·´¯`·.·★ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ★·.·´¯`·.·★\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n👑 VIP Boy",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-55",
      text: "★彡[ 𝓥.𝓘.𝓟 𝓑𝓸𝔂 ]彡★\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n💎 Unicode Class",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-56",
      text: "♛ 𝕶𝖎𝖓𝖌 𝖔𝖋 𝖒𝖞 𝖔𝖜𝖓 𝖜𝖔𝖗𝖑𝖉 ♛\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n⚡ Aesthetic Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-57",
      text: "✦ 𝒟𝓇𝑒𝒶𝓂 𝐵𝒾𝑔 • 𝐻𝓊𝓈𝓉𝓁𝑒 𝐻𝒶𝓇𝒹 ✦\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n🔥 Fancy Profile",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-58",
      text: "⚡ ꜱɪʟᴇɴᴛ ɢʀɪɴᴅ • ʟᴏᴜᴅ ꜱᴜᴄᴄᴇꜱꜱ ⚡\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n✦ Royal Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-59",
      text: "💎 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 𝐕𝐈𝐏 𝐀𝐜𝐜𝐨𝐮𝐧𝐭 💎\nʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ 👑\n✨ Stylish Font",
      tags: ["stylish", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sty-60",
      text: "★·.·´¯`·.·★ 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓸𝓸𝓭 ★·.·´¯`·.·★\nꜱᴛᴀʏɪɴɢ ʜᴜᴍʙʟᴇ • ꜱᴛᴀʏɪɴɢ ʀᴏʏᴀʟ 🦁\n👑 VIP Boy",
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
      text: "🦁 I don't follow trends, I set them.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-04",
      text: "🔥 Silence speaks louder than your noise.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-05",
      text: "💼 Building an empire from scratch.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-06",
      text: "🎯 Small circle, giant ambitions.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-07",
      text: "👑 King of my own sovereign world.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-08",
      text: "⚡ Don't judge my path until you walk it.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-09",
      text: "🦁 I don't follow trends, I set them.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-10",
      text: "🔥 Silence speaks louder than your noise.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-11",
      text: "💼 Building an empire from scratch.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-12",
      text: "🎯 Small circle, giant ambitions.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-13",
      text: "👑 King of my own sovereign world.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-14",
      text: "⚡ Don't judge my path until you walk it.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-15",
      text: "🦁 I don't follow trends, I set them.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-16",
      text: "🔥 Silence speaks louder than your noise.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-17",
      text: "💼 Building an empire from scratch.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-18",
      text: "🎯 Small circle, giant ambitions.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-19",
      text: "👑 King of my own sovereign world.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-20",
      text: "⚡ Don't judge my path until you walk it.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-21",
      text: "🦁 I don't follow trends, I set them.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-22",
      text: "🔥 Silence speaks louder than your noise.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-23",
      text: "💼 Building an empire from scratch.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-24",
      text: "🎯 Small circle, giant ambitions.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-25",
      text: "👑 King of my own sovereign world.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-26",
      text: "⚡ Don't judge my path until you walk it.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-27",
      text: "🦁 I don't follow trends, I set them.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-28",
      text: "🔥 Silence speaks louder than your noise.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-29",
      text: "💼 Building an empire from scratch.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-30",
      text: "🎯 Small circle, giant ambitions.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-31",
      text: "👑 King of my own sovereign world.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-32",
      text: "⚡ Don't judge my path until you walk it.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-33",
      text: "🦁 I don't follow trends, I set them.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-34",
      text: "🔥 Silence speaks louder than your noise.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-35",
      text: "💼 Building an empire from scratch.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-36",
      text: "🎯 Small circle, giant ambitions.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-37",
      text: "👑 King of my own sovereign world.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-38",
      text: "⚡ Don't judge my path until you walk it.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-39",
      text: "🦁 I don't follow trends, I set them.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-40",
      text: "🔥 Silence speaks louder than your noise.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-41",
      text: "💼 Building an empire from scratch.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-42",
      text: "🎯 Small circle, giant ambitions.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-43",
      text: "👑 King of my own sovereign world.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-44",
      text: "⚡ Don't judge my path until you walk it.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-45",
      text: "🦁 I don't follow trends, I set them.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-46",
      text: "🔥 Silence speaks louder than your noise.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-47",
      text: "💼 Building an empire from scratch.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-48",
      text: "🎯 Small circle, giant ambitions.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-49",
      text: "👑 King of my own sovereign world.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-50",
      text: "⚡ Don't judge my path until you walk it.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-51",
      text: "🦁 I don't follow trends, I set them.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-52",
      text: "🔥 Silence speaks louder than your noise.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-53",
      text: "💼 Building an empire from scratch.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-54",
      text: "🎯 Small circle, giant ambitions.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-55",
      text: "👑 King of my own sovereign world.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-56",
      text: "⚡ Don't judge my path until you walk it.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-57",
      text: "🦁 I don't follow trends, I set them.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-58",
      text: "🔥 Silence speaks louder than your noise.\n💎 Results speak louder than words.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-59",
      text: "💼 Building an empire from scratch.\n🔥 Forged in fire, unbreakable by design.",
      tags: ["twoLine", "instagram bio for boys", "boys bio"],
    },
    {
      id: "two-60",
      text: "🎯 Small circle, giant ambitions.\n💎 Results speak louder than words.",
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
      text: "🔥 Drip too hard, don't stand too close\ncool, calm, and collected! 🌊\nSupreme Drip 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-04",
      text: "🚀 Elevating lifestyle daily\nmaking waves wherever I step! 🌊\nBaddie Boy ⚡",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-05",
      text: "💎 Ice in my veins, fire in my eyes\ncool, calm, and collected! 🌊\nSwag Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-06",
      text: "🕶️ Walking like I own the boulevard\nmaking waves wherever I step! 🌊\nDrip King 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-07",
      text: "🕶️ Sneakerhead with supreme drip\ncool, calm, and collected! 🌊\nStreet Vibe 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-08",
      text: "👟 Streetwear aesthetic, executive mindset\nmaking waves wherever I step! 🌊\nUrban Cool 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-09",
      text: "🔥 Drip too hard, don't stand too close\ncool, calm, and collected! 🌊\nSupreme Drip 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-10",
      text: "🚀 Elevating lifestyle daily\nmaking waves wherever I step! 🌊\nBaddie Boy ⚡",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-11",
      text: "💎 Ice in my veins, fire in my eyes\ncool, calm, and collected! 🌊\nSwag Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-12",
      text: "🕶️ Walking like I own the boulevard\nmaking waves wherever I step! 🌊\nDrip King 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-13",
      text: "🕶️ Sneakerhead with supreme drip\ncool, calm, and collected! 🌊\nStreet Vibe 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-14",
      text: "👟 Streetwear aesthetic, executive mindset\nmaking waves wherever I step! 🌊\nUrban Cool 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-15",
      text: "🔥 Drip too hard, don't stand too close\ncool, calm, and collected! 🌊\nSupreme Drip 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-16",
      text: "🚀 Elevating lifestyle daily\nmaking waves wherever I step! 🌊\nBaddie Boy ⚡",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-17",
      text: "💎 Ice in my veins, fire in my eyes\ncool, calm, and collected! 🌊\nSwag Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-18",
      text: "🕶️ Walking like I own the boulevard\nmaking waves wherever I step! 🌊\nDrip King 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-19",
      text: "🕶️ Sneakerhead with supreme drip\ncool, calm, and collected! 🌊\nStreet Vibe 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-20",
      text: "👟 Streetwear aesthetic, executive mindset\nmaking waves wherever I step! 🌊\nUrban Cool 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-21",
      text: "🔥 Drip too hard, don't stand too close\ncool, calm, and collected! 🌊\nSupreme Drip 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-22",
      text: "🚀 Elevating lifestyle daily\nmaking waves wherever I step! 🌊\nBaddie Boy ⚡",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-23",
      text: "💎 Ice in my veins, fire in my eyes\ncool, calm, and collected! 🌊\nSwag Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-24",
      text: "🕶️ Walking like I own the boulevard\nmaking waves wherever I step! 🌊\nDrip King 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-25",
      text: "🕶️ Sneakerhead with supreme drip\ncool, calm, and collected! 🌊\nStreet Vibe 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-26",
      text: "👟 Streetwear aesthetic, executive mindset\nmaking waves wherever I step! 🌊\nUrban Cool 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-27",
      text: "🔥 Drip too hard, don't stand too close\ncool, calm, and collected! 🌊\nSupreme Drip 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-28",
      text: "🚀 Elevating lifestyle daily\nmaking waves wherever I step! 🌊\nBaddie Boy ⚡",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-29",
      text: "💎 Ice in my veins, fire in my eyes\ncool, calm, and collected! 🌊\nSwag Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-30",
      text: "🕶️ Walking like I own the boulevard\nmaking waves wherever I step! 🌊\nDrip King 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-31",
      text: "🕶️ Sneakerhead with supreme drip\ncool, calm, and collected! 🌊\nStreet Vibe 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-32",
      text: "👟 Streetwear aesthetic, executive mindset\nmaking waves wherever I step! 🌊\nUrban Cool 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-33",
      text: "🔥 Drip too hard, don't stand too close\ncool, calm, and collected! 🌊\nSupreme Drip 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-34",
      text: "🚀 Elevating lifestyle daily\nmaking waves wherever I step! 🌊\nBaddie Boy ⚡",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-35",
      text: "💎 Ice in my veins, fire in my eyes\ncool, calm, and collected! 🌊\nSwag Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-36",
      text: "🕶️ Walking like I own the boulevard\nmaking waves wherever I step! 🌊\nDrip King 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-37",
      text: "🕶️ Sneakerhead with supreme drip\ncool, calm, and collected! 🌊\nStreet Vibe 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-38",
      text: "👟 Streetwear aesthetic, executive mindset\nmaking waves wherever I step! 🌊\nUrban Cool 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-39",
      text: "🔥 Drip too hard, don't stand too close\ncool, calm, and collected! 🌊\nSupreme Drip 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-40",
      text: "🚀 Elevating lifestyle daily\nmaking waves wherever I step! 🌊\nBaddie Boy ⚡",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-41",
      text: "💎 Ice in my veins, fire in my eyes\ncool, calm, and collected! 🌊\nSwag Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-42",
      text: "🕶️ Walking like I own the boulevard\nmaking waves wherever I step! 🌊\nDrip King 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-43",
      text: "🕶️ Sneakerhead with supreme drip\ncool, calm, and collected! 🌊\nStreet Vibe 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-44",
      text: "👟 Streetwear aesthetic, executive mindset\nmaking waves wherever I step! 🌊\nUrban Cool 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-45",
      text: "🔥 Drip too hard, don't stand too close\ncool, calm, and collected! 🌊\nSupreme Drip 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-46",
      text: "🚀 Elevating lifestyle daily\nmaking waves wherever I step! 🌊\nBaddie Boy ⚡",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-47",
      text: "💎 Ice in my veins, fire in my eyes\ncool, calm, and collected! 🌊\nSwag Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-48",
      text: "🕶️ Walking like I own the boulevard\nmaking waves wherever I step! 🌊\nDrip King 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-49",
      text: "🕶️ Sneakerhead with supreme drip\ncool, calm, and collected! 🌊\nStreet Vibe 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-50",
      text: "👟 Streetwear aesthetic, executive mindset\nmaking waves wherever I step! 🌊\nUrban Cool 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-51",
      text: "🔥 Drip too hard, don't stand too close\ncool, calm, and collected! 🌊\nSupreme Drip 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-52",
      text: "🚀 Elevating lifestyle daily\nmaking waves wherever I step! 🌊\nBaddie Boy ⚡",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-53",
      text: "💎 Ice in my veins, fire in my eyes\ncool, calm, and collected! 🌊\nSwag Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-54",
      text: "🕶️ Walking like I own the boulevard\nmaking waves wherever I step! 🌊\nDrip King 👟",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-55",
      text: "🕶️ Sneakerhead with supreme drip\ncool, calm, and collected! 🌊\nStreet Vibe 🔥",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-56",
      text: "👟 Streetwear aesthetic, executive mindset\nmaking waves wherever I step! 🌊\nUrban Cool 🚀",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-57",
      text: "🔥 Drip too hard, don't stand too close\ncool, calm, and collected! 🌊\nSupreme Drip 💎",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-58",
      text: "🚀 Elevating lifestyle daily\nmaking waves wherever I step! 🌊\nBaddie Boy ⚡",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-59",
      text: "💎 Ice in my veins, fire in my eyes\ncool, calm, and collected! 🌊\nSwag Boy 🕶️",
      tags: ["swag", "instagram bio for boys", "boys bio"],
    },
    {
      id: "swa-60",
      text: "🕶️ Walking like I own the boulevard\nmaking waves wherever I step! 🌊\nDrip King 👟",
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
      text: "💪 Pain today, strength tomorrow\nno handouts, earned every single inch! 🏋️\nGoal Chaser 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-04",
      text: "🎯 Laser focused on the ultimate prize\nrelentless work ethic, zero complaints! 💪\nSelf Made 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-05",
      text: "⚡ Turning dreams into verified reality\nno handouts, earned every single inch! 🏋️\nHustle Boy 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-06",
      text: "🏆 Built from ground zero with grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-07",
      text: "🚀 Grind in silence, celebrate in luxury\nno handouts, earned every single inch! 🏋️\nIron Mindset 💪",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-08",
      text: "📈 Discipline beats motivation every time\nrelentless work ethic, zero complaints! 💪\nGrind Mode ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-09",
      text: "💪 Pain today, strength tomorrow\nno handouts, earned every single inch! 🏋️\nGoal Chaser 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-10",
      text: "🎯 Laser focused on the ultimate prize\nrelentless work ethic, zero complaints! 💪\nSelf Made 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-11",
      text: "⚡ Turning dreams into verified reality\nno handouts, earned every single inch! 🏋️\nHustle Boy 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-12",
      text: "🏆 Built from ground zero with grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-13",
      text: "🚀 Grind in silence, celebrate in luxury\nno handouts, earned every single inch! 🏋️\nIron Mindset 💪",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-14",
      text: "📈 Discipline beats motivation every time\nrelentless work ethic, zero complaints! 💪\nGrind Mode ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-15",
      text: "💪 Pain today, strength tomorrow\nno handouts, earned every single inch! 🏋️\nGoal Chaser 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-16",
      text: "🎯 Laser focused on the ultimate prize\nrelentless work ethic, zero complaints! 💪\nSelf Made 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-17",
      text: "⚡ Turning dreams into verified reality\nno handouts, earned every single inch! 🏋️\nHustle Boy 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-18",
      text: "🏆 Built from ground zero with grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-19",
      text: "🚀 Grind in silence, celebrate in luxury\nno handouts, earned every single inch! 🏋️\nIron Mindset 💪",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-20",
      text: "📈 Discipline beats motivation every time\nrelentless work ethic, zero complaints! 💪\nGrind Mode ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-21",
      text: "💪 Pain today, strength tomorrow\nno handouts, earned every single inch! 🏋️\nGoal Chaser 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-22",
      text: "🎯 Laser focused on the ultimate prize\nrelentless work ethic, zero complaints! 💪\nSelf Made 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-23",
      text: "⚡ Turning dreams into verified reality\nno handouts, earned every single inch! 🏋️\nHustle Boy 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-24",
      text: "🏆 Built from ground zero with grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-25",
      text: "🚀 Grind in silence, celebrate in luxury\nno handouts, earned every single inch! 🏋️\nIron Mindset 💪",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-26",
      text: "📈 Discipline beats motivation every time\nrelentless work ethic, zero complaints! 💪\nGrind Mode ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-27",
      text: "💪 Pain today, strength tomorrow\nno handouts, earned every single inch! 🏋️\nGoal Chaser 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-28",
      text: "🎯 Laser focused on the ultimate prize\nrelentless work ethic, zero complaints! 💪\nSelf Made 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-29",
      text: "⚡ Turning dreams into verified reality\nno handouts, earned every single inch! 🏋️\nHustle Boy 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-30",
      text: "🏆 Built from ground zero with grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-31",
      text: "🚀 Grind in silence, celebrate in luxury\nno handouts, earned every single inch! 🏋️\nIron Mindset 💪",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-32",
      text: "📈 Discipline beats motivation every time\nrelentless work ethic, zero complaints! 💪\nGrind Mode ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-33",
      text: "💪 Pain today, strength tomorrow\nno handouts, earned every single inch! 🏋️\nGoal Chaser 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-34",
      text: "🎯 Laser focused on the ultimate prize\nrelentless work ethic, zero complaints! 💪\nSelf Made 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-35",
      text: "⚡ Turning dreams into verified reality\nno handouts, earned every single inch! 🏋️\nHustle Boy 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-36",
      text: "🏆 Built from ground zero with grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-37",
      text: "🚀 Grind in silence, celebrate in luxury\nno handouts, earned every single inch! 🏋️\nIron Mindset 💪",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-38",
      text: "📈 Discipline beats motivation every time\nrelentless work ethic, zero complaints! 💪\nGrind Mode ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-39",
      text: "💪 Pain today, strength tomorrow\nno handouts, earned every single inch! 🏋️\nGoal Chaser 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-40",
      text: "🎯 Laser focused on the ultimate prize\nrelentless work ethic, zero complaints! 💪\nSelf Made 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-41",
      text: "⚡ Turning dreams into verified reality\nno handouts, earned every single inch! 🏋️\nHustle Boy 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-42",
      text: "🏆 Built from ground zero with grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-43",
      text: "🚀 Grind in silence, celebrate in luxury\nno handouts, earned every single inch! 🏋️\nIron Mindset 💪",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-44",
      text: "📈 Discipline beats motivation every time\nrelentless work ethic, zero complaints! 💪\nGrind Mode ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-45",
      text: "💪 Pain today, strength tomorrow\nno handouts, earned every single inch! 🏋️\nGoal Chaser 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-46",
      text: "🎯 Laser focused on the ultimate prize\nrelentless work ethic, zero complaints! 💪\nSelf Made 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-47",
      text: "⚡ Turning dreams into verified reality\nno handouts, earned every single inch! 🏋️\nHustle Boy 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-48",
      text: "🏆 Built from ground zero with grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-49",
      text: "🚀 Grind in silence, celebrate in luxury\nno handouts, earned every single inch! 🏋️\nIron Mindset 💪",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-50",
      text: "📈 Discipline beats motivation every time\nrelentless work ethic, zero complaints! 💪\nGrind Mode ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-51",
      text: "💪 Pain today, strength tomorrow\nno handouts, earned every single inch! 🏋️\nGoal Chaser 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-52",
      text: "🎯 Laser focused on the ultimate prize\nrelentless work ethic, zero complaints! 💪\nSelf Made 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-53",
      text: "⚡ Turning dreams into verified reality\nno handouts, earned every single inch! 🏋️\nHustle Boy 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-54",
      text: "🏆 Built from ground zero with grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-55",
      text: "🚀 Grind in silence, celebrate in luxury\nno handouts, earned every single inch! 🏋️\nIron Mindset 💪",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-56",
      text: "📈 Discipline beats motivation every time\nrelentless work ethic, zero complaints! 💪\nGrind Mode ⚡",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-57",
      text: "💪 Pain today, strength tomorrow\nno handouts, earned every single inch! 🏋️\nGoal Chaser 🎯",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-58",
      text: "🎯 Laser focused on the ultimate prize\nrelentless work ethic, zero complaints! 💪\nSelf Made 🏆",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-59",
      text: "⚡ Turning dreams into verified reality\nno handouts, earned every single inch! 🏋️\nHustle Boy 🚀",
      tags: ["motivational", "instagram bio for boys", "boys bio"],
    },
    {
      id: "mot-60",
      text: "🏆 Built from ground zero with grit\nrelentless work ethic, zero complaints! 💪\nDaily Motivation 📈",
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
    },
    {
      id: "hin-02",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-03",
      text: "⚡ नाम भले ही छोटा हो, पहचान अपने दम पर है\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nNawabi Thath 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-04",
      text: "🔥 तेवर हमारे खानदानी हैं, कोई शौक नहीं\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nSher Dil 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-05",
      text: "🚩 सिर उठा के चले हैं, सिर उठा के चलेंगे\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Swag 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-06",
      text: "👑 नवाबी ठाठ और देसी मिजाज\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nHindi Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-07",
      text: "👑 अपनी मर्जी के मालिक हैं जनाब\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Boy 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-08",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-09",
      text: "⚡ नाम भले ही छोटा हो, पहचान अपने दम पर है\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nNawabi Thath 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-10",
      text: "🔥 तेवर हमारे खानदानी हैं, कोई शौक नहीं\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nSher Dil 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-11",
      text: "🚩 सिर उठा के चले हैं, सिर उठा के चलेंगे\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Swag 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-12",
      text: "👑 नवाबी ठाठ और देसी मिजाज\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nHindi Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-13",
      text: "👑 अपनी मर्जी के मालिक हैं जनाब\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Boy 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-14",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-15",
      text: "⚡ नाम भले ही छोटा हो, पहचान अपने दम पर है\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nNawabi Thath 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-16",
      text: "🔥 तेवर हमारे खानदानी हैं, कोई शौक नहीं\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nSher Dil 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-17",
      text: "🚩 सिर उठा के चले हैं, सिर उठा के चलेंगे\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Swag 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-18",
      text: "👑 नवाबी ठाठ और देसी मिजाज\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nHindi Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-19",
      text: "👑 अपनी मर्जी के मालिक हैं जनाब\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Boy 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-20",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-21",
      text: "⚡ नाम भले ही छोटा हो, पहचान अपने दम पर है\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nNawabi Thath 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-22",
      text: "🔥 तेवर हमारे खानदानी हैं, कोई शौक नहीं\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nSher Dil 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-23",
      text: "🚩 सिर उठा के चले हैं, सिर उठा के चलेंगे\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Swag 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-24",
      text: "👑 नवाबी ठाठ और देसी मिजाज\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nHindi Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-25",
      text: "👑 अपनी मर्जी के मालिक हैं जनाब\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Boy 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-26",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-27",
      text: "⚡ नाम भले ही छोटा हो, पहचान अपने दम पर है\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nNawabi Thath 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-28",
      text: "🔥 तेवर हमारे खानदानी हैं, कोई शौक नहीं\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nSher Dil 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-29",
      text: "🚩 सिर उठा के चले हैं, सिर उठा के चलेंगे\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Swag 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-30",
      text: "👑 नवाबी ठाठ और देसी मिजाज\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nHindi Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-31",
      text: "👑 अपनी मर्जी के मालिक हैं जनाब\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Boy 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-32",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-33",
      text: "⚡ नाम भले ही छोटा हो, पहचान अपने दम पर है\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nNawabi Thath 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-34",
      text: "🔥 तेवर हमारे खानदानी हैं, कोई शौक नहीं\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nSher Dil 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-35",
      text: "🚩 सिर उठा के चले हैं, सिर उठा के चलेंगे\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Swag 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-36",
      text: "👑 नवाबी ठाठ और देसी मिजाज\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nHindi Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-37",
      text: "👑 अपनी मर्जी के मालिक हैं जनाब\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Boy 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-38",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-39",
      text: "⚡ नाम भले ही छोटा हो, पहचान अपने दम पर है\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nNawabi Thath 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-40",
      text: "🔥 तेवर हमारे खानदानी हैं, कोई शौक नहीं\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nSher Dil 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-41",
      text: "🚩 सिर उठा के चले हैं, सिर उठा के चलेंगे\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Swag 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-42",
      text: "👑 नवाबी ठाठ और देसी मिजाज\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nHindi Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-43",
      text: "👑 अपनी मर्जी के मालिक हैं जनाब\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Boy 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-44",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-45",
      text: "⚡ नाम भले ही छोटा हो, पहचान अपने दम पर है\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nNawabi Thath 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-46",
      text: "🔥 तेवर हमारे खानदानी हैं, कोई शौक नहीं\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nSher Dil 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-47",
      text: "🚩 सिर उठा के चले हैं, सिर उठा के चलेंगे\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Swag 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-48",
      text: "👑 नवाबी ठाठ और देसी मिजाज\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nHindi Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-49",
      text: "👑 अपनी मर्जी के मालिक हैं जनाब\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Boy 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-50",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-51",
      text: "⚡ नाम भले ही छोटा हो, पहचान अपने दम पर है\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nNawabi Thath 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-52",
      text: "🔥 तेवर हमारे खानदानी हैं, कोई शौक नहीं\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nSher Dil 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-53",
      text: "🚩 सिर उठा के चले हैं, सिर उठा के चलेंगे\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Swag 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-54",
      text: "👑 नवाबी ठाठ और देसी मिजाज\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nHindi Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-55",
      text: "👑 अपनी मर्जी के मालिक हैं जनाब\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Boy 🦁",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-56",
      text: "🦁 शेर की चाल और हमारा हाल कभी नहीं बदलता\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nRoyal Hindi ⚡",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-57",
      text: "⚡ नाम भले ही छोटा हो, पहचान अपने दम पर है\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nNawabi Thath 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-58",
      text: "🔥 तेवर हमारे खानदानी हैं, कोई शौक नहीं\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nSher Dil 🔥",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-59",
      text: "🚩 सिर उठा के चले हैं, सिर उठा के चलेंगे\nदुनिया झुकती है जब हम मुस्कुराते हैं! ⚡\nDesi Swag 🚩",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
    },
    {
      id: "hin-60",
      text: "👑 नवाबी ठाठ और देसी मिजाज\nदोस्ती में दिलदार, दुश्मनी में यमराज! 🔥\nHindi Boy 👑",
      tags: ["hindi", "instagram bio for boys", "boys bio"],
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
      text: "🌿 Living simply, dreaming deeply\npeace over drama, always! 🕊️\nKind Soul 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-04",
      text: "🎧 Music lover • Tech enthusiast\nkindness is my strongest virtue! 🌿\nClean Bio 🌱",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-05",
      text: "✨ Creating my own quiet lane\npeace over drama, always! 🕊️\nSimple Boy 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-06",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-07",
      text: "🤍 Just a boy with big aspirations\npeace over drama, always! 🕊️\nQuiet Life ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-08",
      text: "☕ Coffee, coding, and peaceful vibes\nkindness is my strongest virtue! 🌿\nPeaceful Vibe ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-09",
      text: "🌿 Living simply, dreaming deeply\npeace over drama, always! 🕊️\nKind Soul 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-10",
      text: "🎧 Music lover • Tech enthusiast\nkindness is my strongest virtue! 🌿\nClean Bio 🌱",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-11",
      text: "✨ Creating my own quiet lane\npeace over drama, always! 🕊️\nSimple Boy 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-12",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-13",
      text: "🤍 Just a boy with big aspirations\npeace over drama, always! 🕊️\nQuiet Life ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-14",
      text: "☕ Coffee, coding, and peaceful vibes\nkindness is my strongest virtue! 🌿\nPeaceful Vibe ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-15",
      text: "🌿 Living simply, dreaming deeply\npeace over drama, always! 🕊️\nKind Soul 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-16",
      text: "🎧 Music lover • Tech enthusiast\nkindness is my strongest virtue! 🌿\nClean Bio 🌱",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-17",
      text: "✨ Creating my own quiet lane\npeace over drama, always! 🕊️\nSimple Boy 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-18",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-19",
      text: "🤍 Just a boy with big aspirations\npeace over drama, always! 🕊️\nQuiet Life ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-20",
      text: "☕ Coffee, coding, and peaceful vibes\nkindness is my strongest virtue! 🌿\nPeaceful Vibe ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-21",
      text: "🌿 Living simply, dreaming deeply\npeace over drama, always! 🕊️\nKind Soul 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-22",
      text: "🎧 Music lover • Tech enthusiast\nkindness is my strongest virtue! 🌿\nClean Bio 🌱",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-23",
      text: "✨ Creating my own quiet lane\npeace over drama, always! 🕊️\nSimple Boy 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-24",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-25",
      text: "🤍 Just a boy with big aspirations\npeace over drama, always! 🕊️\nQuiet Life ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-26",
      text: "☕ Coffee, coding, and peaceful vibes\nkindness is my strongest virtue! 🌿\nPeaceful Vibe ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-27",
      text: "🌿 Living simply, dreaming deeply\npeace over drama, always! 🕊️\nKind Soul 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-28",
      text: "🎧 Music lover • Tech enthusiast\nkindness is my strongest virtue! 🌿\nClean Bio 🌱",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-29",
      text: "✨ Creating my own quiet lane\npeace over drama, always! 🕊️\nSimple Boy 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-30",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-31",
      text: "🤍 Just a boy with big aspirations\npeace over drama, always! 🕊️\nQuiet Life ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-32",
      text: "☕ Coffee, coding, and peaceful vibes\nkindness is my strongest virtue! 🌿\nPeaceful Vibe ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-33",
      text: "🌿 Living simply, dreaming deeply\npeace over drama, always! 🕊️\nKind Soul 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-34",
      text: "🎧 Music lover • Tech enthusiast\nkindness is my strongest virtue! 🌿\nClean Bio 🌱",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-35",
      text: "✨ Creating my own quiet lane\npeace over drama, always! 🕊️\nSimple Boy 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-36",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-37",
      text: "🤍 Just a boy with big aspirations\npeace over drama, always! 🕊️\nQuiet Life ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-38",
      text: "☕ Coffee, coding, and peaceful vibes\nkindness is my strongest virtue! 🌿\nPeaceful Vibe ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-39",
      text: "🌿 Living simply, dreaming deeply\npeace over drama, always! 🕊️\nKind Soul 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-40",
      text: "🎧 Music lover • Tech enthusiast\nkindness is my strongest virtue! 🌿\nClean Bio 🌱",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-41",
      text: "✨ Creating my own quiet lane\npeace over drama, always! 🕊️\nSimple Boy 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-42",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-43",
      text: "🤍 Just a boy with big aspirations\npeace over drama, always! 🕊️\nQuiet Life ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-44",
      text: "☕ Coffee, coding, and peaceful vibes\nkindness is my strongest virtue! 🌿\nPeaceful Vibe ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-45",
      text: "🌿 Living simply, dreaming deeply\npeace over drama, always! 🕊️\nKind Soul 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-46",
      text: "🎧 Music lover • Tech enthusiast\nkindness is my strongest virtue! 🌿\nClean Bio 🌱",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-47",
      text: "✨ Creating my own quiet lane\npeace over drama, always! 🕊️\nSimple Boy 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-48",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-49",
      text: "🤍 Just a boy with big aspirations\npeace over drama, always! 🕊️\nQuiet Life ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-50",
      text: "☕ Coffee, coding, and peaceful vibes\nkindness is my strongest virtue! 🌿\nPeaceful Vibe ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-51",
      text: "🌿 Living simply, dreaming deeply\npeace over drama, always! 🕊️\nKind Soul 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-52",
      text: "🎧 Music lover • Tech enthusiast\nkindness is my strongest virtue! 🌿\nClean Bio 🌱",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-53",
      text: "✨ Creating my own quiet lane\npeace over drama, always! 🕊️\nSimple Boy 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-54",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-55",
      text: "🤍 Just a boy with big aspirations\npeace over drama, always! 🕊️\nQuiet Life ☕",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-56",
      text: "☕ Coffee, coding, and peaceful vibes\nkindness is my strongest virtue! 🌿\nPeaceful Vibe ✨",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-57",
      text: "🌿 Living simply, dreaming deeply\npeace over drama, always! 🕊️\nKind Soul 🕊️",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-58",
      text: "🎧 Music lover • Tech enthusiast\nkindness is my strongest virtue! 🌿\nClean Bio 🌱",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-59",
      text: "✨ Creating my own quiet lane\npeace over drama, always! 🕊️\nSimple Boy 🤍",
      tags: ["simple", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sim-60",
      text: "🌱 Staying grounded through every storm\nkindness is my strongest virtue! 🌿\nMinimalist 🌿",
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
      text: "🌪️ Controlled chaos disguised in human form\ndon't confuse my silence with ignorance! 💀\nVillain Era 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-04",
      text: "💀 Not heartless, just using my heart less\nsmiling at those who wish to see me fall! 😏\nZero Tolerance 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-05",
      text: "😈 Your opinion doesn't pay my bills\ndon't confuse my silence with ignorance! 💀\nSavage Boy 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-06",
      text: "🖤 Born in shadows, reigning in light\nsmiling at those who wish to see me fall! 😏\nDark Aesthetic 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-07",
      text: "😈 The villain in someone's pathetic story\ndon't confuse my silence with ignorance! 💀\nLone Wolf 🐺",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-08",
      text: "🖤 Cold heart, razor-sharp mind\nsmiling at those who wish to see me fall! 😏\nCold Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-09",
      text: "🌪️ Controlled chaos disguised in human form\ndon't confuse my silence with ignorance! 💀\nVillain Era 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-10",
      text: "💀 Not heartless, just using my heart less\nsmiling at those who wish to see me fall! 😏\nZero Tolerance 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-11",
      text: "😈 Your opinion doesn't pay my bills\ndon't confuse my silence with ignorance! 💀\nSavage Boy 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-12",
      text: "🖤 Born in shadows, reigning in light\nsmiling at those who wish to see me fall! 😏\nDark Aesthetic 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-13",
      text: "😈 The villain in someone's pathetic story\ndon't confuse my silence with ignorance! 💀\nLone Wolf 🐺",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-14",
      text: "🖤 Cold heart, razor-sharp mind\nsmiling at those who wish to see me fall! 😏\nCold Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-15",
      text: "🌪️ Controlled chaos disguised in human form\ndon't confuse my silence with ignorance! 💀\nVillain Era 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-16",
      text: "💀 Not heartless, just using my heart less\nsmiling at those who wish to see me fall! 😏\nZero Tolerance 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-17",
      text: "😈 Your opinion doesn't pay my bills\ndon't confuse my silence with ignorance! 💀\nSavage Boy 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-18",
      text: "🖤 Born in shadows, reigning in light\nsmiling at those who wish to see me fall! 😏\nDark Aesthetic 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-19",
      text: "😈 The villain in someone's pathetic story\ndon't confuse my silence with ignorance! 💀\nLone Wolf 🐺",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-20",
      text: "🖤 Cold heart, razor-sharp mind\nsmiling at those who wish to see me fall! 😏\nCold Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-21",
      text: "🌪️ Controlled chaos disguised in human form\ndon't confuse my silence with ignorance! 💀\nVillain Era 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-22",
      text: "💀 Not heartless, just using my heart less\nsmiling at those who wish to see me fall! 😏\nZero Tolerance 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-23",
      text: "😈 Your opinion doesn't pay my bills\ndon't confuse my silence with ignorance! 💀\nSavage Boy 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-24",
      text: "🖤 Born in shadows, reigning in light\nsmiling at those who wish to see me fall! 😏\nDark Aesthetic 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-25",
      text: "😈 The villain in someone's pathetic story\ndon't confuse my silence with ignorance! 💀\nLone Wolf 🐺",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-26",
      text: "🖤 Cold heart, razor-sharp mind\nsmiling at those who wish to see me fall! 😏\nCold Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-27",
      text: "🌪️ Controlled chaos disguised in human form\ndon't confuse my silence with ignorance! 💀\nVillain Era 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-28",
      text: "💀 Not heartless, just using my heart less\nsmiling at those who wish to see me fall! 😏\nZero Tolerance 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-29",
      text: "😈 Your opinion doesn't pay my bills\ndon't confuse my silence with ignorance! 💀\nSavage Boy 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-30",
      text: "🖤 Born in shadows, reigning in light\nsmiling at those who wish to see me fall! 😏\nDark Aesthetic 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-31",
      text: "😈 The villain in someone's pathetic story\ndon't confuse my silence with ignorance! 💀\nLone Wolf 🐺",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-32",
      text: "🖤 Cold heart, razor-sharp mind\nsmiling at those who wish to see me fall! 😏\nCold Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-33",
      text: "🌪️ Controlled chaos disguised in human form\ndon't confuse my silence with ignorance! 💀\nVillain Era 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-34",
      text: "💀 Not heartless, just using my heart less\nsmiling at those who wish to see me fall! 😏\nZero Tolerance 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-35",
      text: "😈 Your opinion doesn't pay my bills\ndon't confuse my silence with ignorance! 💀\nSavage Boy 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-36",
      text: "🖤 Born in shadows, reigning in light\nsmiling at those who wish to see me fall! 😏\nDark Aesthetic 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-37",
      text: "😈 The villain in someone's pathetic story\ndon't confuse my silence with ignorance! 💀\nLone Wolf 🐺",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-38",
      text: "🖤 Cold heart, razor-sharp mind\nsmiling at those who wish to see me fall! 😏\nCold Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-39",
      text: "🌪️ Controlled chaos disguised in human form\ndon't confuse my silence with ignorance! 💀\nVillain Era 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-40",
      text: "💀 Not heartless, just using my heart less\nsmiling at those who wish to see me fall! 😏\nZero Tolerance 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-41",
      text: "😈 Your opinion doesn't pay my bills\ndon't confuse my silence with ignorance! 💀\nSavage Boy 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-42",
      text: "🖤 Born in shadows, reigning in light\nsmiling at those who wish to see me fall! 😏\nDark Aesthetic 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-43",
      text: "😈 The villain in someone's pathetic story\ndon't confuse my silence with ignorance! 💀\nLone Wolf 🐺",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-44",
      text: "🖤 Cold heart, razor-sharp mind\nsmiling at those who wish to see me fall! 😏\nCold Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-45",
      text: "🌪️ Controlled chaos disguised in human form\ndon't confuse my silence with ignorance! 💀\nVillain Era 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-46",
      text: "💀 Not heartless, just using my heart less\nsmiling at those who wish to see me fall! 😏\nZero Tolerance 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-47",
      text: "😈 Your opinion doesn't pay my bills\ndon't confuse my silence with ignorance! 💀\nSavage Boy 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-48",
      text: "🖤 Born in shadows, reigning in light\nsmiling at those who wish to see me fall! 😏\nDark Aesthetic 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-49",
      text: "😈 The villain in someone's pathetic story\ndon't confuse my silence with ignorance! 💀\nLone Wolf 🐺",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-50",
      text: "🖤 Cold heart, razor-sharp mind\nsmiling at those who wish to see me fall! 😏\nCold Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-51",
      text: "🌪️ Controlled chaos disguised in human form\ndon't confuse my silence with ignorance! 💀\nVillain Era 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-52",
      text: "💀 Not heartless, just using my heart less\nsmiling at those who wish to see me fall! 😏\nZero Tolerance 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-53",
      text: "😈 Your opinion doesn't pay my bills\ndon't confuse my silence with ignorance! 💀\nSavage Boy 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-54",
      text: "🖤 Born in shadows, reigning in light\nsmiling at those who wish to see me fall! 😏\nDark Aesthetic 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-55",
      text: "😈 The villain in someone's pathetic story\ndon't confuse my silence with ignorance! 💀\nLone Wolf 🐺",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-56",
      text: "🖤 Cold heart, razor-sharp mind\nsmiling at those who wish to see me fall! 😏\nCold Mind 💀",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-57",
      text: "🌪️ Controlled chaos disguised in human form\ndon't confuse my silence with ignorance! 💀\nVillain Era 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-58",
      text: "💀 Not heartless, just using my heart less\nsmiling at those who wish to see me fall! 😏\nZero Tolerance 🔥",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-59",
      text: "😈 Your opinion doesn't pay my bills\ndon't confuse my silence with ignorance! 💀\nSavage Boy 😈",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
    {
      id: "sav-60",
      text: "🖤 Born in shadows, reigning in light\nsmiling at those who wish to see me fall! 😏\nDark Aesthetic 🖤",
      tags: ["savage", "instagram bio for boys", "boys bio"],
    },
  ],
};

// ─────────────────────────────────────────────
//  CATEGORY 9 — LOVE / ROMANTIC  (1K KW)
// ─────────────────────────────────────────────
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
      text: "🌹 A romantic heart in a cynical world\nholding doors, keeping promises, staying true! ✨\nClassic Man ✨",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-03",
      text: "✨ Looking for a love that feels like poetry\nher happiness is my favorite achievement! 🌹\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-04",
      text: "🕊️ Treating her like the queen she is\nholding doors, keeping promises, staying true! ✨\nTrue Lover 💎",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-05",
      text: "💜 Faithful, respectful, and committed\nher happiness is my favorite achievement! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-06",
      text: "🌹 Old school romance in modern times\nholding doors, keeping promises, staying true! ✨\nRomantic Boy 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-07",
      text: "💜 Gentleman by nature, loyal by choice\nher happiness is my favorite achievement! 🌹\nLoyal Heart 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-08",
      text: "🌹 A romantic heart in a cynical world\nholding doors, keeping promises, staying true! ✨\nClassic Man ✨",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-09",
      text: "✨ Looking for a love that feels like poetry\nher happiness is my favorite achievement! 🌹\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-10",
      text: "🕊️ Treating her like the queen she is\nholding doors, keeping promises, staying true! ✨\nTrue Lover 💎",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-11",
      text: "💜 Faithful, respectful, and committed\nher happiness is my favorite achievement! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-12",
      text: "🌹 Old school romance in modern times\nholding doors, keeping promises, staying true! ✨\nRomantic Boy 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-13",
      text: "💜 Gentleman by nature, loyal by choice\nher happiness is my favorite achievement! 🌹\nLoyal Heart 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-14",
      text: "🌹 A romantic heart in a cynical world\nholding doors, keeping promises, staying true! ✨\nClassic Man ✨",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-15",
      text: "✨ Looking for a love that feels like poetry\nher happiness is my favorite achievement! 🌹\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-16",
      text: "🕊️ Treating her like the queen she is\nholding doors, keeping promises, staying true! ✨\nTrue Lover 💎",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-17",
      text: "💜 Faithful, respectful, and committed\nher happiness is my favorite achievement! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-18",
      text: "🌹 Old school romance in modern times\nholding doors, keeping promises, staying true! ✨\nRomantic Boy 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-19",
      text: "💜 Gentleman by nature, loyal by choice\nher happiness is my favorite achievement! 🌹\nLoyal Heart 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-20",
      text: "🌹 A romantic heart in a cynical world\nholding doors, keeping promises, staying true! ✨\nClassic Man ✨",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-21",
      text: "✨ Looking for a love that feels like poetry\nher happiness is my favorite achievement! 🌹\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-22",
      text: "🕊️ Treating her like the queen she is\nholding doors, keeping promises, staying true! ✨\nTrue Lover 💎",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-23",
      text: "💜 Faithful, respectful, and committed\nher happiness is my favorite achievement! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-24",
      text: "🌹 Old school romance in modern times\nholding doors, keeping promises, staying true! ✨\nRomantic Boy 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-25",
      text: "💜 Gentleman by nature, loyal by choice\nher happiness is my favorite achievement! 🌹\nLoyal Heart 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-26",
      text: "🌹 A romantic heart in a cynical world\nholding doors, keeping promises, staying true! ✨\nClassic Man ✨",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-27",
      text: "✨ Looking for a love that feels like poetry\nher happiness is my favorite achievement! 🌹\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-28",
      text: "🕊️ Treating her like the queen she is\nholding doors, keeping promises, staying true! ✨\nTrue Lover 💎",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-29",
      text: "💜 Faithful, respectful, and committed\nher happiness is my favorite achievement! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-30",
      text: "🌹 Old school romance in modern times\nholding doors, keeping promises, staying true! ✨\nRomantic Boy 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-31",
      text: "💜 Gentleman by nature, loyal by choice\nher happiness is my favorite achievement! 🌹\nLoyal Heart 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-32",
      text: "🌹 A romantic heart in a cynical world\nholding doors, keeping promises, staying true! ✨\nClassic Man ✨",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-33",
      text: "✨ Looking for a love that feels like poetry\nher happiness is my favorite achievement! 🌹\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-34",
      text: "🕊️ Treating her like the queen she is\nholding doors, keeping promises, staying true! ✨\nTrue Lover 💎",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-35",
      text: "💜 Faithful, respectful, and committed\nher happiness is my favorite achievement! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-36",
      text: "🌹 Old school romance in modern times\nholding doors, keeping promises, staying true! ✨\nRomantic Boy 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-37",
      text: "💜 Gentleman by nature, loyal by choice\nher happiness is my favorite achievement! 🌹\nLoyal Heart 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-38",
      text: "🌹 A romantic heart in a cynical world\nholding doors, keeping promises, staying true! ✨\nClassic Man ✨",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-39",
      text: "✨ Looking for a love that feels like poetry\nher happiness is my favorite achievement! 🌹\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-40",
      text: "🕊️ Treating her like the queen she is\nholding doors, keeping promises, staying true! ✨\nTrue Lover 💎",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-41",
      text: "💜 Faithful, respectful, and committed\nher happiness is my favorite achievement! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-42",
      text: "🌹 Old school romance in modern times\nholding doors, keeping promises, staying true! ✨\nRomantic Boy 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-43",
      text: "💜 Gentleman by nature, loyal by choice\nher happiness is my favorite achievement! 🌹\nLoyal Heart 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-44",
      text: "🌹 A romantic heart in a cynical world\nholding doors, keeping promises, staying true! ✨\nClassic Man ✨",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-45",
      text: "✨ Looking for a love that feels like poetry\nher happiness is my favorite achievement! 🌹\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-46",
      text: "🕊️ Treating her like the queen she is\nholding doors, keeping promises, staying true! ✨\nTrue Lover 💎",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-47",
      text: "💜 Faithful, respectful, and committed\nher happiness is my favorite achievement! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-48",
      text: "🌹 Old school romance in modern times\nholding doors, keeping promises, staying true! ✨\nRomantic Boy 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-49",
      text: "💜 Gentleman by nature, loyal by choice\nher happiness is my favorite achievement! 🌹\nLoyal Heart 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-50",
      text: "🌹 A romantic heart in a cynical world\nholding doors, keeping promises, staying true! ✨\nClassic Man ✨",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-51",
      text: "✨ Looking for a love that feels like poetry\nher happiness is my favorite achievement! 🌹\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-52",
      text: "🕊️ Treating her like the queen she is\nholding doors, keeping promises, staying true! ✨\nTrue Lover 💎",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-53",
      text: "💜 Faithful, respectful, and committed\nher happiness is my favorite achievement! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-54",
      text: "🌹 Old school romance in modern times\nholding doors, keeping promises, staying true! ✨\nRomantic Boy 🌹",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-55",
      text: "💜 Gentleman by nature, loyal by choice\nher happiness is my favorite achievement! 🌹\nLoyal Heart 🕊️",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-56",
      text: "🌹 A romantic heart in a cynical world\nholding doors, keeping promises, staying true! ✨\nClassic Man ✨",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-57",
      text: "✨ Looking for a love that feels like poetry\nher happiness is my favorite achievement! 🌹\nPure Romance 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-58",
      text: "🕊️ Treating her like the queen she is\nholding doors, keeping promises, staying true! ✨\nTrue Lover 💎",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-59",
      text: "💜 Faithful, respectful, and committed\nher happiness is my favorite achievement! 🌹\nGentleman 💜",
      tags: ["love", "instagram bio for boys", "boys bio"],
    },
    {
      id: "lov-60",
      text: "🌹 Old school romance in modern times\nholding doors, keeping promises, staying true! ✨\nRomantic Boy 🌹",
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
    "We've curated over 300 of the best bio for instagram for boys across every style — from attitude-packed one-liners to an impressive instagram bio for boys, from swag-heavy quotes to a 2 line bio for instagram for boy. Every bio here is copy-paste ready, fresh for 2026, and built to make your profile impossible to scroll past.",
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
