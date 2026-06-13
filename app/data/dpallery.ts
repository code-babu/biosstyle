export type DPCategory =
    | "all"
    | "cute"
    | "aesthetic"
    | "hidden-face"
    | "simple"
    | "beautiful"
    | "girls"
    | "sad"
    | "with-quotes"
    | "hijab"
    | "love"
    ;

export interface DPItem {
    id: string;
    url: string;
    alt: string; 
    label: string;
    category: DPCategory[];
    keyword: string;
    h: string; 
    isNew?: boolean;
    quote?: string;
}

const COUPLE_DP = [
    {
        url: '/couple-dp-for-instagram/couple-dp-for-instagram-sunset-love.webp',
        label: 'Sunset Love ',
        keyword: 'romantic couple dp for instagram',
        h: 'h-72',
    },
    {
        url: '/couple-dp-for-instagram/couple-dp-for-instagram-rooftop-romance.webp',
        label: 'Rooftop Romance ',
        keyword: 'cute couple dp for instagram',
        h: 'h-96',
    },
    {
        url: '/couple-dp-for-instagram/couple-dp-for-instagram-neon-couple-vibes.webp',
        label: 'Neon Couple Vibes ',
        keyword: 'neon couple dp for instagram',
        h: 'h-60',
    },
    {
        url: '/couple-dp-for-instagram/couple-dp-for-instagram-blooming-together.webp',
        label: 'Blooming Together ',
        keyword: 'floral couple dp for instagram',
        h: 'h-80',
    },
    {
        url: '/couple-dp-for-instagram/couple-dp-for-instagram-classic-love.webp',
        label: 'Classic Love ',
        keyword: 'minimalist couple dp for instagram',
        h: 'h-64',
    },
    {
        url: '/couple-dp-for-instagram/couple-dp-for-instagram-moonlit-hearts.webp',
        label: 'Moonlit Hearts ',
        keyword: 'moonlight couple dp for instagram',
        h: 'h-80',
    },
];

const INSTA_DP_FOR_GIRLS = [
    {
        url: '/instagram-dp-for-girl/instagram-dp-for-girl-golden-glow-girl-dp.webp',
        label: 'Golden Glow Girl ',
        keyword: 'girl with soft golden-hour portrait',
        h: 'h-64',
    },
    {
        url: '/instagram-dp-for-girl/instagram-dp-for-girl-urban-trendsetter.webp',
        label: 'Urban Trendsetter ',
        keyword: 'girl with street style portrait',
        h: 'h-72',
    },
    {
        url: '/instagram-dp-for-girl/instagram-dp-for-girl-bloom-beauty.webp',
        label: 'Bloom Beauty ',
        keyword: 'Cute floral Instagram DP for girl aesthetic',
        h: 'h-80',
    },
    {
        url: '/instagram-dp-for-girl/instagram-dp-for-girl-sunset-queen.webp',
        label: 'Sunset Queen ',
        keyword: 'Sunset silhouette Instagram DP for girl',
        h: 'h-72',
    },
    {
        url: '/instagram-dp-for-girl/instagram-dp-for-girl-minimal-chic.webp',
        label: 'Minimal Chic ',
        keyword: 'Minimalist Instagram DP for girl portrait',
        h: 'h-60',
    },
    {
        url: '/instagram-dp-for-girl/instagram-dp-for-girl-pink-glam.webp',
        label: 'Pink Glam ',
        keyword: 'Glamorous pink Instagram DP for girl',
        h: 'h-84',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-lavender-dream-profile-picture.webp',
        label: 'Lavender Dream DP',
        keyword: 'Best Instagram DP for girls in lavender flower field with dreamy aesthetic portrait',
        h: 'h-64',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-street-style-profile-picture.webp',
        label: 'Street Style DP',
        keyword: 'Best Instagram DP for girls with trendy streetwear fashion and graffiti background',
        h: 'h-96',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-luxury-queen-profile-picture.webp',
        label: 'Luxury Queen DP',
        keyword: 'Best Instagram DP for girls with luxury fashion style and city night background',
        h: 'h-84',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-minimal-muse-profile-picture.webp',
        label: 'Minimal Muse DP',
        keyword: 'Best Instagram DP for girls with minimalist aesthetic and soft natural lighting',
        h: 'h-64',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-sunset-silhouette-profile-picture.webp',
        label: 'Sunset Silhouette DP',
        keyword: 'Best Instagram DP for girls with sunset silhouette and ocean view background',
        h: 'h-72',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-neon-street-profile-picture.webp',
        label: 'Neon Street DP',
        keyword: 'Best Instagram DP for girls with neon city lights and urban fashion aesthetic',
        h: 'h-64',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-vintage-charm-profile-picture.webp',
        label: 'Vintage Charm DP',
        keyword: 'Best Instagram DP for girls with vintage style portrait and retro vibes',
        h: 'h-96',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-moonlight-magic-profile-picture.webp',
        label: 'Moonlight Magic DP',
        keyword: 'Best Instagram DP for girls with dreamy moonlight portrait and fairy lights',
        h: 'h-84',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-royal-grace-profile-picture.webp',
        label: 'Royal Grace DP',
        keyword: 'Best Instagram DP for girls with elegant traditional outfit and graceful look',
        h: 'h-64',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-mountain-serenity-profile-picture.webp',
        label: 'Mountain Serenity DP',
        keyword: 'Best Instagram DP for girls with nature aesthetic and mountain lake background',
        h: 'h-96',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-floral-art-profile-picture.webp',
        label: 'Floral Art DP',
        keyword: 'Best Instagram DP for girls with artistic floral portrait and pastel colors',
        h: 'h-72',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-coffee-mood-profile-picture.webp',
        label: 'Coffee Mood DP',
        keyword: 'Best Instagram DP for girls with cozy cafe aesthetic and coffee portrait',
        h: 'h-64',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-rooftop-chic-profile-picture.webp',
        label: 'Rooftop Chic DP',
        keyword: 'Best Instagram DP for girls with modern fashion style and rooftop view',
        h: 'h-96',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-rainy-night-profile-picture.webp',
        label: 'Rainy Night DP',
        keyword: 'Best Instagram DP for girls with cinematic rainy night portrait and city lights',
        h: 'h-72',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-blossom-beauty-profile-picture.webp',
        label: 'Blossom Beauty DP',
        keyword: 'Best Instagram DP for girls with cherry blossom aesthetic and soft pink tones',
        h: 'h-64',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-street-style-profile-pic.webp',
        label: 'Street Style',
        keyword: 'Best Instagram DP for girls with trendy streetwear fashion and graffiti background',
        h: 'h-84',
    },
    {
        url: '/instagram-dp-for-girl/best-instagram-dp-for-girls-lavender-dream-profile-pic.webp',
        label: 'Dream in Lavender',
        keyword: 'Best Instagram DP for girls in lavender flower field with dreamy aesthetic portrait',
        h: 'h-64',
    },
]

const INSTA_HIJAB_DP = [
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-minimal-beige-aesthetic.webp',
        label: 'Minimal Beige Hijab DP',
        keyword: 'elegant instagram hijab dp with minimalist beige aesthetic',
        h: 'h-64',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-city-lights-aesthetic.webp',
        label: 'City Lights Hijab DP',
        keyword: 'urban instagram hijab dp with city lights background',
        h: 'h-72',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-sunset-silhouette-aesthetic.webp',
        label: 'Sunset Silhouette Hijab DP',
        keyword: 'sunset silhouette instagram hijab dp aesthetic',
        h: 'h-80',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-cherry-blossom-aesthetic.webp',
        label: 'Blossom Beauty Hijab DP',
        keyword: 'floral instagram hijab dp with cherry blossoms',
        h: 'h-94',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-emerald-luxury-style.webp',
        label: 'Emerald Luxury Hijab DP',
        keyword: 'luxury instagram hijab dp with emerald green style',
        h: 'h-80',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-mountain-lake-aesthetic.webp',
        label: 'Mountain Serenity Hijab DP',
        keyword: 'nature-inspired instagram hijab dp by mountain lake',
        h: 'h-64',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-neon-glow-aesthetic.webp',
        label: 'Neon Glow Hijab DP',
        keyword: 'neon aesthetic instagram hijab dp portrait',
        h: 'h-94',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-vintage-rose-aesthetic.webp',
        label: 'Vintage Rose Hijab DP',
        keyword: 'vintage instagram hijab dp with warm tones',
        h: 'h-60',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-cozy-reader-aesthetic.webp',
        label: 'Cozy Reader Hijab DP',
        keyword: 'cozy café instagram hijab dp aesthetic portrait',
        h: 'h-64',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-rainy-mood-aesthetic.webp',
        label: 'Rainy Mood Hijab DP',
        keyword: 'cinematic instagram hijab dp in rainy atmosphere',
        h: 'h-80',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-lavender-field-aesthetic.webp',
        label: 'Lavender Dreams Hijab DP',
        keyword: 'dreamy instagram hijab dp in lavender field',
        h: 'h-72',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-golden-grace-luxury.webp',
        label: 'Golden Grace Hijab DP',
        keyword: 'luxury marble instagram hijab dp portrait',
        h: 'h-94',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-watercolor-artistic.webp',
        label: 'Watercolor Muse Hijab DP',
        keyword: 'artistic instagram hijab dp with watercolor effect',
        h: 'h-64',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-golden-night-bokeh.webp',
        label: 'Golden Night Hijab DP',
        keyword: 'instagram hijab dp with fairy light bokeh aesthetic',
        h: 'h-80',
    },
    {
        url: '/instagram-hijab-dp/instagram-hijab-dp-islamic-heritage-elegant.webp',
        label: 'Timeless Heritage Hijab DP',
        keyword: 'elegant instagram hijab dp with islamic architecture',
        h: 'h-72',
    },
];


const AESTHETIC_DP_FOR_INSTAGRAM = [
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-minimalist-beige.webp',
        label: 'Minimalist Beige DP',
        keyword: 'aesthetic dp for instagram with minimalist beige portrait',
        h: 'h-94',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-sunset-silhouette.webp',
        label: 'Sunset Silhouette DP',
        keyword: 'aesthetic dp for instagram sunset silhouette profile picture',
        h: 'h-64',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-luxury-gold-glow.webp',
        label: 'Luxury Gold Glow DP',
        keyword: 'luxury aesthetic dp for instagram with golden city lights',
        h: 'h-72',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-nature-escape.webp',
        label: 'Nature Escape DP',
        keyword: 'aesthetic dp for instagram nature-inspired mountain portrait',
        h: 'h-80',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-vintage-street.webp',
        label: 'Vintage Street DP',
        keyword: 'vintage aesthetic dp for instagram retro street portrait',
        h: 'h-94',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-neon-city.webp',
        label: 'Neon City DP',
        keyword: 'aesthetic dp for instagram neon urban night portrait',
        h: 'h-64',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-dream-cloud.webp',
        label: 'Dream Cloud DP',
        keyword: 'dreamy aesthetic dp for instagram with pastel clouds',
        h: 'h-72',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-monochrome-elegance.webp',
        label: 'Monochrome Elegance DP',
        keyword: 'black and white aesthetic dp for instagram portrait',
        h: 'h-80',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-mirror-mood.webp',
        label: 'Mirror Mood DP',
        keyword: 'aesthetic dp for instagram mirror reflection portrait',
        h: 'h-94',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-rainy-day.webp',
        label: 'Rainy Day DP',
        keyword: 'aesthetic dp for instagram rainy day portrait',
        h: 'h-64',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-blossom-dream.webp',
        label: 'Blossom Dream DP',
        keyword: 'aesthetic dp for instagram with cherry blossom background',
        h: 'h-72',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-skyline-vibes.webp',
        label: 'Skyline Vibes DP',
        keyword: 'aesthetic dp for instagram rooftop city portrait',
        h: 'h-64',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-coffeehouse-aesthetic.webp',
        label: 'Coffeehouse Aesthetic DP',
        keyword: 'aesthetic dp for instagram cozy cafe portrait',
        h: 'h-94',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-moonlight-serenity.webp',
        label: 'Moonlight Serenity DP',
        keyword: 'aesthetic dp for instagram moonlit silhouette profile',
        h: 'h-64',
    },
    {
        url: '/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-soft-glow.webp',
        label: 'Soft Glow DP',
        keyword: 'aesthetic dp for instagram artistic bokeh portrait',
        h: 'h-72    ',
    },
];


const SAD_DP_FOR_INSTAGRAM = [
    {
        url: '/sad-dp-for-instagram/rainy-night-sad-dp.webp',
        label: 'Rainy Night Sad DP',
        keyword: 'sad dp for instagram with rainy night aesthetic portrait',
        h: 'h-96',
    },
    {
        url: '/sad-dp-for-instagram/rooftop-solitude-sad-dp.webp',
        label: 'Rooftop Solitude DP',
        keyword: 'sad dp for instagram silhouette on rooftop at sunset',
        h: 'h-64',
    },
    {
        url: '/sad-dp-for-instagram/fairy-light-sad-dp.webp',
        label: 'Fairy Light Sad DP',
        keyword: 'sad dp for instagram with fairy lights and emotional mood',
        h: 'h-80',
    },
    {
        url: '/sad-dp-for-instagram/luxury-melancholy-sad-dp.webp',
        label: 'Luxury Melancholy DP',
        keyword: 'elegant sad dp for instagram with luxury aesthetic',
        h: 'h-72',
    },
    {
        url: '/sad-dp-for-instagram/autumn-memory-sad-dp.webp',
        label: 'Autumn Memory DP',
        keyword: 'vintage sad dp for instagram with autumn aesthetic',
        h: 'h-96',
    },
    {
        url: '/sad-dp-for-instagram/smoke-and-silence-sad-dp.webp',
        label: 'Smoke & Silence DP',
        keyword: 'black and white sad dp for instagram profile picture',
        h: 'h-64',
    },
    {
        url: '/sad-dp-for-instagram/midnight-alley-sad-dp.webp',
        label: 'Midnight Alley DP',
        keyword: 'urban sad dp for instagram with night city lights',
        h: 'h-80',
    },
    {
        url: '/sad-dp-for-instagram/misty-morning-sad-dp.webp',
        label: 'Misty Morning DP',
        keyword: 'sad dp for instagram near foggy lake scenery',
        h: 'h-72',
    },
    {
        url: '/sad-dp-for-instagram/ocean-thoughts-sad-dp.webp',
        label: 'Ocean Thoughts DP',
        keyword: 'sad dp for instagram with ocean silhouette view',
        h: 'h-96',
    },
    {
        url: '/sad-dp-for-instagram/neon-heartbreak-sad-dp.webp',
        label: 'Neon Heartbreak DP',
        keyword: 'sad dp for instagram with neon anime aesthetic',
        h: 'h-64',
    },
    {
        url: '/sad-dp-for-instagram/rose-shadow-sad-dp.webp',
        label: 'Rose Shadow DP',
        keyword: 'artistic sad dp for instagram with dark roses',
        h: 'h-80',
    },
    {
        url: '/sad-dp-for-instagram/window-reflections-sad-dp.webp',
        label: 'Window Reflections DP',
        keyword: 'sad dp for instagram with rainy train window scene',
        h: 'h-72',
    },
    {
        url: '/sad-dp-for-instagram/winter-silence-sad-dp.webp',
        label: 'Winter Silence DP',
        keyword: 'winter sad dp for instagram with snowy aesthetic',
        h: 'h-96',
    },
    {
        url: '/sad-dp-for-instagram/cosmic-emotions-sad-dp.webp',
        label: 'Cosmic Emotions DP',
        keyword: 'creative sad dp for instagram with galaxy art style',
        h: 'h-64',
    },
    {
        url: '/sad-dp-for-instagram/quiet-reflection-sad-dp.webp',
        label: 'Quiet Reflection DP',
        keyword: 'minimalist sad dp for instagram profile picture',
        h: 'h-80',
    },
];

const INSTAGRAM_CUTE_DP = [
    {
        url: '/instagram-cute-dp/pastel-sweet-dp.webp',
        label: 'Pastel Sweet DP',
        keyword: 'Instagram cute DP with pastel pink aesthetic portrait',
        h: 'h-96',
    },
    {
        url: '/instagram-cute-dp/blossom-dream-dp.webp',
        label: 'Blossom Dream DP',
        keyword: 'Cute Instagram DP with cherry blossom background',
        h: 'h-80',
    },
    {
        url: '/instagram-cute-dp/rooftop-glow-dp.webp',
        label: 'Rooftop Glow DP',
        keyword: 'Urban Instagram cute DP with city sunset vibes',
        h: 'h-72',
    },
    {
        url: '/instagram-cute-dp/retro-charm-dp.webp',
        label: 'Retro Charm DP',
        keyword: 'Vintage-inspired Instagram cute DP portrait',
        h: 'h-96',
    },
    {
        url: '/instagram-cute-dp/misty-morning-dp.webp',
        label: 'Misty Morning DP',
        keyword: 'Nature-inspired cute Instagram DP by a lake',
        h: 'h-64',
    },
    {
        url: '/instagram-cute-dp/sunset-silhouette-dp.webp',
        label: 'Sunset Silhouette DP',
        keyword: 'Sunset silhouette Instagram cute DP',
        h: 'h-80',
    },
    {
        url: '/instagram-cute-dp/fairy-glow-dp.webp',
        label: 'Fairy Glow DP',
        keyword: 'Cute Instagram DP with fairy light bokeh',
        h: 'h-72',
    },
    {
        url: '/instagram-cute-dp/lavender-bliss-dp.webp',
        label: 'Lavender Bliss DP',
        keyword: 'Lavender field Instagram cute DP portrait',
        h: 'h-96',
    },
    {
        url: '/instagram-cute-dp/neon-nights-dp.webp',
        label: 'Neon Nights DP',
        keyword: 'Neon aesthetic Instagram cute DP portrait',
        h: 'h-64',
    },
    {
        url: '/instagram-cute-dp/cozy-reader-dp.webp',
        label: 'Cozy Reader DP',
        keyword: 'Cozy reading-themed Instagram cute DP',
        h: 'h-80',
    },
    {
        url: '/instagram-cute-dp/sunflower-smile-dp.webp',
        label: 'Sunflower Smile DP',
        keyword: 'Sunflower-themed Instagram cute DP',
        h: 'h-72',
    },
    {
        url: '/instagram-cute-dp/cloud-garden-dp.webp',
        label: 'Cloud Garden DP',
        keyword: 'Dreamy fantasy Instagram cute DP portrait',
        h: 'h-96',
    },
    {
        url: '/instagram-cute-dp/luxe-minimal-dp.webp',
        label: 'Luxe Minimal DP',
        keyword: 'Luxury minimalist Instagram cute DP',
        h: 'h-64',
    },
    {
        url: '/instagram-cute-dp/rainy-mood-dp.webp',
        label: 'Rainy Mood DP',
        keyword: 'Rainy cinematic Instagram cute DP portrait',
        h: 'h-80',
    },
    {
        url: '/instagram-cute-dp/butterfly-magic-dp.webp',
        label: 'Butterfly Magic DP',
        keyword: 'Butterfly garden Instagram cute DP',
        h: 'h-72',
    },
];

const LOVE_DP_FOR_INSTAGRAM = [
    {
        url: '/love-dp-for-instagram/rose-romance-dp.webp',
        label: 'Rose Romance DP',
        keyword: 'Romantic love DP for Instagram with rose and sunset glow',
        h: 'h-72',
    },
    {
        url: '/love-dp-for-instagram/sunset-love-silhouette.webp',
        label: 'Sunset Love Silhouette',
        keyword: 'Sunset couple silhouette love DP for Instagram',
        h: 'h-96',
    },
    {
        url: '/love-dp-for-instagram/fairy-light-love-dp.webp',
        label: 'Fairy Light Love DP',
        keyword: 'Cute aesthetic love DP for Instagram with fairy lights',
        h: 'h-80',
    },
    {
        url: '/love-dp-for-instagram/neon-heart-dp.webp',
        label: 'Neon Heart DP',
        keyword: 'Urban neon love DP for Instagram profile picture',
        h: 'h-64',
    },
    {
        url: '/love-dp-for-instagram/royal-romance-dp.webp',
        label: 'Royal Romance DP',
        keyword: 'Elegant red dress love DP for Instagram',
        h: 'h-[28rem]',
    },
    {
        url: '/love-dp-for-instagram/blossom-love-dp.webp',
        label: 'Blossom Love DP',
        keyword: 'Cherry blossom love DP for Instagram aesthetic',
        h: 'h-72',
    },
    {
        url: '/love-dp-for-instagram/dream-heart-art-dp.webp',
        label: 'Dream Heart Art DP',
        keyword: 'Artistic double exposure love DP for Instagram',
        h: 'h-[26rem]',
    },
    {
        url: '/love-dp-for-instagram/vintage-love-notes-dp.webp',
        label: 'Vintage Love Notes DP',
        keyword: 'Vintage love letter DP for Instagram profile',
        h: 'h-96',
    },
    {
        url: '/love-dp-for-instagram/lavender-love-dp.webp',
        label: 'Lavender Love DP',
        keyword: 'Lavender field love DP for Instagram',
        h: 'h-80',
    },
    {
        url: '/love-dp-for-instagram/minimal-heart-dp.webp',
        label: 'Minimal Heart DP',
        keyword: 'Minimalist love DP for Instagram with heart',
        h: 'h-60',
    },
    {
        url: '/love-dp-for-instagram/rainy-love-mood-dp.webp',
        label: 'Rainy Love Mood DP',
        keyword: 'Rainy romantic love DP for Instagram profile',
        h: 'h-[30rem]',
    },
    {
        url: '/love-dp-for-instagram/moonlit-love-dp.webp',
        label: 'Moonlit Love DP',
        keyword: 'Moonlight fantasy love DP for Instagram',
        h: 'h-72',
    },
    {
        url: '/love-dp-for-instagram/coffee-love-dp.webp',
        label: 'Coffee Love DP',
        keyword: 'Cozy cafe love DP for Instagram aesthetic',
        h: 'h-64',
    },
    {
        url: '/love-dp-for-instagram/luxury-love-dp.webp',
        label: 'Luxury Love DP',
        keyword: 'Luxury couple love DP for Instagram profile',
        h: 'h-[27rem]',
    },
    {
        url: '/love-dp-for-instagram/sunrise-love-dp.webp',
        label: 'Sunrise Love DP',
        keyword: 'Nature love DP for Instagram with sunrise lake',
        h: 'h-80',
    },
];


export {
    COUPLE_DP,
    INSTA_DP_FOR_GIRLS,
    INSTA_HIJAB_DP,
    AESTHETIC_DP_FOR_INSTAGRAM,
    SAD_DP_FOR_INSTAGRAM,
    INSTAGRAM_CUTE_DP,
    LOVE_DP_FOR_INSTAGRAM
}