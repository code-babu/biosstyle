export interface TipCardProps { icon: string; title: string; desc: string }

export interface FaqItem { q: string; a: string }
export interface RelatedPageItem { href: string; title: string; emoji: string; description: string; }
export interface SeoBlockItem { h2: string; body: string | string[] }
export interface Username { username: string; meaning?: string; tags?: string[]; }
export interface UsernameCategory { id: string; label: string; emoji: string; description: string; usernames: Username[]; }

export const accent = {
    primary: "#14b8a6",
    mid: "#0ea5e9",
    end: "#c084fc",
};

export const ambientGlow =
    "radial-gradient(ellipse 65% 50% at 10% 5%, rgba(20,184,166,0.12) 0%, transparent 60%), radial-gradient(ellipse 55% 40% at 88% 8%, rgba(14,165,233,0.09) 0%, transparent 55%), radial-gradient(ellipse 60% 50% at 50% 96%, rgba(192,132,252,0.08) 0%, transparent 60%)";

export const categories: UsernameCategory[] = [
    {
        id: "classy",
        label: "Classy Stylish",
        emoji: "💼",
        description: "Stylish username for Instagram with polished, premium, and timeless energy.",
        usernames: [
            { username: "polished.silk", meaning: "Smooth luxury that feels effortless and refined.", tags: ["luxury", "refined", "stylish"] },
            { username: "velvet.expert", meaning: "Softness paired with mastery and confident style.", tags: ["soft", "expert", "premium"] },
            { username: "urban.vern", meaning: "City sophistication with a quietly stylish presence.", tags: ["urban", "sophisticated", "modern"] },
            { username: "minted.muse", meaning: "Fresh inspiration with a premium fresh brand tone.", tags: ["fresh", "inspired", "stylish"] },
            { username: "luxe.moment", meaning: "A single instant that feels expensive and stylish.", tags: ["luxury", "moment", "elegant"] },
            { username: "cashmere.mode", meaning: "Comfortable yet expensive style energy.", tags: ["comfortable", "expensive", "fashion"] },
            { username: "statuesque.x", meaning: "Strong, graceful, and unmistakably stylish.", tags: ["graceful", "strong", "stylish"] },
            { username: "city.royal", meaning: "Modern city life with a regal stylish twist.", tags: ["royal", "modern", "city"] },
        ],
    },
    {
        id: "short",
        label: "Short Stylish",
        emoji: "⚡",
        description: "Instagram style username ideas that are short, sleek, and easy to remember.",
        usernames: [
            { username: "muse.x", meaning: "Minimal and stylish with an artistic touch.", tags: ["minimal", "artsy", "short"] },
            { username: "belle.v", meaning: "Pretty, short, and elegant with a strong signature.", tags: ["pretty", "compact", "elegant"] },
            { username: "haze.q", meaning: "Soft mystery in a concise, stylish package.", tags: ["mysterious", "short", "soft"] },
            { username: "noir.z", meaning: "Dark, stylish, and memorable in one short handle.", tags: ["dark", "stylish", "memorable"] },
            { username: "rue.l", meaning: "French mood with a sleek aesthetic finish.", tags: ["french", "sleek", "short"] },
            { username: "sky.d", meaning: "Open, airy style made tiny and powerful.", tags: ["open", "airy", "concise"] },
            { username: "jade.k", meaning: "Gem-inspired stylish username with an easy edge.", tags: ["gemstone", "edge", "short"] },
            { username: "luna.b", meaning: "Moonlit style that stays small and strong.", tags: ["lunar", "strong", "concise"] },
        ],
    },
    {
        id: "urban",
        label: "Urban Style",
        emoji: "🚦",
        description: "Instagram username style ideas with streetwear, city, and modern vibe energy.",
        usernames: [
            { username: "metro.rose", meaning: "City floral mixed with modern street polish.", tags: ["city", "floral", "modern"] },
            { username: "neon.chic", meaning: "Bright city lights with polished style.", tags: ["neon", "city", "stylish"] },
            { username: "pavement.glow", meaning: "Street-level mood with a subtle glow.", tags: ["street", "glow", "moody"] },
            { username: "avenue.luxe", meaning: "Avenue confidence with premium sophistication.", tags: ["premium", "city", "bold"] },
            { username: "loft.queen", meaning: "Fashionable city charm with modern authority.", tags: ["fashionable", "city", "strong"] },
            { username: "skyline.babe", meaning: "Soft energy meets iconic urban silhouette.", tags: ["city", "soft", "stylish"] },
            { username: "brick.and.beam", meaning: "Industrial edge with polished style.", tags: ["industrial", "polished", "stylish"] },
            { username: "street.satin", meaning: "Street cool with silky, elevated texture.", tags: ["street", "silk", "elevated"] },
        ],
    },
    {
        id: "girls",
        label: "Girl Style",
        emoji: "👠",
        description: "Stylish username for Instagram for girls with soft, glam, and fashionable flair.",
        usernames: [
            { username: "rose.glow", meaning: "Feminine radiance with a warm fashionable appeal.", tags: ["feminine", "glow", "fashion"] },
            { username: "pearl.styl", meaning: "Precious and polished with subtle style.", tags: ["precious", "polished", "soft"] },
            { username: "blush.muse", meaning: "Soft color meets creative inspiration.", tags: ["soft", "creative", "chic"] },
            { username: "dollhouse.sleek", meaning: "Cute appeal with modern, elevated style.", tags: ["cute", "modern", "stylish"] },
            { username: "velvet.belle", meaning: "Luxurious comfort with feminine charm.", tags: ["luxury", "feminine", "stylish"] },
            { username: "lilac.mode", meaning: "Delicate color paired with stylish mood.", tags: ["color", "mood", "feminine"] },
            { username: "chic.rose", meaning: "Simple stylish flower energy that feels premium.", tags: ["simple", "premium", "feminine"] },
            { username: "silk.story", meaning: "Soft narrative with polished, fashionable tone.", tags: ["soft", "fashionable", "stylish"] },
        ],
    },
    {
        id: "boys",
        label: "Boy Style",
        emoji: "🧢",
        description: "Stylish username ideas for Instagram for boys with sleek, modern, and confident tone.",
        usernames: [
            { username: "navy.motion", meaning: "Cool ocean tone with forward-moving modern energy.", tags: ["cool", "modern", "stylish"] },
            { username: "steel.jade", meaning: "Strong metallic edge with refined color.", tags: ["strong", "refined", "cool"] },
            { username: "jet.setter", meaning: "Travel-ready style with polished attitude.", tags: ["travel", "polished", "cool"] },
            { username: "tuxedo.edge", meaning: "Formal style with a sharp, modern twist.", tags: ["formal", "sharp", "stylish"] },
            { username: "visor.vogue", meaning: "Sporty accessoire energy with fashion awareness.", tags: ["sporty", "fashion", "stylish"] },
            { username: "paris.steel", meaning: "Luxury city tone with powerful strength.", tags: ["luxury", "city", "strength"] },
            { username: "crisp.charcoal", meaning: "Clean dark energy that looks polished and bold.", tags: ["clean", "bold", "stylish"] },
            { username: "urban.gent", meaning: "Modern gentleman with street-smart style.", tags: ["gentleman", "street", "stylish"] },
        ],
    },
    {
        id: "minimal",
        label: "Minimal Style",
        emoji: "➖",
        description: "Instagram style username options with clean, minimal, and modern design-focused words.",
        usernames: [
            { username: "quiet.mode", meaning: "Subtle style that still feels high impact.", tags: ["subtle", "high impact", "minimal"] },
            { username: "mono.mood", meaning: "Single-tone confidence with modern aesthetic.", tags: ["single-tone", "modern", "aesthetic"] },
            { username: "line.and.luxe", meaning: "Clean structure with luxurious simplicity.", tags: ["clean", "luxury", "simple"] },
            { username: "plain.chic", meaning: "Simple appearance with undeniable style.", tags: ["simple", "chic", "fashion"] },
            { username: "cube.silk", meaning: "Minimal shape and soft luxury together.", tags: ["minimal", "luxury", "stylish"] },
            { username: "soft.gray", meaning: "Neutral tone with a stylish, composed presence.", tags: ["neutral", "composed", "soft"] },
            { username: "echo.blue", meaning: "Cool color echoing effortless style.", tags: ["cool", "effortless", "minimal"] },
            { username: "tone.rare", meaning: "A single refined tone that feels uncommon.", tags: ["refined", "unique", "minimal"] },
        ],
    },
    {
        id: "edgy",
        label: "Edgy Stylish",
        emoji: "🖤",
        description: "Edgy username styles with fashion-forward, high-contrast, and statement-making tone.",
        usernames: [
            { username: "black.ops", meaning: "Covert style with a sharp, mysterious edge.", tags: ["mysterious", "sharp", "cool"] },
            { username: "chrome.haze", meaning: "Shiny metallic mood blurred by soft atmosphere.", tags: ["metallic", "soft", "edgy"] },
            { username: "acid.rose", meaning: "Floral elegance with an unexpected bite.", tags: ["floral", "unexpected", "bold"] },
            { username: "sharp.lust", meaning: "Intense desire with clean, polished edge.", tags: ["intense", "polished", "edgy"] },
            { username: "blade.bloom", meaning: "Dangerous growth that still feels beautiful.", tags: ["danger", "beautiful", "stylish"] },
            { username: "glass.fury", meaning: "Fragile strength with controlled anger.", tags: ["fragile", "strong", "fashion"] },
            { username: "plasma.luxe", meaning: "Electric luxury that feels futuristic and stylish.", tags: ["futuristic", "luxury", "edgy"] },
            { username: "thorns.and.vogue", meaning: "Sharp fashion imagery for a statement handle.", tags: ["fashion", "statement", "bold"] },
        ],
    },
    {
        id: "brand",
        label: "Brand Style",
        emoji: "🏷️",
        description: "Stylish username ideas that feel brandable, polished, and profile-ready.",
        usernames: [
            { username: "style.cast", meaning: "A content brand handle with polished presentation.", tags: ["brand", "polished", "stylish"] },
            { username: "vogue.space", meaning: "Fashion-forward identity with a modern brand feel.", tags: ["fashion", "brand", "modern"] },
            { username: "mode.house", meaning: "Style house energy that sounds professional and stylish.", tags: ["brand", "professional", "fashion"] },
            { username: "silk.reel", meaning: "Soft style built for visual content and branding.", tags: ["soft", "content", "brand"] },
            { username: "urban.stand", meaning: "City-inspired brand personality with strong presence.", tags: ["city", "brand", "strong"] },
            { username: "golden.axis", meaning: "Warm premium energy that feels like a polished label.", tags: ["premium", "brand", "stylish"] },
            { username: "mirror.mode", meaning: "Reflective attitude for a stylish personal brand.", tags: ["reflective", "stylish", "brand"] },
            { username: "chic.factory", meaning: "Fashion production energy with a stylish edge.", tags: ["factory", "fashion", "stylish"] },
        ],
    },
];

export const tips: TipCardProps[] = [
    { icon: "🎨", title: "Make your style clear", desc: "When choosing a stylish username for Instagram, use one word that signals design, luxe, or mood. It helps people understand your personal brand at a glance." },
    { icon: "✏️", title: "Keep readability first", desc: "Avoid overly complex spelling or too many punctuation marks. A stylish username should still be easy to read, say, and type." },
    { icon: "🧩", title: "Use the word 'style' sparingly", desc: "This page targets Instagram username style searches while still keeping the handle itself natural and brandable. Use style-related terms in supporting copy, not every username." },
    { icon: "⚡", title: "Short names win on mobile", desc: "A compact stylish username for Instagram is easier to tag and feels more premium. Keep most handles under 18 characters where possible." },
    { icon: "🌟", title: "Match your content mood", desc: "Stylish username ideas work best when they reflect your niche. Fashion content can use luxe or runway words; lifestyle creators can use soft, minimal, or urban terms." },
    { icon: "📌", title: "Test for availability before you love it", desc: "The best stylish username for Instagram is wasted if it is already taken. Save a shortlist and test them across Instagram and other platforms." },
];

export const faqs: FaqItem[] = [
    { q: "What is a good instagram username style?", a: "A good Instagram username style feels polished, modern, and easy to remember. It often combines a mood word like velvet, silk, or neon with a second word that adds a fashion or brand signal." },
    { q: "How do I make a stylish username for Instagram?", a: "Build a stylish username for Instagram by pairing one strong visual or texture word with a clean second word. Keep the result short, avoid too much punctuation, and check that the handle still looks good in comments and profile links." },
    { q: "What is an instagram style username?", a: "An Instagram style username is a handle that communicates fashion, mood, or design through its wording. That means it feels elevated, cohesive, and easy to position as a personal brand." },
    { q: "What is the best stylish username for Instagram?", a: "The best stylish username for Instagram is both memorable and stylistically aligned with your profile. Examples from this page include velvet.expert, neon.chic, and mode.house — they all feel premium and easy to brand." },
    { q: "How do I choose a username style for Instagram?", a: "Choose a username style for Instagram by matching your handle to the mood you want to project: luxe, street, soft, minimal, or brand-focused. Pick one style theme and keep the language consistent across both words." },
];

export const seoBlocks: SeoBlockItem[] = [
    {
        h2: "Instagram Username Style — How to Make Your Handle Look Stylish",
        body: "A strong Instagram username style is built from clear, visual words that read like fashion instead of a random string. To create one, choose a refined first word (velvet, neon, slate, silk) and a clean second word (expert, glow, house, mode). This is the foundation for a stylish username for Instagram that performs well in search and feels premium in your bio.",
    },
    {
        h2: "Stylish Username for Instagram — Best Practices",
        body: [
            "Short and simple handles are the most stylish because they are easier to read and tag.",
            "Use spacing with dots or choose a compact two-word combination: velvet.expert, metro.rose, mode.house.",
            "Avoid needless punctuation, long numbers, or words that make the handle look cluttered.",
        ],
    },
    {
        h2: "Instagram Style Username — What Works Best",
        body: "A good Instagram style username blends fashion language with personal identity. Use words like chic, luxe, mode, urban, or glow, and pair them in a way that still sounds brandable. This page is designed to cover broad searches for Instagram username style and instagram style username while keeping the handle options fresh and distinct.",
    },
    {
        h2: "Username Style for Instagram — Design Your Handle",
        body: "Design your username style for Instagram by keeping the tone consistent across both words. If you want a polished look, choose luxury words and neutrals. If you want a street style look, choose city, neon, or edgy words. The right combination makes the handle feel intentional and stylish.",
    },
    {
        h2: "Best Stylish Username for Instagram — Use the Right Signal Words",
        body: "The best stylish username for Instagram uses words that signal fashion, mood, or premium content. Examples: velvet.expert, neon.chic, chrome.haze, mode.house, city.royal. These handles feel purposeful and are easy to build a profile around.",
    },
];

export const relatedPages: RelatedPageItem[] = [
    { href: "/usernames/aesthetic-instagram-usernames", title: "Aesthetic Instagram Usernames", emoji: "✨", description: "Soft, mood-driven username ideas for Instagram." },
    { href: "/usernames/attitude-instagram-usernames", title: "Attitude Instagram Usernames", emoji: "🔥", description: "Bold, powerful handles for attitude-driven profiles." },
    { href: "/usernames/instagram-username-for-girls", title: "Instagram Username for Girls", emoji: "🌸", description: "Styled username ideas tailored for girl profiles." },
    { href: "/usernames/instagram-usernames-for-boys", title: "Instagram Usernames for Boys", emoji: "🌙", description: "Male-focused username collections with style and edge." },
    { href: "/bios/instagram-stylish-bio", title: "Instagram Stylish Bio", emoji: "📝", description: "Bios that match your stylish username and profile tone." },
];
