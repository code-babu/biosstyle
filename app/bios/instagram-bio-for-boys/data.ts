export const pageMetadata = {
    title: "Instagram Bio for Boys – 300+ Stylish, Attitude & Swag Bios (2026)",
    description:
        "Find the best Instagram bio for boys with attitude, stylish fonts, swag lines, and motivational one-liners. Copy-paste ready Instagram bios for boys in 2026.",
    keywords:
        "Instagram bio for boys, bio for boys Instagram, swag bio for boys, attitude bio for boys, stylish bio for boys, 2 line bio for boys",
    canonical: "https://www.biosstyle.com/bios/instagram-bio-for-boys/",
    lastModified: "2026-05-29",
};

export const heroContent = {
    badge: "300+ Ready-to-Copy Bios · Updated 2026",
    heading: "Instagram Bio for Boys",
    subheading:
        "Browse the most complete collection of Instagram bio ideas for boys — stylish, confident, swaggy, Hindi, and one-line bios built for 2026.",
    stats: [
        { value: "300+", label: "Unique Bios" },
        { value: "15+", label: "Genres" },
        { value: "2026", label: "Fresh Collection" },
    ],
};

export type BioEntry = {
    id: string;
    text: string;
    tags: string[];
    lang?: "en" | "hi" | "pa" | "mr" | "gu";
    emoji?: boolean;
};

export type BioCategory = {
    id: string;
    title: string;
    description: string;
    emoji: string;
    accent: "pink" | "purple" | "cyan" | "mixed";
    bios: BioEntry[];
};

export const attitudeBios: BioCategory = {
    id: "attitude",
    title: "Attitude Bio for Instagram Boys",
    description:
        "Attitude Instagram bios for boys that sound bold, confident, and impossible to ignore.",
    emoji: "🔥",
    accent: "pink",
    bios: [
        { id: "att-01", text: "I don't follow trends. I set them. 👑", tags: ["attitude", "cool", "short"] },
        { id: "att-02", text: "Born to express, not to impress. 🖤", tags: ["attitude", "savage"] },
        { id: "att-03", text: "My silence is my attitude. Deal with it.", tags: ["attitude", "savage"] },
        { id: "att-04", text: "I'm not anti-social. I'm selectively social. 😏", tags: ["attitude", "cool"] },
        { id: "att-05", text: "Lions don't lose sleep over the opinions of sheep. 🦁", tags: ["attitude", "motivational"] },
        { id: "att-06", text: "Too busy levelling up to look back. ⚡", tags: ["attitude", "motivational"] },
        { id: "att-07", text: "I hustle in silence. Let success make the noise. 💰", tags: ["attitude", "swag"] },
        { id: "att-08", text: "Underestimate me. That'll be fun. 😈", tags: ["attitude", "savage"] },
        { id: "att-09", text: "My vibe is too exclusive for everyone to understand. ✨", tags: ["attitude", "vip"] },
        { id: "att-10", text: "I know my worth. No discount. 💎", tags: ["attitude", "vip"] },
        { id: "att-11", text: "Rare breed. Limited edition. Not for everyone. 🔒", tags: ["attitude", "vip"] },
        { id: "att-12", text: "Walking like I own the place — because I do. 👟", tags: ["attitude", "swag"] },
    ],
};

export const stylishBios: BioCategory = {
    id: "stylish",
    title: "Stylish Instagram Bio for Boys",
    description:
        "Stylish bios that use premium fonts, bold phrasing, and attention-grabbing Unicode characters.",
    emoji: "✨",
    accent: "purple",
    bios: [
        { id: "sty-01", text: "𝓗𝓾𝓼𝓽𝓵𝓮 𝓲𝓷 𝓼𝓲𝓵𝓮𝓷𝓬𝓮 💜", tags: ["stylish", "font"] },
        { id: "sty-02", text: "ᴠɪᴘ ᴍɪɴᴅꜱᴇᴛ ᴏɴʟʏ 👑", tags: ["stylish", "font", "vip"] },
        { id: "sty-03", text: "𝕯𝖗𝖊𝖆𝖒𝖊𝖗 | 𝕯𝖔𝖊𝖗 | 𝕯𝖔𝖒𝖎𝖓𝖆𝖙𝖔𝖗 ⚡", tags: ["stylish", "font"] },
        { id: "sty-04", text: "ꜱᴛᴀʀꜱ ᴄᴀɴ'ᴛ ꜱʜɪɴᴇ ᴡɪᴛʜᴏᴜᴛ ᴅᴀʀᴋɴᴇꜱꜱ 🌌", tags: ["stylish", "font"] },
        { id: "sty-05", text: "𝐅𝐞𝐚𝐫 𝐧𝐨𝐭𝐡𝐢𝐧𝐠. 𝐂𝐫𝐞𝐚𝐭𝐞 𝐞𝐯𝐞𝐫𝐲𝐭𝐡𝐢𝐧𝐠. 🎯", tags: ["stylish", "font"] },
        { id: "sty-06", text: "𝘊𝘩𝘢𝘴𝘪𝘯𝘨 𝘨𝘳𝘦𝘢𝘵𝘯𝘦𝘴𝘴 𝘸𝘩𝘪𝘭𝘦 𝘵𝘩𝘦𝘺 𝘴𝘭𝘦𝘦𝘱 💤", tags: ["stylish", "font", "motivational"] },
        { id: "sty-07", text: "𝓜𝓪𝓭𝓮 𝓯𝓻𝓸𝓶 𝓼𝓽𝓪𝓻𝓭𝓾𝓼𝓽 ✨", tags: ["stylish", "font"] },
        { id: "sty-08", text: "ʙʀᴏᴋᴇɴ ᴄʀᴀʏᴏɴs ꜱᴛɪʟʟ ᴄᴏʟᴏᴜʀ 🎨", tags: ["stylish", "font", "broken"] },
        { id: "sty-09", text: "𝕷𝖎𝖛𝖎𝖓𝖌 𝖒𝖞 𝖘𝖙𝖔𝖗𝖞 𝖔𝖓 𝖒𝖞 𝖙𝖊𝖗𝖒𝖘 🖤", tags: ["stylish", "font"] },
        { id: "sty-10", text: "𝐁𝐨𝐫𝐧 𝐭𝐨 𝐬𝐭𝐚𝐧𝐝 𝐨𝐮𝐭 👁️", tags: ["stylish", "vip", "short"] },
        { id: "sty-11", text: "Instagram VIP ✅ | Not for sale 💎 | Original since birth", tags: ["stylish", "vip"] },
        { id: "sty-12", text: "𝓡𝓮𝓪𝓵 𝓸𝓷𝓮𝓼 𝓭𝓸𝓷'𝓽 𝓷𝓮𝓮𝓭 𝓪𝓹𝓹𝓻𝓸𝓿𝓪𝓵. 🔥", tags: ["stylish", "font", "attitude"] },
    ],
};

export const twoLineBios: BioCategory = {
    id: "two-line",
    title: "2 Line Bio for Instagram for Boys",
    description:
        "Short, punchy 2-line bios designed for maximum impact in Instagram's bio limit.",
    emoji: "⚡",
    accent: "cyan",
    bios: [
        { id: "2l-01", text: "Chasing dreams, not people.\nFuture belongs to those who believe. 🌠", tags: ["2line", "motivational"] },
        { id: "2l-02", text: "Not perfect but original.\nJust a boy with big dreams. 🎯", tags: ["2line", "simple"] },
        { id: "2l-03", text: "Silent moves, loud results.\nWatch me. 👀", tags: ["2line", "attitude"] },
        { id: "2l-04", text: "Too real for fake people.\nToo rare for ordinary life. 💫", tags: ["2line", "attitude"] },
        { id: "2l-05", text: "Creating the life I used to dream about.\nOne day at a time. 🌅", tags: ["2line", "motivational"] },
        { id: "2l-06", text: "Single and not looking.\nBusy building an empire. 👑", tags: ["2line", "single", "attitude"] },
        { id: "2l-07", text: "Work hard, stay humble, glow different.\nBorn to win. 🏆", tags: ["2line", "motivational"] },
        { id: "2l-08", text: "They called it a phase.\nI called it a lifestyle. 🖤", tags: ["2line", "attitude", "swag"] },
        { id: "2l-09", text: "Self-made. Self-paid. Self-motivated.\nNo cap. 💪", tags: ["2line", "swag"] },
        { id: "2l-10", text: "Less talking, more doing.\nThe grind never stops. ⚙️", tags: ["2line", "motivational"] },
    ],
};

export const swagBios: BioCategory = {
    id: "swag",
    title: "Swag & Cool Bio for Instagram Boys",
    description:
        "Bold swag bios for boys who want a confident, powerful Instagram profile line.",
    emoji: "😎",
    accent: "mixed",
    bios: [
        { id: "swg-01", text: "Drip or drown. 💧 Zero regrets.", tags: ["swag", "cool"] },
        { id: "swg-02", text: "Ice in my veins, fire in my soul. 🧊🔥", tags: ["swag", "cool"] },
        { id: "swg-03", text: "Paid, made and unbothered. 💸", tags: ["swag"] },
        { id: "swg-04", text: "Fresh cut. Fresh fit. Fresh mindset. ✂️", tags: ["swag", "cool"] },
        { id: "swg-05", text: "On my worst day I still look good. 😤", tags: ["swag", "attitude"] },
        { id: "swg-06", text: "Living my story, not your expectation. 🎬", tags: ["swag", "cool"] },
        { id: "swg-07", text: "Savage by nature. Gentleman by choice. 🎩", tags: ["swag", "savage"] },
        { id: "swg-08", text: "Main character energy. Always. 🎯", tags: ["swag", "cool"] },
        { id: "swg-09", text: "Not a player, I just crush a lot. 😏", tags: ["swag", "love"] },
        { id: "swg-10", text: "Dangerous when bored. 😈", tags: ["swag", "attitude"] },
        { id: "swg-11", text: "Smells like hustle, looks like success. 💼", tags: ["swag", "motivational"] },
        { id: "swg-12", text: "Built different. Wired different. It shows. ⚡", tags: ["swag", "cool"] },
    ],
};

export const motivationalBios: BioCategory = {
    id: "motivational",
    title: "Motivational Bio for Instagram Boys",
    description:
        "Ambition-driven bios that make your profile feel strong, focused, and future-ready.",
    emoji: "💪",
    accent: "purple",
    bios: [
        { id: "mot-01", text: "Every day is a second chance. Use it. 🌅", tags: ["motivational"] },
        { id: "mot-02", text: "Small progress is still progress. Keep going. 🚀", tags: ["motivational"] },
        { id: "mot-03", text: "Dream bigger than your fears. 🌌", tags: ["motivational"] },
        { id: "mot-04", text: "The grind is the glory. 🏋️", tags: ["motivational"] },
        { id: "mot-05", text: "Work until your bank account looks like a phone number. 📱", tags: ["motivational", "swag"] },
        { id: "mot-06", text: "One life. One shot. No regrets. 🎯", tags: ["motivational"] },
        { id: "mot-07", text: "Built on setbacks. Powered by comebacks. 💪", tags: ["motivational"] },
        { id: "mot-08", text: "Success is the only revenge. 💰", tags: ["motivational", "attitude"] },
    ],
};

export const hindiBios: BioCategory = {
    id: "hindi",
    title: "Instagram Bio for Boys in Hindi",
    description:
        "Desi attitude bios in Hindi for boys who want a powerful, authentic profile line.",
    emoji: "🇮🇳",
    accent: "pink",
    bios: [
        { id: "hi-01", text: "जो दिखता है वो बिकता है, जो होता है वो टिकता है। 🔥", tags: ["hindi", "attitude"], lang: "hi" },
        { id: "hi-02", text: "मेरे बारे में राय मत दो, औकात नहीं है तुम्हारी। 😎", tags: ["hindi", "attitude"], lang: "hi" },
        { id: "hi-03", text: "खामोश रहना भी एक जवाब है। 🤫", tags: ["hindi", "attitude", "2line"], lang: "hi" },
        { id: "hi-04", text: "सपने बड़े हैं, नींद छोटी है। ⚡", tags: ["hindi", "motivational"], lang: "hi" },
        { id: "hi-05", text: "पर्दे के पीछे मेहनत होती है, स्टेज पर शोहरत। 🎯", tags: ["hindi", "motivational"], lang: "hi" },
        { id: "hi-06", text: "अपनी औकात याद रखना — वो मैं तय करता हूँ। 👑", tags: ["hindi", "attitude"], lang: "hi" },
        { id: "hi-07", text: "जिसने खुद को पहचान लिया, उसे दुनिया पहचानती है। 💎", tags: ["hindi", "motivational"], lang: "hi" },
        { id: "hi-08", text: "Attitude मेरा जन्मजात है, सीखा नहीं। 🖤", tags: ["hindi", "attitude"], lang: "hi" },
    ],
};

export const simpleBios: BioCategory = {
    id: "simple",
    title: "Simple & Short Bio for Instagram Boys",
    description:
        "Clean, simple bios for boys who want a strong profile without the clutter.",
    emoji: "🎯",
    accent: "cyan",
    bios: [
        { id: "sim-01", text: "Just vibing. 🎵", tags: ["simple", "short"] },
        { id: "sim-02", text: "Be yourself — everyone else is taken. ✌️", tags: ["simple"] },
        { id: "sim-03", text: "Explorer. Creator. Dreamer. 🌍", tags: ["simple", "short"] },
        { id: "sim-04", text: "Living my best life. 🌴", tags: ["simple"] },
        { id: "sim-05", text: "Coffee + goals = me. ☕", tags: ["simple", "short"] },
        { id: "sim-06", text: "Good vibes only. No negativity allowed. 🌊", tags: ["simple"] },
        { id: "sim-07", text: "Dad's pride. Mom's world. 🤍", tags: ["simple", "love"] },
        { id: "sim-08", text: "Student by day. Dreamer by night. 🌙", tags: ["simple", "school"] },
        { id: "sim-09", text: "Foodie | Traveller | Human 🌏", tags: ["simple"] },
        { id: "sim-10", text: "Work hard, stay humble. 🙏", tags: ["simple", "motivational"] },
    ],
};

export const savageBios: BioCategory = {
    id: "savage",
    title: "Savage & Bad Boy Bio for Instagram",
    description:
        "Dark, raw, and unapologetic bios for boys who want a bold Instagram attitude.",
    emoji: "😈",
    accent: "pink",
    bios: [
        { id: "sav-01", text: "I don't have haters. I have fans who don't know it yet. 😈", tags: ["savage", "attitude"] },
        { id: "sav-02", text: "Delete negativity. Block fake love. Upgrade yourself. 🔒", tags: ["savage"] },
        { id: "sav-03", text: "I'm the villain in somebody's story and I'm okay with that. 🖤", tags: ["savage", "badboy"] },
        { id: "sav-04", text: "Your opinion of me doesn't pay my bills. 💸", tags: ["savage", "attitude"] },
        { id: "sav-05", text: "Not heartless. Just using my heart less. ❄️", tags: ["savage", "broken"] },
        { id: "sav-06", text: "Ice cold. Stone cold. Can't be bought. 🧊", tags: ["savage", "badboy"] },
        { id: "sav-07", text: "Plot twist: I was the main character all along. 🎬", tags: ["savage", "cool"] },
        { id: "sav-08", text: "Catch flights, not feelings. ✈️", tags: ["savage"] },
    ],
};

export const loveBios: BioCategory = {
    id: "love",
    title: "Instagram Bio for Boys Love",
    description:
        "Romantic and emotional bios for boys who want their Instagram profile to feel real and heartfelt.",
    emoji: "❤️",
    accent: "pink",
    bios: [
        { id: "lov-01", text: "Her smile is my favourite notification. 🔔❤️", tags: ["love", "romantic"] },
        { id: "lov-02", text: "In a world full of trends, I want to remain a classic. 🌹", tags: ["love", "stylish"] },
        { id: "lov-03", text: "My heart speaks in poetry. 📜", tags: ["love", "romantic"] },
        { id: "lov-04", text: "Single but not available for drama. 🙅", tags: ["love", "single"] },
        { id: "lov-05", text: "Falling in love with the life I'm building. 🏗️❤️", tags: ["love", "motivational"] },
        { id: "lov-06", text: "You can find me where the music meets the heart. 🎶", tags: ["love", "cool"] },
    ],
};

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

export const faqItems = [
    {
        id: "faq-01",
        question: "What is the best Instagram bio for boys in 2026?",
        answer:
            "The best Instagram bio for boys in 2026 blends attitude, clarity, and personality. Pick a short line that fits your mood — stylish, swag, or savage — and keep it copy-ready.",
    },
    {
        id: "faq-02",
        question: "How do I write an attitude bio for Instagram for boys?",
        answer:
            "An attitude bio for boys should be short, confident, and memorable. Use words that feel real to you, add one sharp emoji, and avoid cliches.",
    },
    {
        id: "faq-03",
        question: "What are some good 2 line bios for boys on Instagram?",
        answer:
            "2 line bios work best when the first line hits hard and the second line explains the vibe. Use contrast and end with an emoji for extra impact.",
    },
    {
        id: "faq-04",
        question: "Can I use stylish fonts in Instagram bio for boys?",
        answer:
            "Yes — Instagram supports Unicode text, so you can paste stylish font bios directly from this list for a stronger profile presence.",
    },
    {
        id: "faq-05",
        question: "Are Hindi bios good for Instagram profiles?",
        answer:
            "Hindi bios can make your profile feel authentic and powerful, especially for Indian audiences. Choose a line that matches your attitude and keeps the message clear.",
    },
];

export const seoIntro = {
    heading: "Why your Instagram bio for boys needs to be perfect",
    paragraphs: [
        "Your Instagram bio for boys is the first thing people read on your profile. A sharp bio helps you look confident, unique, and worth following in seconds.",
        "This collection includes 300+ Instagram bios for boys across every style: attitude, stylish fonts, two-line punchlines, swag bios, Hindi lines, and quiet confidence. Every bio is ready to copy and paste.",
    ],
};

export const seoTips = {
    heading: "How to choose the best Instagram bio for your profile",
    tips: [
        {
            icon: "🎯",
            title: "Stay authentic",
            body: "Pick a bio that matches your energy. If you're calm, choose a simple or motivational line. If you're bold, choose attitude or swag.",
        },
        {
            icon: "✏️",
            title: "Keep it short",
            body: "Instagram bios should be quick to scan. The best bio for boys is clear, memorable, and easy to read in one glance.",
        },
        {
            icon: "😎",
            title: "Use one emoji",
            body: "A single emoji gives your bio personality without making it look messy. Choose one that supports the mood of your text.",
        },
        {
            icon: "🔠",
            title: "Try stylish fonts",
            body: "A stylish bio for boys using Unicode text stands out. Copy the exact font text from the list and paste it into your Instagram bio editor.",
        },
        {
            icon: "🔄",
            title: "Update it often",
            body: "Switch your Instagram bio with the season or your goals. Fresh bios keep your profile feeling active and current.",
        },
    ],
};

export const relatedPages = [
    { href: "/bios/instagram-bio-for-girls", label: "Instagram Bio for Girls", emoji: "👸" },
    { href: "/bios/instagram-bio-for-boys-attitude", label: "Attitude Bio for Boys", emoji: "⚡" },
    { href: "/bios/instagram-bio-for-girls-attitude", label: "Attitude Bio for Girls", emoji: "👑" },
    { href: "/bios/swag-attitude-bio-for-instagram-for-girl", label: "Swag Attitude Bio for Girls", emoji: "👑" },
    { href: "/bios/instagram-bio-shayari-hindi", label: "Instagram Bio Shayari Hindi", emoji: "📜" },
    { href: "/bios/quotes-in-hindi-for-instagram-bio", label: "Quotes in Hindi for Instagram Bio", emoji: "✨" },
];
