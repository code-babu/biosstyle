// usernameHubData.ts
// Route: /usernames/
// DO NOT display raw keyword data on page — for SEO architecture only

export const usernameHubMeta = {
    title: "Instagram Usernames for Girls – Cute & Unique",
    description:
        "Find the best Instagram usernames for girls — aesthetic, cute, attitude, sad & unique. 500+ ideas ready to copy. No login needed.",
    canonical: "https://biosstyle.com/usernames/",
    ogTitle: "Instagram Usernames for Girls – 500+ Unique Ideas",
    ogDescription:
        "Aesthetic, cute, attitude, sad & unique Instagram username ideas for girls. Copy your perfect username instantly.",
    ogImage: "https://biosstyle.com/images/username-hub-og.jpg",
    jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Instagram Usernames for Girls",
        description:
            "The largest collection of Instagram username ideas for girls — aesthetic, cute, attitude, sad, Arabic, savage, and more.",
        url: "https://biosstyle.com/usernames/",
        publisher: {
            "@type": "Organization",
            name: "YourSite",
            url: "https://biosstyle.com",
        },
    },
};

export interface UsernamePage {
    slug: string;
    title: string;
    shortTitle: string;
    description: string;
    badge: string;
    volume: number;
    gradient: "pink" | "purple" | "cyan" | "multi";
    emoji: string;
    fastWin: boolean;
    previews: string[];
}

export const usernamePages: UsernamePage[] = [
    {
        slug: "instagram-usernames-for-girls",
        title: "Instagram Usernames for Girls",
        shortTitle: "Usernames for Girls",
        description:
            "The biggest collection of Instagram username ideas for girls. From cute and aesthetic to bold and unique — find a username that's truly you.",
        badge: "110K searches",
        volume: 110000,
        gradient: "multi",
        emoji: "✨",
        fastWin: false,
        previews: ["@velvet.aura", "@roseandwild", "@softchaos.girl"],
    },
    {
        slug: "aesthetic-usernames-for-instagram-for-girls",
        title: "Aesthetic Usernames for Instagram for Girls",
        shortTitle: "Aesthetic Usernames",
        description:
            "Dreamy, poetic aesthetic username ideas for Instagram girls. Soft, minimal, and visually beautiful handles that match your vibe.",
        badge: "7.3K searches",
        volume: 7300,
        gradient: "multi",
        emoji: "🌙",
        fastWin: false,
        previews: ["@moon.petal", "@cloudedgrace", "@blush.reverie"],
    },
    {
        slug: "sad-username-for-instagram-for-girls",
        title: "Sad Usernames for Instagram for Girls",
        shortTitle: "Sad Usernames",
        description:
            "Emotional and meaningful sad username ideas for Instagram. Expressive handles for girls who wear their heart on their sleeve.",
        badge: "2.9K · KD 10",
        volume: 2900,
        gradient: "purple",
        emoji: "🥀",
        fastWin: true,
        previews: ["@faded.feelings", "@lostinsilence_", "@brokenpetal.x"],
    },
    {
        slug: "cute-usernames-for-instagram-for-girls",
        title: "Cute Instagram Usernames for Girls",
        shortTitle: "Cute Usernames",
        description:
            "Sweet and adorable username ideas for Instagram girls. Soft, fun, and totally cute handles you'll love showing off.",
        badge: "2.1K searches",
        volume: 2100,
        gradient: "pink",
        emoji: "🎀",
        fastWin: false,
        previews: ["@sugarpetal.co", "@tinydaydream", "@sweetlypink_"],
    },
    {
        slug: "crazy-username-for-instagram-for-girls",
        title: "Crazy Usernames for Instagram for Girls",
        shortTitle: "Crazy Usernames",
        description:
            "Wild, unexpected, and crazy username ideas for Instagram girls who refuse to be boring. Stand out with something no one's seen before.",
        badge: "2.4K · KD 20",
        volume: 2400,
        gradient: "cyan",
        emoji: "⚡",
        fastWin: true,
        previews: ["@chaosqueen.x", "@glitchwitch_", "@neonrebel.girl"],
    },
    {
        slug: "attitude-username-for-instagram-for-girls",
        title: "Attitude Usernames for Instagram for Girls",
        shortTitle: "Attitude Usernames",
        description:
            "Bold and fierce attitude username ideas for Instagram girls who own every room they walk into. No apologies, no explanation.",
        badge: "1.3K · KD 20-21",
        volume: 1300,
        gradient: "pink",
        emoji: "🔥",
        fastWin: true,
        previews: ["@notyrtype.x", "@boss.aura_", "@fierceandlit"],
    },
    {
        slug: "unique-username-for-instagram-for-girls",
        title: "Unique Usernames for Instagram for Girls",
        shortTitle: "Unique Usernames",
        description:
            "Rare, original, and truly unique Instagram username ideas for girls. Handles that haven't been taken a thousand times already.",
        badge: "1.9K searches",
        volume: 1900,
        gradient: "purple",
        emoji: "💎",
        fastWin: false,
        previews: ["@quartz.echo", "@mistwander_x", "@solara.bloom"],
    },
    {
        slug: "savage-username-for-instagram-for-girls",
        title: "Savage Usernames for Instagram for Girls",
        shortTitle: "Savage Usernames",
        description:
            "Savage and unapologetic username ideas for Instagram girls who don't hold back. Fearless handles that say everything without a caption.",
        badge: "260 · KD 15",
        volume: 260,
        gradient: "pink",
        emoji: "😈",
        fastWin: true,
        previews: ["@unbothered.x", "@rulebreaker_g", "@savageinsilk"],
    },
    {
        slug: "arabic-username-for-instagram-for-girls",
        title: "Arabic Usernames for Instagram for Girls",
        shortTitle: "Arabic Usernames",
        description:
            "Beautiful Arabic-inspired Instagram username ideas for girls. Elegant, meaningful, and culturally rich handles that stand out.",
        badge: "1K · KD 10",
        volume: 1000,
        gradient: "cyan",
        emoji: "🌙",
        fastWin: true,
        previews: ["@noor.petals", "@layla.aura_", "@farah.vibes"],
    },
    {
        slug: "cool-usernames-for-instagram-for-girls",
        title: "Cool Usernames for Instagram for Girls",
        shortTitle: "Cool Usernames",
        description:
            "Effortlessly cool Instagram username ideas for girls. Minimal, stylish handles with serious main-character energy.",
        badge: "1K searches",
        volume: 1000,
        gradient: "cyan",
        emoji: "😎",
        fastWin: false,
        previews: ["@iced.aura", "@quietstorm.x", "@neonlace_"],
    },
    {
        slug: "instagram-username-ideas-for-girls",
        title: "Instagram Username Ideas for Girls",
        shortTitle: "Username Ideas",
        description:
            "Fresh Instagram username ideas for girls sorted by vibe — aesthetic, attitude, cute, sad, savage, and more. Find your perfect handle fast.",
        badge: "1K searches",
        volume: 1000,
        gradient: "multi",
        emoji: "💡",
        fastWin: false,
        previews: ["@velvetdream.x", "@goldenhour.girl", "@softedge_co"],
    },
    {
        slug: "punjabi-username-for-instagram-for-girls",
        title: "Punjabi Usernames for Instagram for Girls",
        shortTitle: "Punjabi Usernames",
        description:
            "Dhamakedar Punjabi Instagram username ideas for girls — bold, proud, and dripping with desi energy.",
        badge: "140 searches",
        volume: 140,
        gradient: "multi",
        emoji: "🌾",
        fastWin: false,
        previews: ["@jattni.vibes", "@punjabi.rani_", "@sarson.girl"],
    },
];

export const usernameHubStats = [
    { value: "12+", label: "Username Categories" },
    { value: "500+", label: "Ready-to-Use Usernames" },
    // { value: "110K+", label: "Monthly Searches" },
    { value: "0", label: "Logins Required" },
];

export const fastWinUsernames = [
    { label: "Sad Usernames", href: "/usernames/sad-username-for-instagram-for-girls/", kd: 10 },
    { label: "Arabic Usernames", href: "/usernames/arabic-username-for-instagram-for-girls/", kd: 10 },
    { label: "Savage Usernames", href: "/usernames/savage-username-for-instagram-for-girls/", kd: 15 },
    { label: "Crazy Usernames", href: "/usernames/crazy-username-for-instagram-for-girls/", kd: 20 },
    { label: "Attitude Usernames", href: "/usernames/attitude-username-for-instagram-for-girls/", kd: 21 },
];

export const usernameHubFaqs = [
    {
        question: "What are good Instagram usernames for girls?",
        answer:
            "A good Instagram username for girls is short, memorable, and reflects your personality. Aesthetic handles like @moonpetal or @velvet.aura work across every niche — browse our full collection sorted by vibe to find one that fits.",
    },
    {
        question: "How do I pick a cute Instagram username?",
        answer:
            "Start with a word that represents you — your mood, a favourite thing, or a feeling. Combine it with a short suffix like .x, _, or .co. Our cute usernames page has 100+ ready-made ideas sorted by theme.",
    },
    {
        question: "What are unique Instagram username ideas for girls?",
        answer:
            "Unique usernames mix uncommon words with clean formatting. Avoid numbers at the end — instead try a dot, underscore, or a creative word pairing. Our unique usernames page is refreshed weekly with new ideas.",
    },
    {
        question: "What are aesthetic usernames for Instagram for girls?",
        answer:
            "Aesthetic Instagram usernames usually reference nature, feelings, or soft imagery — words like 'petal', 'mist', 'reverie', or 'aurora'. Check our aesthetic usernames page for curated handles that match the soft-girl and dark-aesthetic vibes.",
    },
    {
        question: "Are these usernames free to use?",
        answer:
            "Yes — every username idea on this site is completely free to use. Just copy the handle, check availability on Instagram, and claim it. No account needed.",
    },
];

export const usernameTips = [
    {
        step: "01",
        heading: "Keep It Under 20 Characters",
        body: "Short usernames are easier to remember, easier to tag, and look cleaner in the profile. Aim for 8–15 characters for the sweet spot.",
    },
    {
        step: "02",
        heading: "Avoid Random Numbers",
        body: "Numbers like @girl2847 look taken and generic. Use a dot (.) or underscore (_) instead if your first choice is unavailable — it looks intentional.",
    },
    {
        step: "03",
        heading: "Match It to Your Niche",
        body: "An aesthetic username signals aesthetic content before anyone sees your posts. Pick a handle that previews your vibe — sad, cute, attitude, or savage.",
    },
    {
        step: "04",
        heading: "Say It Out Loud",
        body: "Your username gets spoken when people tag you in Stories and comments. If it's hard to say, it'll be hard to spread. Test it aloud before committing.",
    },
    {
        step: "05",
        heading: "Check Availability First",
        body: "Have 3–5 options ready. Tap our copy button, paste into Instagram's username field, and pick the first available one. Having backups saves time.",
    },
];