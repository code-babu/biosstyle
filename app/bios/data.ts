// bioHubData.ts — Bio Hub Page Content & SEO Data

export const bioHubMeta = {
  title: "Instagram Bios Copy Paste (2026) – 7500+ Stylish Bios",
  description:
    "Free Instagram bio copy and paste hub with 7500+ stylish bios for boys, girls, attitude, Hindi & aesthetic profiles across 15 categories. Use our Instagram bio generator & copypasta templates.",
  canonical: "https://www.biosstyle.com/bios",
  ogTitle: "Instagram Bio Copy Paste (2026) – 7500+ Stylish Bios",
  ogDescription:
    "Explore 7,500+ ready-to-use Instagram bio copy paste templates, Instagram copypasta, stylish caption copy, and bio generator ideas. 100% free.",
  ogImage: "https://www.biosstyle.com/images/bio-hub-og.jpg",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Instagram Bio Copy Paste Hub – 7500+ Stylish Bios",
    description:
      "Explore 7,500+ ready-to-use Instagram bio copy and paste templates, copypasta formatting, and Instagram bio generator styles for boys and girls across 15 categories.",
    url: "https://www.biosstyle.com/bios",
    publisher: {
      "@type": "Organization",
      name: "BiosStyle",
      url: "https://www.biosstyle.com",
    },
  },
};

// ─── Bio Sub-Pages ─────────────────────────────────────────────────────────────
// Slugs match actual live routes on biosstyle.com

export interface BioPage {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  volume: number; // monthly search volume (used for tier sorting)
  gradient: "pink" | "purple" | "cyan" | "multi";
  emoji: string;
  previewBios: string[]; // 2–3 sample bios shown on hub
  tags: string[];
}

export const bioPages: BioPage[] = [
  // ── Tier 1: 100k+ ────────────────────────────────────────────────────────
  {
    slug: "instagram-bio-for-girls",
    title: "Instagram Bio for Girls",
    shortTitle: "Bio for Girls",
    description:
      "Best Instagram bio for girls — cute, classy, attitude, aesthetic, and stylish bios in English & Hindi. 500+ cool instagram bios for girls curated fresh every week.",
    badge: "450K searches",
    volume: 450000,
    gradient: "pink",
    emoji: "💅",
    previewBios: [
      "💅 Boss of my own life · classy never trashy",
      "🦋 Soft girl era · main character energy · 444",
      "🌸 She's a storm with a soft touch",
    ],
    tags: [
      "instagram bio for girls",
      "bio for instagram for girls",
      "cool instagram bio for girls",
      "instagram bio for girls attitude",
      "instagram bio for girls simple",
      "best bio for instagram for girls",
      "best instagram bio for girl",
      "aesthetic bio for instagram for girl",
      "simple instagram bio for girls",
      "english bio for instagram for girl",
      "2 line bio for instagram for girl",
      "swag attitude bio for instagram for girl",
      "instagram bio style girl",
      "instagram girls bio",
      "bio for instagram girls",
    ],
  },
  {
    slug: "instagram-bio-for-boys",
    title: "Instagram Bio for Boys",
    shortTitle: "Bio for Boys",
    description:
      "Find the best Instagram bio for boys — attitude, stylish, VIP, cool, and impressive bios in stylish fonts. The go-to collection for bio for instagram for boys.",
    badge: "301K searches",
    volume: 301000,
    gradient: "purple",
    emoji: "👑",
    previewBios: [
      "👑 King of my own kingdom · grind in silence",
      "🔥 Born savage · raised legendary · staying royal",
      "🚀 Self-made · gym 🏋️ · code 💻 · dreams 🌙",
    ],
    tags: [
      "instagram bio for boys",
      "bio for instagram for boys",
      "best bio for instagram for boys",
      "bio for instagram for boy attitude",
      "instagram bio for boys stylish",
      "instagram bio for boys stylish font",
      "impressive instagram bio for boys",
      "vip instagram bio for boys",
      "instagram bio for boys attitude",
      "attitude bio for boys",
      "cool bio for boys",
      "attitude instagram bio",
      "2 line bio for instagram for boy",
      "instagram bio quotes for boys",
    ],
  },
  {
    slug: "instagram-stylish-bio",
    title: "Instagram Stylish Bio",
    shortTitle: "Stylish Bio",
    description:
      "Unique stylish bio fonts, aesthetic symbols, fancy borders, and cool bio text. 500+ stylish bios designed to stand out on any profile.",
    badge: "110K searches",
    volume: 110000,
    gradient: "multi",
    emoji: "✨",
    previewBios: [
      "✦ 𝒲𝑒𝓁𝒸𝑜𝓂𝑒 𝓉𝑜 𝓂𝓎 𝓌𝑜𝓇𝓁𝒹 ✦",
      "⚡ ʟɪᴠɪɴɢ ᴏɴ ᴍʏ ᴏᴡɴ ᴛᴇʀᴍꜱ ⚡",
      "★彡[ᴠ.ɪ.ᴘ ᴀᴄᴄᴏᴜɴᴛ]彡★",
    ],
    tags: [
      "instagram stylish bio",
      "stylish bio for instagram",
      "instagram bio style",
      "instagram bio stylish font",
      "stylish instagram bio",
      "instagram style bio",
      "cool bio for instagram",
      "instagram bio fonts",
      "fancy bio for instagram",
      "instagram vip bio stylish font",
    ],
  },

  // ── Tier 2: 22k–100k ──────────────────────────────────────────────────────
  {
    slug: "instagram-bio-for-boys-attitude",
    title: "Boys Attitude Bio",
    shortTitle: "Boys Attitude Bio",
    description:
      "500+ attitude bios for boys — savage, bold, short attitude lines, and king status bios. The ultimate attitude bio for instagram boys collection.",
    badge: "74K searches",
    volume: 74000,
    gradient: "purple",
    emoji: "🔥",
    previewBios: [
      "🔥 My silence is my attitude · deal with it",
      "🕶️ Not everyone's cup of tea · I'm single malt",
      "⚡ I don't follow rules · I set them",
    ],
    tags: [
      "instagram bio for boys attitude",
      "attitude bio for instagram",
      "instagram attitude bio",
      "instagram bio attitude",
      "bio for instagram for boy attitude",
      "attitude bio for boys",
      "savage bio for instagram",
      "bad boy bio for instagram",
      "royal attitude bio for instagram",
    ],
  },
  {
    slug: "instagram-bio-shayari-hindi",
    title: "Instagram Bio Shayari Hindi",
    shortTitle: "Hindi Shayari Bio",
    description:
      "500+ Hindi shayari bios for Instagram — romantic, motivational, attitude, and sad shayari in Devanagari & Hinglish font.",
    badge: "49.5K searches",
    volume: 49500,
    gradient: "pink",
    emoji: "✍️",
    previewBios: [
      "🌹 हम तो वो हैं जो कभी नहीं झुकते",
      "💫 लफ़्ज़ कम हैं पर अंदाज़ बहुत है",
      "🔥 नाम तो सुना ही होगा · पहचान खुद बना लेंगे",
    ],
    tags: [
      "instagram bio shayari hindi",
      "instagram bio shayari",
      "instagram bio quotes in hindi",
      "hindi bio for instagram",
      "shayari for instagram bio",
      "motivation bio for instagram in hindi",
      "attitude shayari for instagram bio",
      "best hindi bio for instagram",
    ],
  },
  {
    slug: "nepali-bio-for-instagram",
    title: "Nepali Bio for Instagram",
    shortTitle: "Nepali Bio",
    description:
      "250+ Nepali Instagram bios — attitude, love, sad, and stylish Nepali font bios for Nepali creators and users.",
    badge: "40.5K searches",
    volume: 40500,
    gradient: "cyan",
    emoji: "🇳🇵",
    previewBios: [
      "🇳🇵 नेपालको छोरो · आफ्नै धुनमा मग्न",
      "✨ सपना ठूलो छ · बाटो आफ्नै छ",
      "🔥 आफ्नै नियम · आफ्नै जिन्दगी",
    ],
    tags: [
      "nepali bio for instagram",
      "instagram bio nepali",
      "nepali attitude bio for instagram",
      "best nepali bio for instagram",
      "nepali bio for instagram for boy",
      "nepali bio for instagram for girl",
    ],
  },
  {
    slug: "quotes-in-hindi-for-instagram-bio",
    title: "Quotes in Hindi for Bio",
    shortTitle: "Hindi Bio Quotes",
    description:
      "500+ inspiring, meaningful, and attitude Hindi quotes perfect for Instagram bios. Life, success, love, and royal quotes in Hindi.",
    badge: "49.5K searches",
    volume: 49500,
    gradient: "purple",
    emoji: "📖",
    previewBios: [
      "⚡ ख्वाहिशें भले छोटी हों · इरादे बड़े हैं",
      "👑 जो खोया उसका गम नहीं · जो पाया वो कम नहीं",
      "🌱 खुद को इतना बदलो कि लोग देखने को तरसें",
    ],
    tags: [
      "quotes in hindi for instagram bio",
      "best quotes for instagram bio in hindi",
      "bio quotes for instagram in hindi",
      "hindi quotes for bio",
      "best hindi lines for instagram bio",
      "positive quotes for instagram bio in hindi",
    ],
  },
  {
    slug: "instagram-bio-for-girls-attitude",
    title: "Attitude & Swag Bio for Girls",
    shortTitle: "Girls Attitude & Swag",
    description:
      "500+ savage, swag, and queen attitude bios for girls — bold, fierce, confident statements and classy royal lines that command respect.",
    badge: "67K searches",
    volume: 67600,
    gradient: "pink",
    emoji: "👑",
    previewBios: [
      "👑 Born to be real, not to be perfect",
      "💅 My attitude is based on how you treat me",
      "⚡ She's not sugar · she's fire with a crown",
    ],
    tags: [
      "attitude and swag instagram bio for girls",
      "instagram bio for girls attitude",
      "swag attitude bio for instagram for girl",
      "attitude bio for girls",
      "savage bio for instagram for girl",
      "queen bio for instagram",
      "attitude bio for girls in english",
    ],
  },

  // ── Tier 3: Under 22k ────────────────────────────────────────────────────
  {
    slug: "sad-bio-instagram-in-hindi",
    title: "Sad Bio Instagram in Hindi",
    shortTitle: "Sad Hindi Bio",
    description:
      "150+ emotional and sad Hindi bios for Instagram — heartbreak, loneliness, deep thoughts, and pain expressed in beautiful Hindi lines.",
    badge: "74K searches",
    volume: 74000,
    gradient: "cyan",
    emoji: "💔",
    previewBios: [
      "💔 कुछ तो बात है जो हम चुप हैं",
      "🌧️ दर्द वही जो दिल में छुपा रहे",
      "🖤 अधूरा सा ख्वाब · अधूरी सी कहानी",
    ],
    tags: [
      "sad bio for instagram in hindi",
      "sad bio instagram in hindi",
      "sad bio in hindi",
      "emotional bio for instagram in hindi",
      "heart broken bio for instagram in hindi",
    ],
  },
  {
    slug: "instagram-bio-for-yadav",
    title: "Instagram Bio for Yadav",
    shortTitle: "Yadav & Rao Sahab",
    description:
      "250+ royal instagram bio for yadav. Copy fearless yadav attitude bio for instagram, Rao Sahab status, and Ahir pride quotes ready for 1-click paste.",
    badge: "74K searches",
    volume: 74000,
    gradient: "purple",
    emoji: "👑",
    previewBios: [
      "👑 Rao Sahab · Ahir Kul · Royal Blood",
      "⚡ यादव ब्रांड · शौक से नहीं, खौफ से जीते हैं",
      "🔥 Name says it all · Yadav Sarkar 👑",
    ],
    tags: [
      "instagram bio for yadav",
      "yadav attitude bio for instagram",
      "yadav bio for instagram in hindi",
    ],
  },
  {
    slug: "mahadev-bio-for-instagram-in-hindi",
    title: "Mahadev Bio in Hindi",
    shortTitle: "Mahadev Shiva Bio",
    description:
      "500+ sacred mahadev bio for instagram in hindi. Copy fearless bholenath bio for instagram in hindi, shiva attitude quotes, and Har Har Mahadev status.",
    badge: "40.5K searches",
    volume: 40500,
    gradient: "cyan",
    emoji: "🔱",
    previewBios: [
      "🔱 काल भी तुम महाकाल भी तुम · हर हर महादेव",
      "🕉️ भस्म की खुशबू और महादेव का नाम · शिव भक्त",
      "⚡ महादेव के भक्त हैं, डरते तो किसी से नहीं",
    ],
    tags: [
      "mahadev bio for instagram in hindi",
      "bholenath bio for instagram in hindi",
      "mahadev attitude bio for instagram",
    ],
  },
  {
    slug: "rajputana-bio-for-instagram-in-hindi",
    title: "Rajputana Bio in Hindi",
    shortTitle: "Rajput & Banna Bio",
    description:
      "500+ royal rajputana bio for instagram in hindi. Copy proud rajput instagram bio lines, Maharana Pratap quotes, and royal kshatriya status in 1 click.",
    badge: "40.5K searches",
    volume: 40500,
    gradient: "multi",
    emoji: "⚔️",
    previewBios: [
      "⚔️ क्षत्रिय कुल · राजपूताना खून · बन्ना हुकुम",
      "👑 शान से जीते हैं, राजपूती ठाठ से रहते हैं",
      "🦁 Rajputana Royalty · Respect is earned, not given",
    ],
    tags: [
      "rajputana bio for instagram in hindi",
      "rajput instagram bio",
      "royal rajputana bio for instagram",
    ],
  },
  {
    slug: "bangla-bio-for-instagram",
    title: "Bangla Bio for Instagram",
    shortTitle: "Bangla Bio",
    description:
      "500+ best bangla bio for instagram. Copy authentic instagram bio in bengali, attitude lines, and romantic couplets in Bengali script with 1 tap.",
    badge: "27.1K searches",
    volume: 27100,
    gradient: "pink",
    emoji: "🇧🇩",
    previewBios: [
      "✨ নিজের নিয়মে বাঁচি · কারোর কথায় নয়",
      "🖤 নীরবতাই আমার সেরা উত্তর · Bengali Vibe",
      "🌸 স্বপ্ন আকাশ ছোঁয়ার · মনটা খাঁটি মাটির",
    ],
    tags: [
      "bangla bio for instagram",
      "instagram bio in bengali",
      "attitude bangla bio for instagram",
    ],
  },
  {
    slug: "2-line-bio-for-instagram-for-boy",
    title: "2 Line Bio for Boy",
    shortTitle: "2 Line Boy Bio",
    description:
      "Copy 500+ clean 2 line bio for instagram for boy. Short, stylish attitude lines, VIP font status, and aesthetic two-line formats ready to paste.",
    badge: "27.1K searches",
    volume: 27100,
    gradient: "purple",
    emoji: "⚡",
    previewBios: [
      "👑 King of my own world\n🔥 Silence is my loudest attitude",
      "🚀 Dream big · Work harder\n⚡ Staying humble · Staying royal",
      "🔥 Born to stand out\n🎯 Focused on goals, not drama",
    ],
    tags: [
      "2 line bio for instagram for boy",
      "bio instagram boy 2 line",
      "2 line attitude bio for instagram for boy",
    ],
  },
];

// ─── Hub Page Static Sections ──────────────────────────────────────────────────

export const hubStats = [
  { value: "15", label: "Bio Categories" },
  { value: "7,500+", label: "Ready-to-Copy Bios" },
  { value: "Weekly", label: "Fresh Updates" },
  { value: "0", label: "Logins Required" },
];

export const hubFaqs = [
  {
    question: "How do I do an Instagram bio copy and paste?",
    answer:
      "Simply choose any bio from our curated categories, tap the copy icon or highlight the text, and paste it directly into your Instagram profile settings under 'Edit Profile' > 'Bio'. Our entire collection is designed for instant Instagram bio copy and paste without signing up.",
  },
  {
    question: "Is there a free Instagram bio generator style on BiosStyle?",
    answer:
      "Yes! BiosStyle functions as an instant Instagram bio generator hub where you can explore thousands of pre-formatted, stylish aesthetic bios, VIP symbols, and copypasta layouts ready to customize with your own name or details.",
  },
  {
    question: "What is an Instagram copypasta?",
    answer:
      "An Instagram copypasta is a creative block of text, stylish unicode fonts, emoji art, or structured ASCII symbols designed to be copied and pasted repeatedly. Our collection features trending Instagram copypasta templates that format beautifully on mobile devices.",
  },
  {
    question: "Can I use these lines for Instagram caption copy?",
    answer:
      "Yes! Many of our 1-line and 2-line bios double as impactful Instagram caption copy for selfie posts, reels, and stories. You can freely copy and pair them with your favorite aesthetic photography.",
  },
  {
    question: "What is the best Instagram bio for boys with attitude?",
    answer:
      "The best Instagram bio for boys balances attitude with personality. Popular choices include VIP bios, stylish font bios, and attitude lines that show confidence. Browse our Instagram bio for boys and attitude bio for boys pages for 500+ curated options each.",
  },
  {
    question: "How do I write a cool Instagram bio for girls?",
    answer:
      "A cool Instagram bio for girls should reflect your personality — whether you're going for aesthetic, attitude, cute, or classy vibes. Use emojis sparingly, keep it under 150 characters, and pick a style from our bio for girls or swag attitude bio for girls collection.",
  },
  {
    question: "Can I copy and paste these Instagram bios without logging in?",
    answer:
      "Yes! Every bio in our Instagram bio copy paste collection is completely free. No login, no sign-up required. Just tap the copy button and paste it directly into your Instagram profile.",
  },
  {
    question: "Are there Instagram bios available in Hindi?",
    answer:
      "Absolutely. We have dedicated pages for Instagram bio shayari in Hindi, quotes in Hindi for Instagram bio, and sad bio in Hindi. We also cover attitude shayari, motivational lines, and regional language bios.",
  },
  {
    question: "Is there a Nepali bio for Instagram?",
    answer:
      "Yes! Our Nepali bio for Instagram page has attitude, love, sad, and stylish bios written in the Nepali language — perfect for users who want to express their culture and identity on their profile.",
  },
  {
    question: "How do I add a stylish font to my Instagram bio?",
    answer:
      "Visit our Instagram stylish bio page to browse bios with unique fonts and symbols that render inside Instagram. Simply copy the stylish text and paste it into your Instagram profile bio field.",
  },
];

export const howToWriteBio = {
  title: "How to Write the Perfect Instagram Bio",
  steps: [
    {
      step: "01",
      heading: "Pick Your Vibe",
      body: "Decide what your Instagram bio should say about you — attitude, aesthetic, funny, sad, or inspirational. Your bio is the first impression every visitor gets, so make it count.",
    },
    {
      step: "02",
      heading: "Keep It Under 150 Characters",
      body: "Instagram limits bios to 150 characters. A concise, punchy bio with emojis performs better than a long, cluttered one. Short bios that say everything in one line work especially well.",
    },
    {
      step: "03",
      heading: "Use Emojis Strategically",
      body: "One or two relevant emojis make your Instagram bio more visual and scannable. Don't overdo it — the best stylish bios use emojis to accent, not decorate every word.",
    },
    {
      step: "04",
      heading: "Add a Call to Action",
      body: "If you have a link in bio, point people toward it. 'DMs open', 'Check the link 👇', or 'Collabs welcome' all boost engagement and give visitors a reason to act.",
    },
    {
      step: "05",
      heading: "Use Stylish Fonts for Flair",
      body: "Use stylish text from our Instagram stylish bio page to add visual flair. Unique fonts work great for VIP bios, boys' attitude bios, and aesthetic bios for girls.",
    },
  ],
};

// ─── Internal Link Hub (for SEO interlinking) ─────────────────────────────────
export const relatedLinks = [
  { label: "Bio for Girls", href: "/bios/instagram-bio-for-girls/" },
  { label: "Bio for Boys", href: "/bios/instagram-bio-for-boys/" },
  { label: "Boys Attitude Bio", href: "/bios/instagram-bio-for-boys-attitude/" },
  { label: "Girls Attitude Bio", href: "/bios/instagram-bio-for-girls-attitude/" },
  { label: "Swag Girl Bio", href: "/bios/swag-attitude-bio-for-instagram-for-girl/" },
  { label: "2 Line Bio for Boys", href: "/bios/2-line-bio-for-instagram-for-boy/" },
  { label: "Yadav Bio", href: "/bios/instagram-bio-for-yadav/" },
  { label: "Mahadev Bio", href: "/bios/mahadev-bio-for-instagram-in-hindi/" },
  { label: "Rajputana Bio", href: "/bios/rajputana-bio-for-instagram-in-hindi/" },
  { label: "Bangla Bio", href: "/bios/bangla-bio-for-instagram/" },
  { label: "Hindi Shayari Bio", href: "/bios/instagram-bio-shayari-hindi/" },
  { label: "Quotes in Hindi", href: "/bios/quotes-in-hindi-for-instagram-bio/" },
  { label: "Sad Hindi Bio", href: "/bios/sad-bio-instagram-in-hindi/" },
  { label: "Nepali Bio", href: "/bios/nepali-bio-for-instagram/" },
  { label: "Stylish Bio", href: "/bios/instagram-stylish-bio/" },
];
