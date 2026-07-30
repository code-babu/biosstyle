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
    {
        url: "/instagram-hijab-dp/minimal-beige-hijab-dp.webp",
        label: "Minimal Beige Hijab DP",
        keyword: "minimal beige instagram hijab dp",
        alt: "Elegant Muslim woman wearing a beige hijab against a minimal beige background for Instagram profile picture.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/cafe-hijab-dp.webp",
        label: "Cafe Hijab DP",
        keyword: "cafe aesthetic instagram hijab dp",
        alt: "Stylish hijabi woman sitting in a cozy cafe for Instagram profile picture.",
        h: "h-72"
    },
    {
        url: "/instagram-hijab-dp/rain-hijab-dp.webp",
        label: "Rainy Day Hijab DP",
        keyword: "rain aesthetic hijab dp instagram",
        alt: "Beautiful hijabi girl standing in light rain for Instagram DP.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/sunset-hijab-dp.webp",
        label: "Sunset Hijab DP",
        keyword: "sunset instagram hijab dp",
        alt: "Young Muslim woman wearing a hijab during a colorful sunset.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/mountain-hijab-dp.webp",
        label: "Mountain Hijab DP",
        keyword: "mountain aesthetic hijab dp",
        alt: "Hijabi girl standing with scenic mountains behind her.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/luxury-car-hijab-dp.webp",
        label: "Luxury Car Hijab DP",
        keyword: "luxury car hijab dp instagram",
        alt: "Fashionable hijabi woman beside a luxury car.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/flower-hijab-dp.webp",
        label: "Flower Garden Hijab DP",
        keyword: "flower hijab dp aesthetic",
        alt: "Muslim woman surrounded by colorful flowers for Instagram DP.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/library-hijab-dp.webp",
        label: "Library Hijab DP",
        keyword: "library hijab dp instagram",
        alt: "Elegant hijabi student in a modern library.",
        h: "h-72"
    },
    {
        url: "/instagram-hijab-dp/university-hijab-dp.webp",
        label: "University Hijab DP",
        keyword: "university hijab dp girl",
        alt: "Confident Muslim student wearing hijab on university campus.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/neon-hijab-dp.webp",
        label: "Neon Lights Hijab DP",
        keyword: "neon hijab dp instagram",
        alt: "Hijabi woman standing under colorful neon lights.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/night-city-hijab-dp.webp",
        label: "Night City Hijab DP",
        keyword: "night city hijab dp",
        alt: "Muslim woman wearing a hijab in a vibrant city at night.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/forest-hijab-dp.webp",
        label: "Forest Hijab DP",
        keyword: "forest hijab dp aesthetic",
        alt: "Beautiful hijabi woman in a peaceful forest.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/golden-hour-hijab-dp.webp",
        label: "Golden Hour Hijab DP",
        keyword: "golden hour instagram hijab dp aesthetic",
        alt: "Elegant Muslim woman wearing a beige hijab during golden hour.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/coffee-shop-hijab-dp.webp",
        label: "Coffee Shop Hijab DP",
        keyword: "coffee shop hijab dp",
        alt: "Stylish Muslim woman enjoying coffee in a modern coffee shop.",
        h: "h-72"
    },
    {
        url: "/instagram-hijab-dp/black-wall-hijab-dp.webp",
        label: "Black Wall Hijab DP",
        keyword: "black wall hijab dp",
        alt: "Minimal black wall portrait of a hijabi woman.",
        h: "h-64"
    },
    {
        url: "/instagram-hijab-dp/modern-architecture-hijab-dp.webp",
        label: "Modern Architecture Hijab DP",
        keyword: "architecture hijab dp",
        alt: "Fashionable hijabi woman near modern architecture.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/beach-hijab-dp.webp",
        label: "Beach Hijab DP",
        keyword: "beach hijab dp instagram",
        alt: "Muslim woman wearing a flowing hijab by the beach.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/pink-sky-hijab-dp.webp",
        label: "Pink Sky Hijab DP",
        keyword: "pink sky hijab dp",
        alt: "Elegant hijabi woman beneath a dreamy pink sky.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/white-studio-hijab-dp.webp",
        label: "White Studio Hijab DP",
        keyword: "white studio hijab dp",
        alt: "Professional studio portrait of a Muslim woman wearing a hijab.",
        h: "h-64"
    },
    {
        url: "/instagram-hijab-dp/royal-palace-hijab-dp.webp",
        label: "Royal Palace Hijab DP",
        keyword: "royal palace hijab dp",
        alt: "Elegant hijabi woman standing inside a royal palace.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/vintage-street-hijab-dp.webp",
        label: "Vintage Street Hijab DP",
        keyword: "vintage street hijab dp",
        alt: "Stylish hijabi woman walking through a vintage street.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/garden-hijab-dp.webp",
        label: "Garden Hijab DP",
        keyword: "garden hijab dp",
        alt: "Young Muslim woman surrounded by a lush garden.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/mirror-selfie-hijab-dp.webp",
        label: "Mirror Selfie Hijab DP",
        keyword: "mirror selfie hijab dp",
        alt: "Fashionable hijabi mirror selfie profile picture.",
        h: "h-72"
    },
    {
        url: "/instagram-hijab-dp/balcony-hijab-dp.webp",
        label: "Balcony Hijab DP",
        keyword: "balcony hijab dp",
        alt: "Muslim woman standing on a modern balcony.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/snow-hijab-dp.webp",
        label: "Snow Hijab DP",
        keyword: "snow hijab dp",
        alt: "Beautiful hijabi woman standing in snowfall.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/autumn-hijab-dp.webp",
        label: "Autumn Hijab DP",
        keyword: "autumn hijab dp",
        alt: "Hijabi woman surrounded by colorful autumn leaves.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/luxury-home-hijab-dp.webp",
        label: "Luxury Home Hijab DP",
        keyword: "luxury home hijab dp",
        alt: "Elegant hijabi woman inside a luxury modern home.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/desert-hijab-dp.webp",
        label: "Desert Hijab DP",
        keyword: "desert hijab dp",
        alt: "Muslim woman wearing a flowing hijab in the desert.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/mosque-hijab-dp.webp",
        label: "Mosque Hijab DP",
        keyword: "mosque hijab dp",
        alt: "Elegant Muslim woman wearing hijab outside a beautiful mosque.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/cherry-blossom-hijab-dp.webp",
        label: "Cherry Blossom Hijab DP",
        keyword: "cherry blossom hijab dp",
        alt: "Hijabi woman under blooming cherry blossoms.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/paris-street-hijab-dp.webp",
        label: "Paris Street Hijab DP",
        keyword: "paris street hijab dp",
        alt: "Stylish Muslim woman walking on a Paris street.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/blue-ocean-hijab-dp.webp",
        label: "Blue Ocean Hijab DP",
        keyword: "blue ocean hijab dp",
        alt: "Beautiful hijabi woman beside a blue ocean.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/window-light-hijab-dp.webp",
        label: "Window Light Hijab DP",
        keyword: "window light hijab dp",
        alt: "Soft window light portrait of a Muslim woman.",
        h: "h-72"
    },
    {
        url: "/instagram-hijab-dp/studio-portrait-hijab-dp.webp",
        label: "Studio Portrait Hijab DP",
        keyword: "studio portrait hijab dp",
        alt: "Professional hijab portrait in a photography studio.",
        h: "h-64"
    },
    {
        url: "/instagram-hijab-dp/green-park-hijab-dp.webp",
        label: "Green Park Hijab DP",
        keyword: "green park hijab dp",
        alt: "Hijabi woman smiling in a green park.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/old-town-hijab-dp.webp",
        label: "Old Town Hijab DP",
        keyword: "old town hijab dp",
        alt: "Elegant Muslim woman in a historic old town.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/luxury-hotel-hijab-dp.webp",
        label: "Luxury Hotel Hijab DP",
        keyword: "luxury hotel hijab dp",
        alt: "Stylish hijabi woman in a luxury hotel lobby.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/book-store-hijab-dp.webp",
        label: "Book Store Hijab DP",
        keyword: "book store hijab dp",
        alt: "Muslim woman browsing books in a bookstore.",
        h: "h-72"
    },
    {
        url: "/instagram-hijab-dp/airport-hijab-dp.webp",
        label: "Airport Hijab DP",
        keyword: "airport hijab dp",
        alt: "Travel aesthetic hijabi woman at an airport.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/rooftop-hijab-dp.webp",
        label: "Rooftop Hijab DP",
        keyword: "rooftop hijab dp",
        alt: "Fashionable hijabi woman standing on a rooftop.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/soft-clouds-hijab-dp.webp",
        label: "Soft Clouds Hijab DP",
        keyword: "soft clouds hijab dp",
        alt: "Elegant hijabi woman beneath soft clouds.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/wedding-garden-hijab-dp.webp",
        label: "Wedding Garden Hijab DP",
        keyword: "wedding garden hijab dp",
        alt: "Beautiful Muslim woman in a floral wedding garden.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/luxury-mall-hijab-dp.webp",
        label: "Luxury Mall Hijab DP",
        keyword: "luxury mall hijab dp",
        alt: "Stylish hijabi woman shopping in a luxury mall.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/street-fashion-hijab-dp.webp",
        label: "Street Fashion Hijab DP",
        keyword: "street fashion hijab dp",
        alt: "Modern street fashion portrait of a hijabi woman.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/brown-aesthetic-hijab-dp.webp",
        label: "Brown Aesthetic Hijab DP",
        keyword: "brown aesthetic hijab dp",
        alt: "Elegant brown aesthetic hijab profile picture.",
        h: "h-72"
    },
    {
        url: "/instagram-hijab-dp/dark-moody-hijab-dp.webp",
        label: "Dark Moody Hijab DP",
        keyword: "dark aesthetic hijab dp",
        alt: "Dark moody portrait of a hijabi woman.",
        h: "h-96"
    },
    {
        url: "/instagram-hijab-dp/white-flowers-hijab-dp.webp",
        label: "White Flowers Hijab DP",
        keyword: "white flowers hijab dp",
        alt: "Beautiful Muslim woman surrounded by white flowers.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/golden-leaves-hijab-dp.webp",
        label: "Golden Leaves Hijab DP",
        keyword: "golden leaves hijab dp",
        alt: "Hijabi woman surrounded by golden leaves.",
        h: "h-80"
    },
    {
        url: "/instagram-hijab-dp/coffee-aesthetic-hijab-dp.webp",
        label: "Coffee Aesthetic Hijab DP",
        keyword: "coffee aesthetic hijab dp",
        alt: "Warm coffee aesthetic portrait of a hijabi woman.",
        h: "h-72"
    },
    {
        url: "/instagram-hijab-dp/minimal-white-hijab-dp.webp",
        label: "Minimal White Hijab DP",
        keyword: "minimal white hijab dp",
        alt: "Clean minimal white background hijab profile picture.",
        h: "h-64"
    }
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