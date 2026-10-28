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
  | "love";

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

export interface DPHubCard {
  href: string;
  title: string;
  shortTitle: string;
  description: string;
  emoji: string;
  badge?: string;
  gradient: "pink" | "purple" | "cyan" | "multi";
  sampleImage: string;
  sampleAlt: string;
}

export interface FeaturedDP {
  id: string;
  url: string;
  title: string;
  alt: string;
  category: string;
  tag: string;
}

export const dpHubMeta = {
  title: "Instagram DP – 1000+ Best HD Profile Pictures & DPs (2026)",
  description:
    "Explore 1000+ trending Instagram DP ideas in full HD. Download aesthetic, cute, couple matching, hijab, sad & stylish DP for Instagram profile pictures for free.",
  canonical: "https://www.biosstyle.com/dp",
  ogTitle: "Instagram DP – 1000+ Best HD Profile Pictures & DPs (2026)",
  ogDescription:
    "Find the perfect Instagram DP photo for your profile. Browse aesthetic, cute, couple, sad, and stylish DPs with 1-click free HD downloads.",
  ogImage: "https://www.biosstyle.com/og-image/biosstyle-og-image.webp",
};

export const dpHubCards: DPHubCard[] = [
  {
    href: "/dp/aesthetic-dp-for-instagram",
    title: "Aesthetic DP for Instagram",
    shortTitle: "Aesthetic DP",
    description:
      "Moody lighting, pastel hues, golden hour portraits, and artistic minimalist aesthetic instagram dp photo collections.",
    emoji: "🎨",
    badge: "🔥 Trending",
    gradient: "pink",
    sampleImage: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-luxury-gold-glow.webp",
    sampleAlt: "Aesthetic Instagram DP photo with warm golden hour portrait lighting",
  },
  {
    href: "/dp/instagram-dp-for-boys",
    title: "Instagram DP for Boys",
    shortTitle: "Boys DP",
    description:
      "Attitude king, gym fitness, dark shadow silhouettes, superbike racers & cool anime aesthetic DP for boys.",
    emoji: "🕶️",
    badge: "🔥 Trending",
    gradient: "cyan",
    sampleImage: "/instagram-dp-for-boys/instagram-dp-for-boys-streetwear-flagship.webp",
    sampleAlt: "Moody streetwear aesthetic Instagram DP for boys in black hoodie",
  },
  {
    href: "/dp/best-dp-for-instagram-for-girls",
    title: "Best DP for Instagram for Girls",
    shortTitle: "Best Girls DP",
    description:
      "Handpicked top-ranking instagram dp photo options for girls designed for maximum aesthetic impact and profile clarity.",
    emoji: "👸",
    badge: "⭐ 90K+ Popular",
    gradient: "purple",
    sampleImage: "/instagram-dp-for-girl/instagram-dp-for-girl-pink-glam.webp",
    sampleAlt: "Best DP for Instagram girl profile with glam pink tones",
  },
  {
    href: "/dp/couple-dp-for-instagram",
    title: "Couple DP for Instagram",
    shortTitle: "Couple DP",
    description:
      "Romantic matching couple dp for instagram, sunset silhouettes, and cute partner profile pictures ready to save.",
    emoji: "💑",
    gradient: "pink",
    sampleImage: "/couple-dp-for-instagram/couple-dp-for-instagram-golden-hour-cafe-romance.webp",
    sampleAlt: "Romantic couple DP for Instagram golden hour cafe romance profile picture",
  },
  {
    href: "/dp/instagram-cute-dp",
    title: "Instagram Cute DP",
    shortTitle: "Cute DP",
    description:
      "Charming, bubbly, and sweet instagram dp photo ideas with playful poses, soft pastels, and delightful smiles.",
    emoji: "🥰",
    gradient: "purple",
    sampleImage: "/instagram-cute-dp/pastel-sweet-dp.webp",
    sampleAlt: "Cute Instagram DP photo with sweet smiling portrait",
  },
  {
    href: "/dp/instagram-hijab-dp",
    title: "Instagram Hijab DP",
    shortTitle: "Hijab DP",
    description:
      "Elegant, modest, and modern hijab instagram dp options featuring soft natural lighting and graceful composition.",
    emoji: "🧕",
    gradient: "cyan",
    sampleImage: "/instagram-hijab-dp/instagram-hijab-dp-minimal-beige-aesthetic.webp",
    sampleAlt: "Elegant modest hijab Instagram DP photo with pastel tones",
  },
  {
    href: "/dp/love-dp-for-instagram",
    title: "Love DP for Instagram",
    shortTitle: "Love DP",
    description:
      "Heartwarming, aesthetic love and romantic dp for instagram to express affection and intimate connection.",
    emoji: "💕",
    gradient: "pink",
    sampleImage: "/love-dp-for-instagram/rose-romance-dp.webp",
    sampleAlt: "Romantic love DP for Instagram profile with glowing aesthetic",
  },
  {
    href: "/dp/sad-dp-for-instagram",
    title: "Sad DP for Instagram",
    shortTitle: "Sad DP",
    description:
      "Emotional, moody, and deep sad instagram dp photo selections capturing sorrow, loneliness, and thoughtful solitude.",
    emoji: "🌧️",
    gradient: "cyan",
    sampleImage: "/sad-dp-for-instagram/window-reflections-sad-dp.webp",
    sampleAlt: "Moody sad Instagram DP photo with rainy window reflection",
  },
];

export const featuredDPGallery: FeaturedDP[] = [
  {
    id: "dp-feat-dark-shadow-silhouette",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-dark-shadow-silhouette.webp",
    title: "Dark Moody Shadow Aesthetic DP",
    alt: "Dark moody shadow silhouette aesthetic DP for Instagram circular profile picture",
    category: "Aesthetic",
    tag: "Trending 2026",
  },
  {
    id: "dp-feat-golden-hour-glow-portrait",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-golden-hour-glow-portrait.webp",
    title: "Golden Hour Glow Aesthetic DP",
    alt: "Golden hour sunset glow aesthetic DP for Instagram profile avatar with warm bokeh",
    category: "Aesthetic",
    tag: "New Release",
  },
  {
    id: "dp-feat-vintage-35mm-film-portrait",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-vintage-35mm-film-portrait.webp",
    title: "Vintage 35mm Retro Film DP",
    alt: "Vintage 35mm retro film grain aesthetic DP for Instagram cute profile picture",
    category: "Aesthetic",
    tag: "Staff Pick",
  },
  {
    id: "dp-feat-cute-winter-outfits",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cute-winter-outfits-cozy-ideas.webp",
    title: "Cute Winter Outfits & Cozy Ideas",
    alt: "Cute winter outfits ideas cozy cream turtleneck sweater camel wool coat snowfall aesthetic DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-baggy-jeans-streetwear",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-baggy-jeans-outfit-aesthetic-denim.webp",
    title: "Baggy Jeans Outfit & Denim Aesthetic",
    alt: "Baggy jeans outfit aesthetic wide leg denim jeans leather bomber jacket street style DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-matching-outfits-aesthetic",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-matching-outfits-aesthetic-clothes.webp",
    title: "Matching Outfits & Aesthetic Clothes",
    alt: "Matching outfits for best friends aesthetic clothes wool blazers chic European street style DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-winter-wool-coat",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cozy-winter-wool-coat-outfit.webp",
    title: "Cozy Winter Wool Coat Outfit",
    alt: "Trending winter outfits cozy cream wool coat chunky knit scarf snowfall street aesthetic DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-winter-puffer-jacket",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-chic-winter-puffer-jacket-outfit.webp",
    title: "Chic Winter Puffer Jacket Outfit",
    alt: "Trending winter outfit ideas cropped ivory puffer jacket tailored warm wool trousers aesthetic DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-winter-shearling-jacket",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-winter-shearling-leather-jacket-look.webp",
    title: "Winter Shearling Jacket Look",
    alt: "Trending aesthetic winter outfits vintage espresso shearling aviator jacket cozy knit DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-baggy-jeans-outfit",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-aesthetic-baggy-jeans-outfit.webp",
    title: "Aesthetic Baggy Jeans Outfit",
    alt: "Trending jeans outfit ideas aesthetic baggy jeans street style denim pants Instagram DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-wide-leg-jeans-chic",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-wide-leg-jeans-outfit-chic.webp",
    title: "Chic Wide Leg Jeans Outfit",
    alt: "Trending wide leg jeans outfit ideas camel coat denim jeans aesthetic clothes DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-straight-leg-jeans",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-straight-leg-jeans-street-style.webp",
    title: "Straight Leg Jeans Street Style",
    alt: "Trending straight leg jeans outfit ideas oversized black blazer casual denim jeans aesthetic DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-apple-picking-outfit",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-apple-picking-fall-outfit.webp",
    title: "Apple Picking Outfit",
    alt: "Trending apple picking outfit ideas cozy cream knit sweater autumn orchard aesthetic clothes DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-rainy-day-outfit-men",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-rainy-day-outfit-men.webp",
    title: "Rainy Day Outfit Men",
    alt: "Trending rainy day outfit men charcoal trench coat umbrella street style aesthetic DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-modest-fashion-outfit",
    url: "/instagram-hijab-dp/instagram-hijab-dp-modest-fashion-trench-outfit.webp",
    title: "Modest Fashion Outfits",
    alt: "Trending modest fashion outfits camel trench coat silk hijab aesthetic clothes DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-thanksgiving-outfit-chic",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-thanksgiving-outfit-chic-sweater-skirt.webp",
    title: "Chic Thanksgiving Outfit",
    alt: "Trending Thanksgiving outfit ideas cozy cream knit sweater terracotta satin skirt aesthetic DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-matching-outfits-couple",
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-matching-outfits-camel-coat-aesthetic.webp",
    title: "Matching Couple Outfits",
    alt: "Trending matching outfits for couples aesthetic camel trench coats fall date Instagram DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-trendy-red-balayage",
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-trendy-hair-colors-vivid-red-balayage.webp",
    title: "Vivid Red Balayage Waves",
    alt: "Trendy hair colors vivid red balayage with high-gloss shine aesthetic girls DP for Instagram",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-trendy-blue-balayage",
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-trendy-hair-colors-sun-kissed-pastel-blue-balayage.webp",
    title: "Sun-Kissed Pastel Blue Balayage",
    alt: "Trendy hair colors sun-kissed balayage with pastel blue ombre highlights aesthetic girls DP for Instagram",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-best-friends-hug",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-best-friends-group-hug.webp",
    title: "Best Friends Group Hug",
    alt: "Trending best friends photos cozy group hug golden hour friendship aesthetic DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-hoco-hair",
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-hairstyles-for-hoco-half-up-waves.webp",
    title: "Hairstyles for Hoco Waves",
    alt: "Trending hairstyles for hoco with half-up braided crown and romantic waves girls DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-shacket",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cozy-plaid-flannel-shacket-outfit.webp",
    title: "Plaid Flannel Shacket Outfit",
    alt: "Trending cozy plaid flannel shacket layered fall outfit aesthetic Instagram DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-leopard",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-leopard-vest-turtleneck.webp",
    title: "Leopard Print Vest Style",
    alt: "Trending leopard print faux fur vest over black turtleneck aesthetic Instagram DP",
    category: "Trending",
    tag: "Pinterest Hit",
  },
  {
    id: "dp-feat-1",
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-luxury-gold-glow.webp",
    title: "Golden Hour Glow",
    alt: "Aesthetic Instagram DP photo in golden hour sunlight",
    category: "Aesthetic",
    tag: "HD Profile",
  },
  {
    id: "dp-feat-2",
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-golden-glow-girl-dp.webp",
    title: "Golden Glow Girl",
    alt: "Top Instagram DP for girls with soft cinematic background",
    category: "Girls DP",
    tag: "Trending",
  },
  {
    id: "dp-feat-3",
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-golden-hour-cafe-romance.webp",
    title: "Golden Hour Romance",
    alt: "Romantic couple DP for Instagram cafe date during golden hour",
    category: "Couple",
    tag: "Matching",
  },
  {
    id: "dp-feat-4",
    url: "/instagram-cute-dp/pastel-sweet-dp.webp",
    title: "Sweet Pastel Smile",
    alt: "Cute DP for Instagram with pastel colors and happy vibe",
    category: "Cute",
    tag: "Bubbly",
  },
  {
    id: "dp-feat-5",
    url: "/instagram-hijab-dp/instagram-hijab-dp-minimal-beige-aesthetic.webp",
    title: "Pastel Elegance",
    alt: "Modest hijab Instagram DP photo with graceful aesthetic",
    category: "Hijab",
    tag: "Modest",
  },
  {
    id: "dp-feat-6",
    url: "/sad-dp-for-instagram/window-reflections-sad-dp.webp",
    title: "Rainy Solitude",
    alt: "Emotional sad DP for Instagram with rainy aesthetic",
    category: "Moody",
    tag: "Solitude",
  },
];

export const dpHubFaqs = [
  {
    question: "What is an Instagram DP and why is it important?",
    answer:
      "An Instagram DP (Display Picture) is your profile picture that represents your online identity across Instagram feeds, direct messages, stories, and Explore comments. A high-resolution Instagram DP photo creates an instant, memorable first impression.",
  },
  {
    question: "What is the recommended size and aspect ratio for a DP for Instagram?",
    answer:
      "The ideal resolution for an Instagram DP is 320 x 320 pixels (1:1 square aspect ratio), though uploading an HD image at 1080 x 1080 pixels ensures maximum sharpness when displayed in circular mobile profile headers.",
  },
  {
    question: "How do I choose the best Instagram DP photo for my profile?",
    answer:
      "To select the best Instagram DP photo, ensure the subject is centered with clear contrast against the background. Pick a mood matching your content theme — whether aesthetic golden hour, bold attitude, cute, or minimalist anime.",
  },
  {
    question: "Are these Instagram DP photos free to download?",
    answer:
      "Yes! Every single Instagram DP photo in our gallery is 100% free to download in high definition with zero watermarks or registration required.",
  },
  {
    question: "How can I change my DP for Instagram without losing photo quality?",
    answer:
      "Go to your Instagram profile, tap 'Edit Profile', select 'Change profile photo', and choose your downloaded HD image. Make sure the subject is centered in the circular crop preview before saving.",
  },
  {
    question: "What categories of Instagram DP do you offer?",
    answer:
      "We offer aesthetic DPs, Instagram DP for girls, best girl DPs, couple matching DPs, cute DPs, hijab modest DPs, love DPs, and emotional sad DP for Instagram photo collections.",
  },
];

const COUPLE_DP = [
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-matching-outfits-camel-coat-aesthetic.webp",
    label: "Matching Outfits Couple Camel Coats",
    keyword:
      "trending matching outfits couple camel trench coat cream knit sweater autumn romance couple dp for instagram",
    h: "h-80",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-golden-hour-cafe-romance.webp",
    label: "Golden Hour Cafe Romance",
    keyword: "golden hour cafe couple dp for instagram",
    h: "h-80",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-rainy-neon-city-umbrella.webp",
    label: "Rainy Neon City Romance",
    keyword: "rainy neon city couple dp for instagram",
    h: "h-80",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-fairy-lights-cozy-romance.webp",
    label: "Cozy Fairy Lights Night Romance",
    keyword: "fairy lights night couple dp for instagram",
    h: "h-80",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-golden-hour-beach.webp",
    label: "Golden Hour Beach Romance",
    keyword: "golden hour couple dp for instagram",
    h: "h-80",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-cozy-autumn-date.webp",
    label: "Cozy Autumn Cafe Date",
    keyword: "cozy cafe couple dp for instagram",
    h: "h-80",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-stargazing-night.webp",
    label: "Stargazing Night Romance",
    keyword: "night sky couple dp for instagram",
    h: "h-80",
  },
  {
    url: "/couple-dp-for-instagram/minimalist-couple-dp-for-instagram.webp",
    label: "Minimalist Couple",
    keyword: "minimalist couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/luxury-couple-dp-for-instagram.webp",
    label: "Luxury Couple",
    keyword: "luxury couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/nature-couple-dp-for-instagram.webp",
    label: "Nature Love",
    keyword: "nature couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/dreamy-couple-dp-for-instagram.webp",
    label: "Dreamy Couple",
    keyword: "dreamy couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/urban-couple-dp-for-instagram.webp",
    label: "Urban Love",
    keyword: "urban couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/vintage-couple-dp-for-instagram.webp",
    label: "Vintage Couple",
    keyword: "vintage couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/silhouette-couple-dp-for-instagram-sunset.webp",
    label: "Sunset Silhouette",
    keyword: "silhouette couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/black-white-couple-dp-for-instagram.webp",
    label: "Classic Couple",
    keyword: "black and white couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/artistic-couple-dp-for-instagram.webp",
    label: "Artistic Couple",
    keyword: "artistic couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/winter-couple-dp-for-instagram.webp",
    label: "Winter Couple",
    keyword: "winter couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/tropical-couple-dp-for-instagram.webp",
    label: "Tropical Love",
    keyword: "tropical couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/aesthetic-couple-dp-for-instagram.webp",
    label: "Aesthetic Couple",
    keyword: "aesthetic couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/rainy-couple-dp-for-instagram.webp",
    label: "Rainy Romance",
    keyword: "rainy romantic couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/sunflower-couple-dp-for-instagram.webp",
    label: "Golden Couple",
    keyword: "sunflower couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-sunset-love.webp",
    label: "Sunset Love ",
    keyword: "romantic couple dp for instagram",
    h: "h-72",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-rooftop-romance.webp",
    label: "Rooftop Romance ",
    keyword: "cute couple dp for instagram",
    h: "h-96",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-neon-couple-vibes.webp",
    label: "Neon Couple Vibes ",
    keyword: "neon couple dp for instagram",
    h: "h-60",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-blooming-together.webp",
    label: "Blooming Together ",
    keyword: "floral couple dp for instagram",
    h: "h-80",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-classic-love.webp",
    label: "Classic Love ",
    keyword: "minimalist couple dp for instagram",
    h: "h-64",
  },
  {
    url: "/couple-dp-for-instagram/couple-dp-for-instagram-moonlit-hearts.webp",
    label: "Moonlit Hearts ",
    keyword: "moonlight couple dp for instagram",
    h: "h-80",
  },
  {
    url: "/couple-dp-for-instagram/futuristic-couple-dp-for-instagram.webp",
    label: "Futuristic Cyber Couple DP",
    keyword: "futuristic aesthetic couple dp for instagram",
    h: "h-80",
  },
];

const INSTA_DP_FOR_GIRLS = [
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-trendy-hair-colors-vivid-red-balayage.webp",
    label: "Trendy Vivid Red Balayage Waves",
    keyword:
      "trendy hair colors vivid red balayage hair with glossy waves summer aesthetic girls dp for instagram",
    h: "h-80",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-trendy-hair-colors-sun-kissed-pastel-blue-balayage.webp",
    label: "Sun-Kissed Pastel Blue Balayage",
    keyword:
      "trendy hair colors sun-kissed honey balayage with pastel blue highlights aesthetic girls dp for instagram",
    h: "h-80",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-hairstyles-for-hoco-half-up-waves.webp",
    label: "Hairstyles for Hoco Half Up Waves",
    keyword:
      "trending hairstyles for hoco with half up braided crown romantic waves girls dp for instagram",
    h: "h-80",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-hairstyles-for-hoco-romantic-textured-updo.webp",
    label: "Hairstyles for Hoco Textured Updo",
    keyword:
      "elegant hairstyles for hoco messy low bun updo with crystal barrette homecoming girls dp",
    h: "h-72",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-hairstyles-for-hoco-glam-high-ponytail.webp",
    label: "Hairstyles for Hoco Glam High Ponytail",
    keyword:
      "chic hairstyles for hoco sleek voluminous high ponytail with soft waves girls dp for instagram",
    h: "h-80",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-black-hoodie-streetwear-outfit.webp",
    label: "Oversized Black Hoodie Streetwear",
    keyword:
      "oversized black hoodie outfit ideas with distressed jeans street style instagram dp for girls",
    h: "h-80",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-black-zip-up-hoodie-minimal.webp",
    label: "Black Zip Up Hoodie Minimal Chic",
    keyword: "casual cool black zip up hoodie outfits women aesthetic instagram dp for girls",
    h: "h-72",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-leopard-vest-turtleneck.webp",
    label: "Leopard Chic Trendsetter",
    keyword:
      "stylish girl leopard print faux fur vest layered over sleek black turtleneck instagram dp",
    h: "h-72",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-leopard-vest-denim.webp",
    label: "Wild Streetwear Leopard Vest DP",
    keyword:
      "cool girl leopard print cropped vest with distressed denim jeans streetwear instagram dp",
    h: "h-80",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-leopard-vest-attitude.webp",
    label: "Golden Sunset Leopard Vest DP",
    keyword: "fierce girl leopard print vest soft faux fur golden hour portrait instagram dp",
    h: "h-72",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-golden-glow-girl-dp.webp",
    label: "Golden Glow Girl ",
    keyword: "girl with soft golden-hour portrait",
    h: "h-64",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-urban-trendsetter.webp",
    label: "Urban Trendsetter ",
    keyword: "girl with street style portrait",
    h: "h-72",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-bloom-beauty.webp",
    label: "Bloom Beauty ",
    keyword: "Cute floral Instagram DP for girl aesthetic",
    h: "h-80",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-sunset-queen.webp",
    label: "Sunset Queen ",
    keyword: "Sunset silhouette Instagram DP for girl",
    h: "h-72",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-minimal-chic.webp",
    label: "Minimal Chic ",
    keyword: "Minimalist Instagram DP for girl portrait",
    h: "h-60",
  },
  {
    url: "/instagram-dp-for-girl/instagram-dp-for-girl-pink-glam.webp",
    label: "Pink Glam ",
    keyword: "Glamorous pink Instagram DP for girl",
    h: "h-84",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-lavender-dream-profile-picture.webp",
    label: "Lavender Dream DP",
    keyword: "Best Instagram DP for girls in lavender flower field with dreamy aesthetic portrait",
    h: "h-64",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-street-style-profile-picture.webp",
    label: "Street Style DP",
    keyword: "Best Instagram DP for girls with trendy streetwear fashion and graffiti background",
    h: "h-96",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-luxury-queen-profile-picture.webp",
    label: "Luxury Queen DP",
    keyword: "Best Instagram DP for girls with luxury fashion style and city night background",
    h: "h-84",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-minimal-muse-profile-picture.webp",
    label: "Minimal Muse DP",
    keyword: "Best Instagram DP for girls with minimalist aesthetic and soft natural lighting",
    h: "h-64",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-sunset-silhouette-profile-picture.webp",
    label: "Sunset Silhouette DP",
    keyword: "Best Instagram DP for girls with sunset silhouette and ocean view background",
    h: "h-72",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-neon-street-profile-picture.webp",
    label: "Neon Street DP",
    keyword: "Best Instagram DP for girls with neon city lights and urban fashion aesthetic",
    h: "h-64",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-vintage-charm-profile-picture.webp",
    label: "Vintage Charm DP",
    keyword: "Best Instagram DP for girls with vintage style portrait and retro vibes",
    h: "h-96",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-moonlight-magic-profile-picture.webp",
    label: "Moonlight Magic DP",
    keyword: "Best Instagram DP for girls with dreamy moonlight portrait and fairy lights",
    h: "h-84",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-royal-grace-profile-picture.webp",
    label: "Royal Grace DP",
    keyword: "Best Instagram DP for girls with elegant traditional outfit and graceful look",
    h: "h-64",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-mountain-serenity-profile-picture.webp",
    label: "Mountain Serenity DP",
    keyword: "Best Instagram DP for girls with nature aesthetic and mountain lake background",
    h: "h-96",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-floral-art-profile-picture.webp",
    label: "Floral Art DP",
    keyword: "Best Instagram DP for girls with artistic floral portrait and pastel colors",
    h: "h-72",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-coffee-mood-profile-picture.webp",
    label: "Coffee Mood DP",
    keyword: "Best Instagram DP for girls with cozy cafe aesthetic and coffee portrait",
    h: "h-64",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-rooftop-chic-profile-picture.webp",
    label: "Rooftop Chic DP",
    keyword: "Best Instagram DP for girls with modern fashion style and rooftop view",
    h: "h-96",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-rainy-night-profile-picture.webp",
    label: "Rainy Night DP",
    keyword: "Best Instagram DP for girls with cinematic rainy night portrait and city lights",
    h: "h-72",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-blossom-beauty-profile-picture.webp",
    label: "Blossom Beauty DP",
    keyword: "Best Instagram DP for girls with cherry blossom aesthetic and soft pink tones",
    h: "h-64",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-street-style-profile-pic.webp",
    label: "Street Style",
    keyword: "Best Instagram DP for girls with trendy streetwear fashion and graffiti background",
    h: "h-84",
  },
  {
    url: "/instagram-dp-for-girl/best-instagram-dp-for-girls-lavender-dream-profile-pic.webp",
    label: "Dream in Lavender",
    keyword: "Best Instagram DP for girls in lavender flower field with dreamy aesthetic portrait",
    h: "h-64",
  },
];

const INSTA_HIJAB_DP = [
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-modest-fashion-trench-outfit.webp",
    label: "Modest Fashion Outfits Trench Coat Hijab",
    keyword:
      "trending modest fashion outfits chic camel trench coat ivory trousers elegant hijab aesthetic instagram dp outfit ideas aesthetic clothes",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-minimal-beige-aesthetic.webp",
    label: "Minimal Beige Hijab DP",
    keyword: "elegant instagram hijab dp with minimalist beige aesthetic",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-city-lights-aesthetic.webp",
    label: "City Lights Hijab DP",
    keyword: "urban instagram hijab dp with city lights background",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-sunset-silhouette-aesthetic.webp",
    label: "Sunset Silhouette Hijab DP",
    keyword: "sunset silhouette instagram hijab dp aesthetic",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-cherry-blossom-aesthetic.webp",
    label: "Blossom Beauty Hijab DP",
    keyword: "floral instagram hijab dp with cherry blossoms",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-emerald-luxury-style.webp",
    label: "Emerald Luxury Hijab DP",
    keyword: "luxury instagram hijab dp with emerald green style",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-mountain-lake-aesthetic.webp",
    label: "Mountain Serenity Hijab DP",
    keyword: "nature-inspired instagram hijab dp by mountain lake",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-neon-glow-aesthetic.webp",
    label: "Neon Glow Hijab DP",
    keyword: "neon aesthetic instagram hijab dp portrait",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-vintage-rose-aesthetic.webp",
    label: "Vintage Rose Hijab DP",
    keyword: "vintage instagram hijab dp with warm tones",
    h: "h-60",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-cozy-reader-aesthetic.webp",
    label: "Cozy Reader Hijab DP",
    keyword: "cozy café instagram hijab dp aesthetic portrait",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-rainy-mood-aesthetic.webp",
    label: "Rainy Mood Hijab DP",
    keyword: "cinematic instagram hijab dp in rainy atmosphere",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-lavender-field-aesthetic.webp",
    label: "Lavender Dreams Hijab DP",
    keyword: "dreamy instagram hijab dp in lavender field",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-golden-grace-luxury.webp",
    label: "Golden Grace Hijab DP",
    keyword: "luxury marble instagram hijab dp portrait",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-watercolor-artistic.webp",
    label: "Watercolor Muse Hijab DP",
    keyword: "artistic instagram hijab dp with watercolor effect",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-golden-night-bokeh.webp",
    label: "Golden Night Hijab DP",
    keyword: "instagram hijab dp with fairy light bokeh aesthetic",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/instagram-hijab-dp-islamic-heritage-elegant.webp",
    label: "Timeless Heritage Hijab DP",
    keyword: "elegant instagram hijab dp with islamic architecture",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/airport-hijab-dp.webp",
    label: "Airport Street Style Hijab DP",
    keyword: "airport travel street style hijab dp aesthetic",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/autumn-hijab-dp.webp",
    label: "Autumn Leaves Hijab DP",
    keyword: "autumn leaves fall aesthetic hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/balcony-hijab-dp.webp",
    label: "Balcony Sunset Hijab DP",
    keyword: "balcony sunset silhouette hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/beach-hijab-dp.webp",
    label: "Beach Breeze Aesthetic Hijab DP",
    keyword: "beach ocean aesthetic hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/black-wall-hijab-dp.webp",
    label: "Black Wall Moody Hijab DP",
    keyword: "black wall dark moody hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/blue-ocean-hijab-dp.webp",
    label: "Blue Ocean Aesthetic Hijab DP",
    keyword: "blue ocean coastal aesthetic hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/book-store-hijab-dp.webp",
    label: "Bookstore Reader Aesthetic Hijab DP",
    keyword: "cozy bookstore reader aesthetic hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/brown-aesthetic-hijab-dp.webp",
    label: "Brown Aesthetic Hijab DP",
    keyword: "minimal warm brown aesthetic hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/cafe-hijab-dp.webp",
    label: "Cafe Coffee Aesthetic Hijab DP",
    keyword: "cafe aesthetic coffee shop hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/cherry-blossom-hijab-dp.webp",
    label: "Cherry Blossom Floral Hijab DP",
    keyword: "cherry blossom flower floral hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/coffee-aesthetic-hijab-dp.webp",
    label: "Coffee Aesthetic Hijab DP",
    keyword: "cozy coffee aesthetic hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/coffee-shop-hijab-dp.webp",
    label: "Coffee Shop Vibe Hijab DP",
    keyword: "trendy coffee shop aesthetic hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/dark-moody-hijab-dp.webp",
    label: "Dark Moody Hijab DP",
    keyword: "dark moody cinematic hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/desert-hijab-dp.webp",
    label: "Desert Sunset Aesthetic Hijab DP",
    keyword: "desert dunes sunset aesthetic hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/flower-hijab-dp.webp",
    label: "Flower Bloom Hijab DP",
    keyword: "spring flower floral blossom hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/forest-hijab-dp.webp",
    label: "Forest Garden Hijab DP",
    keyword: "forest nature park garden hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/garden-hijab-dp.webp",
    label: "Garden Blossom Hijab DP",
    keyword: "botanical garden blossom flower hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/golden-hour-hijab-dp.webp",
    label: "Golden Hour Sunset Hijab DP",
    keyword: "golden hour warm sunset hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/golden-leaves-hijab-dp.webp",
    label: "Golden Leaves Floral Hijab DP",
    keyword: "golden leaves autumn flower garden hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/green-park-hijab-dp.webp",
    label: "Green Park Nature Hijab DP",
    keyword: "green park leaves nature garden hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/library-hijab-dp.webp",
    label: "Library Aesthetic Hijab DP",
    keyword: "quiet library study minimal aesthetic hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/luxury-car-hijab-dp.webp",
    label: "Luxury Car Street Hijab DP",
    keyword: "luxury car modern street fashion hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/luxury-home-hijab-dp.webp",
    label: "Luxury Home Minimal Hijab DP",
    keyword: "minimal beige luxury home aesthetic hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/luxury-hotel-hijab-dp.webp",
    label: "Luxury Hotel Aesthetic Hijab DP",
    keyword: "luxury hotel aesthetic beige hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/luxury-mall-hijab-dp.webp",
    label: "Luxury Mall Fashion Hijab DP",
    keyword: "luxury mall street fashion chic hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/minimal-beige-hijab-dp.webp",
    label: "Minimal Beige Style Hijab DP",
    keyword: "minimal beige neutral aesthetic hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/minimal-white-hijab-dp.webp",
    label: "Minimal White Aesthetic Hijab DP",
    keyword: "minimal clean white aesthetic hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/mirror-selfie-hijab-dp.webp",
    label: "Mirror Selfie Chic Hijab DP",
    keyword: "trendy mirror selfie street fashion hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/modern-architecture-hijab-dp.webp",
    label: "Modern Architecture Street Hijab DP",
    keyword: "modern city architecture street fashion hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/mosque-hijab-dp.webp",
    label: "Mosque Islamic Heritage Hijab DP",
    keyword: "peaceful mosque islamic heritage hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/mountain-hijab-dp.webp",
    label: "Mountain View Aesthetic Hijab DP",
    keyword: "mountain serenity aesthetic hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/neon-hijab-dp.webp",
    label: "Neon Night Moody Hijab DP",
    keyword: "neon lights dark night moody hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/night-city-hijab-dp.webp",
    label: "Night City Street Hijab DP",
    keyword: "night city lights street fashion hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/old-town-hijab-dp.webp",
    label: "Old Town Heritage Hijab DP",
    keyword: "old town islamic architecture heritage hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/paris-street-hijab-dp.webp",
    label: "Paris Street Fashion Hijab DP",
    keyword: "parisian street style fashion chic hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/pink-sky-hijab-dp.webp",
    label: "Pink Sky Sunset Hijab DP",
    keyword: "pink sky sunset silhouette aesthetic hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/rain-hijab-dp.webp",
    label: "Rainy Mood Dark Hijab DP",
    keyword: "rainy window dark moody cinematic hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/rooftop-hijab-dp.webp",
    label: "Rooftop Sunset Silhouette Hijab DP",
    keyword: "rooftop sunset golden hour silhouette hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/royal-palace-hijab-dp.webp",
    label: "Royal Palace Islamic Hijab DP",
    keyword: "royal palace islamic architecture heritage hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/snow-hijab-dp.webp",
    label: "Winter Snow Aesthetic Hijab DP",
    keyword: "winter snow outdoor minimal aesthetic hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/soft-clouds-hijab-dp.webp",
    label: "Soft Clouds Sky Hijab DP",
    keyword: "soft pastel clouds sky aesthetic hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/street-fashion-hijab-dp.webp",
    label: "Street Fashion Chic Hijab DP",
    keyword: "urban street fashion chic stylish hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/studio-portrait-hijab-dp.webp",
    label: "Studio Portrait Minimal Hijab DP",
    keyword: "clean studio portrait minimal aesthetic hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/sunset-hijab-dp.webp",
    label: "Sunset Silhouette Glow Hijab DP",
    keyword: "warm sunset glow silhouette aesthetic hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/university-hijab-dp.webp",
    label: "University Campus Street Hijab DP",
    keyword: "university campus student street fashion hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/vintage-street-hijab-dp.webp",
    label: "Vintage Street Fashion Hijab DP",
    keyword: "vintage retro street style fashion hijab dp",
    h: "h-72",
  },
  {
    url: "/instagram-hijab-dp/wedding-garden-hijab-dp.webp",
    label: "Wedding Garden Flower Hijab DP",
    keyword: "wedding celebration garden flower blossom hijab dp",
    h: "h-80",
  },
  {
    url: "/instagram-hijab-dp/white-flowers-hijab-dp.webp",
    label: "White Flowers Garden Hijab DP",
    keyword: "pure white flowers garden floral hijab dp",
    h: "h-94",
  },
  {
    url: "/instagram-hijab-dp/white-studio-hijab-dp.webp",
    label: "White Studio Minimal Hijab DP",
    keyword: "white studio backdrop minimal beige hijab dp",
    h: "h-64",
  },
  {
    url: "/instagram-hijab-dp/window-light-hijab-dp.webp",
    label: "Window Light Shadow Hijab DP",
    keyword: "morning window light shadow silhouette hijab dp",
    h: "h-72",
  },
];

const AESTHETIC_DP_FOR_INSTAGRAM = [
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-dark-shadow-silhouette.webp",
    label: "Dark Moody Shadow Silhouette",
    keyword:
      "aesthetic dp black dark dp aesthetic aesthetic shadow dp dark moody silhouette chiaroscuro profile picture instagram dp",
    h: "h-94",
    isNew: true,
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-golden-hour-glow-portrait.webp",
    label: "Golden Hour Sunset Warm Glow",
    keyword:
      "aesthetic dp for instagram golden hour aesthetic dp minimalist aesthetic dp warm glow bokeh portrait profile picture instagram dp",
    h: "h-94",
    isNew: true,
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-vintage-35mm-film-portrait.webp",
    label: "Vintage 35mm Film Grain Portrait",
    keyword:
      "vintage aesthetic dp aesthetic dp for girls cute aesthetic dp retro 90s indie film profile picture instagram dp",
    h: "h-94",
    isNew: true,
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cute-winter-outfits-cozy-ideas.webp",
    label: "Cute Winter Outfits & Cozy Ideas",
    keyword:
      "trending cute winter outfits cozy winter outfit winter outfit ideas aesthetic winter outfits winter fashion aesthetic aesthetic clothes instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-baggy-jeans-outfit-aesthetic-denim.webp",
    label: "Baggy Jeans Outfit & Denim Aesthetic",
    keyword:
      "trending baggy jeans outfit wide leg jeans jeans outfit ideas aesthetic jeans outfit denim jeans outfit aesthetic street style aesthetic clothes instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-matching-outfits-aesthetic-clothes.webp",
    label: "Matching Outfits & Aesthetic Clothes Ideas",
    keyword:
      "trending matching outfits outfit ideas aesthetic clothes winter fashion aesthetic chic street style instagram dp best friends",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cozy-winter-wool-coat-outfit.webp",
    label: "Cozy Winter Wool Coat & Scarf Outfit",
    keyword:
      "trending winter outfits cozy winter wool coat chunky knit scarf turtleneck sweater snowfall street style outfit ideas aesthetic clothes instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-chic-winter-puffer-jacket-outfit.webp",
    label: "Chic Winter Puffer Jacket & Trousers",
    keyword:
      "trending winter outfit ideas cropped ivory puffer jacket warm wool wide leg trousers beanie casual winter fashion aesthetic clothes instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-winter-shearling-leather-jacket-look.webp",
    label: "Winter Shearling Leather Jacket Look",
    keyword:
      "trending aesthetic winter outfits vintage espresso leather aviator shearling jacket cozy cable knit sweater winter street style aesthetic clothes instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-aesthetic-baggy-jeans-outfit.webp",
    label: "Aesthetic Baggy Jeans Outfit Streetwear",
    keyword:
      "trending jeans outfit ideas aesthetic baggy jeans ripped denim street style outfit ideas aesthetic clothes instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-wide-leg-jeans-outfit-chic.webp",
    label: "Chic Wide Leg Jeans & Camel Coat Outfit",
    keyword:
      "trending wide leg jeans outfit ideas chic high waisted denim jeans camel coat autumn aesthetic instagram dp outfit ideas aesthetic clothes",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-straight-leg-jeans-street-style.webp",
    label: "Straight Leg Jeans & Blazer Street Style",
    keyword:
      "classic straight leg jeans outfit ideas oversized black blazer white crop tee casual denim aesthetic instagram dp outfit ideas aesthetic clothes",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-apple-picking-fall-outfit.webp",
    label: "Apple Picking Outfit Fall Aesthetic",
    keyword:
      "trending apple picking outfit ideas cozy cream knit sweater pleated skirt autumn orchard aesthetic instagram dp outfit ideas aesthetic clothes",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-rainy-day-outfit-men.webp",
    label: "Rainy Day Outfit Men Streetwear",
    keyword:
      "trending rainy day outfit men charcoal trench coat umbrella rainy street style aesthetic instagram dp outfit ideas aesthetic clothes",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-thanksgiving-outfit-chic-sweater-skirt.webp",
    label: "Chic Thanksgiving Outfit Sweater & Skirt",
    keyword:
      "trending thanksgiving outfit ideas cozy cream knit sweater terracotta slip skirt autumn aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-thanksgiving-outfit-cozy-autumn-knit.webp",
    label: "Cozy Thanksgiving Outfit Cinnamon Knit",
    keyword:
      "casual cute thanksgiving outfit rust cinnamon knit sweater pleated trousers fall aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-matching-outfits-best-friends-houndstooth.webp",
    label: "Matching Outfits Best Friends Houndstooth",
    keyword:
      "trending matching outfits for best friends chic houndstooth blazer street style autumn aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-best-friends-group-hug.webp",
    label: "Best Friends Aesthetic Group Hug",
    keyword:
      "trending best friends photos cozy group hug cute friend photos friends aesthetic instagram dp besties",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-best-friend-photoshoot-picnic.webp",
    label: "Best Friend Photoshoot Picnic Meadow",
    keyword:
      "trending best friend photoshoot ideas wildflower meadow picnic cute friend pictures friends aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cozy-plaid-flannel-shacket-outfit.webp",
    label: "Cozy Plaid Flannel Shacket Outfit",
    keyword: "trending cozy plaid flannel shacket outfit ideas layered fall aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-sleek-denim-shacket-streetwear-outfit.webp",
    label: "Sleek Denim Shacket Streetwear",
    keyword: "chic sleek structured denim shacket jacket clean streetwear aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-playful-cropped-shacket-fall-outfit.webp",
    label: "Playful Cropped Shacket Fall Outfit",
    keyword: "playful cropped corduroy shacket outfit with vintage jeans aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-black-hoodie-streetwear-outfit.webp",
    label: "Black Hoodie Streetwear DP",
    keyword:
      "trending oversized black hoodie outfit with distressed denim streetwear aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-black-zip-up-hoodie-minimal.webp",
    label: "Black Zip Up Hoodie Minimal DP",
    keyword: "casual cool black zip up hoodie outfit with headphones aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-leopard-vest-turtleneck.webp",
    label: "Vintage Chic Leopard Vest DP",
    keyword:
      "trending leopard print faux fur vest layered over sleek black turtleneck aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-leopard-vest-denim.webp",
    label: "Retro Street Leopard Vest DP",
    keyword:
      "wild style leopard print vest with distressed vintage denim streetwear aesthetic instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-leopard-vest-attitude.webp",
    label: "Sunset Glow Leopard Vest DP",
    keyword: "bold aesthetic leopard print vest with golden hour sunset bokeh instagram dp",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-casual-street.webp",
    label: "Casual Street DP",
    keyword: "gen z aesthetic dp for instagram with casual black hoodie streetwear",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-vintage-car-girl.webp",
    label: "Vintage Car Girl DP",
    keyword: "gen z aesthetic dp for instagram with dreamy vintage car portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cozy-bookish.webp",
    label: "Cozy Bookish DP",
    keyword: "gen z aesthetic dp for instagram with cozy sweater and bookshelf",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cool-girl-leather.webp",
    label: "Cool Girl Leather DP",
    keyword: "gen z aesthetic dp for instagram with black leather jacket portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-y2k-cafe.webp",
    label: "Y2K Café DP",
    keyword: "gen z aesthetic dp for instagram with colorful retro cafe style",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-olive-street.webp",
    label: "Olive Street DP",
    keyword: "gen z aesthetic dp for instagram with olive streetwear and nature",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-soft-girl-ribbon.webp",
    label: "Soft Girl Ribbon DP",
    keyword: "gen z aesthetic dp for instagram with soft girl outfit and red ribbon",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-varsity-vintage.webp",
    label: "Varsity Vintage DP",
    keyword: "gen z aesthetic dp for instagram with vintage varsity jacket style",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-sage-girl.webp",
    label: "Sage Girl DP",
    keyword: "gen z aesthetic dp for instagram with sage green hoodie and nature",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-road-trip-guy.webp",
    label: "Road Trip Guy DP",
    keyword: "gen z aesthetic dp for instagram with stylish motorcycle sunset portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-rainy-day-girl.webp",
    label: "Rainy Day Girl DP",
    keyword: "gen z aesthetic dp for instagram with cozy rainy window portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-terracotta-fashion.webp",
    label: "Terracotta Fashion DP",
    keyword: "gen z aesthetic dp for instagram with modern terracotta fashion portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-gen-z-camera-girl.webp",
    label: "Gen-Z Camera Girl DP",
    keyword: "gen z aesthetic dp for instagram with vintage camera and casual style",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-vintage-denim-gen-z.webp",
    label: "Vintage Denim Gen-Z DP",
    keyword: "gen z aesthetic dp for instagram with vintage denim street style",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-daisy-girl.webp",
    label: "Daisy Girl DP",
    keyword: "gen z aesthetic dp for instagram with pastel outfit and daisy flowers",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-minimalist-beige-1.webp",
    label: "Minimalist Warm Beige DP",
    keyword: "aesthetic dp for instagram with minimalist warm beige portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-neon-street.webp",
    label: "Neon Street DP",
    keyword: "aesthetic dp for instagram with stylish neon street portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-lavender-dream.webp",
    label: "Lavender Dream DP",
    keyword: "aesthetic dp for instagram with dreamy lavender flower portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-luxury-noir.webp",
    label: "Luxury Noir DP",
    keyword: "aesthetic dp for instagram with luxury black suit portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-forest-serenity.webp",
    label: "Forest Serenity DP",
    keyword: "aesthetic dp for instagram with peaceful forest nature portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-retro-denim.webp",
    label: "Retro Denim DP",
    keyword: "aesthetic dp for instagram with vintage denim portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-crimson-cinema.webp",
    label: "Crimson Cinema DP",
    keyword: "aesthetic dp for instagram with cinematic red dress portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-color-splash.webp",
    label: "Color Splash DP",
    keyword: "aesthetic dp for instagram with colorful artistic portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cozy-morning.webp",
    label: "Cozy Morning DP",
    keyword: "aesthetic dp for instagram with cozy morning window portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-blue-minimal.webp",
    label: "Blue Minimal DP",
    keyword: "aesthetic dp for instagram with modern blue minimalist portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-sunset-silhouette.webp",
    label: "Sunset Silhouette DP",
    keyword: "aesthetic dp for instagram with sunset silhouette portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-future-glow.webp",
    label: "Future Glow DP",
    keyword: "aesthetic dp for instagram with futuristic neon portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-emerald-elegance.webp",
    label: "Emerald Elegance DP",
    keyword: "aesthetic dp for instagram with elegant emerald portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-pastel-y2k.webp",
    label: "Pastel Y2K DP",
    keyword: "aesthetic dp for instagram with colorful pastel Y2K portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-dark-academia.webp",
    label: "Dark Academia DP",
    keyword: "aesthetic dp for instagram with dark academia portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-minimalist-beige.webp",
    label: "Minimalist Beige DP",
    keyword: "aesthetic dp for instagram with minimalist beige portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-sunset-silhouette.webp",
    label: "Sunset Silhouette DP",
    keyword: "aesthetic dp for instagram sunset silhouette profile picture",
    h: "h-64",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-luxury-gold-glow.webp",
    label: "Luxury Gold Glow DP",
    keyword: "luxury aesthetic dp for instagram with golden city lights",
    h: "h-72",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-nature-escape.webp",
    label: "Nature Escape DP",
    keyword: "aesthetic dp for instagram nature-inspired mountain portrait",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-vintage-street.webp",
    label: "Vintage Street DP",
    keyword: "vintage aesthetic dp for instagram retro street portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-neon-city.webp",
    label: "Neon City DP",
    keyword: "aesthetic dp for instagram neon urban night portrait",
    h: "h-64",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-dream-cloud.webp",
    label: "Dream Cloud DP",
    keyword: "dreamy aesthetic dp for instagram with pastel clouds",
    h: "h-72",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-monochrome-elegance.webp",
    label: "Monochrome Elegance DP",
    keyword: "black and white aesthetic dp for instagram portrait",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-mirror-mood.webp",
    label: "Mirror Mood DP",
    keyword: "aesthetic dp for instagram mirror reflection portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-rainy-day.webp",
    label: "Rainy Day DP",
    keyword: "aesthetic dp for instagram rainy day portrait",
    h: "h-64",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-blossom-dream.webp",
    label: "Blossom Dream DP",
    keyword: "aesthetic dp for instagram with cherry blossom background",
    h: "h-72",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-skyline-vibes.webp",
    label: "Skyline Vibes DP",
    keyword: "aesthetic dp for instagram rooftop city portrait",
    h: "h-64",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-coffeehouse-aesthetic.webp",
    label: "Coffeehouse Aesthetic DP",
    keyword: "aesthetic dp for instagram cozy cafe portrait",
    h: "h-94",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-moonlight-serenity.webp",
    label: "Moonlight Serenity DP",
    keyword: "aesthetic dp for instagram moonlit silhouette profile",
    h: "h-64",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-soft-glow.webp",
    label: "Soft Glow DP",
    keyword: "aesthetic dp for instagram artistic bokeh portrait",
    h: "h-72",
  },
];

const SAD_DP_FOR_INSTAGRAM = [
  {
    url: "/sad-dp-for-instagram/rainy-night-sad-dp.webp",
    label: "Rainy Night Sad DP",
    keyword: "sad dp for instagram with rainy night aesthetic portrait",
    h: "h-96",
  },
  {
    url: "/sad-dp-for-instagram/rooftop-solitude-sad-dp.webp",
    label: "Rooftop Solitude DP",
    keyword: "sad dp for instagram silhouette on rooftop at sunset",
    h: "h-64",
  },
  {
    url: "/sad-dp-for-instagram/fairy-light-sad-dp.webp",
    label: "Fairy Light Sad DP",
    keyword: "sad dp for instagram with fairy lights and emotional mood",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/luxury-melancholy-sad-dp.webp",
    label: "Luxury Melancholy DP",
    keyword: "elegant sad dp for instagram with luxury aesthetic",
    h: "h-72",
  },
  {
    url: "/sad-dp-for-instagram/autumn-memory-sad-dp.webp",
    label: "Autumn Memory DP",
    keyword: "vintage sad dp for instagram with autumn aesthetic",
    h: "h-96",
  },
  {
    url: "/sad-dp-for-instagram/smoke-and-silence-sad-dp.webp",
    label: "Smoke & Silence DP",
    keyword: "black and white sad dp for instagram profile picture",
    h: "h-64",
  },
  {
    url: "/sad-dp-for-instagram/midnight-alley-sad-dp.webp",
    label: "Midnight Alley DP",
    keyword: "urban sad dp for instagram with night city lights",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/misty-morning-sad-dp.webp",
    label: "Misty Morning DP",
    keyword: "sad dp for instagram near foggy lake scenery",
    h: "h-72",
  },
  {
    url: "/sad-dp-for-instagram/ocean-thoughts-sad-dp.webp",
    label: "Ocean Thoughts DP",
    keyword: "sad dp for instagram with ocean silhouette view",
    h: "h-96",
  },
  {
    url: "/sad-dp-for-instagram/neon-heartbreak-sad-dp.webp",
    label: "Neon Heartbreak DP",
    keyword: "sad dp for instagram with neon anime aesthetic",
    h: "h-64",
  },
  {
    url: "/sad-dp-for-instagram/rose-shadow-sad-dp.webp",
    label: "Rose Shadow DP",
    keyword: "artistic sad dp for instagram with dark roses",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/window-reflections-sad-dp.webp",
    label: "Window Reflections DP",
    keyword: "sad dp for instagram with rainy train window scene",
    h: "h-72",
  },
  {
    url: "/sad-dp-for-instagram/winter-silence-sad-dp.webp",
    label: "Winter Silence DP",
    keyword: "winter sad dp for instagram with snowy aesthetic",
    h: "h-96",
  },
  {
    url: "/sad-dp-for-instagram/cosmic-emotions-sad-dp.webp",
    label: "Cosmic Emotions DP",
    keyword: "creative sad dp for instagram with galaxy art style",
    h: "h-64",
  },
  {
    url: "/sad-dp-for-instagram/quiet-reflection-sad-dp.webp",
    label: "Quiet Reflection DP",
    keyword: "minimalist sad dp for instagram profile picture",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/rain-window-contemplation-sad-dp.webp",
    label: "Rain Window Contemplation DP",
    keyword: "aesthetic sad dp for instagram girl by rainy window with dusk city lights",
    h: "h-96",
  },
  {
    url: "/sad-dp-for-instagram/twilight-city-solitude-sad-dp.webp",
    label: "Twilight City Solitude DP",
    keyword: "moody sad dp for instagram boy sitting alone on rooftop ledge at twilight",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/chiaroscuro-shadow-sad-dp.webp",
    label: "Chiaroscuro Shadow DP",
    keyword: "cinematic dark sad dp for instagram with geometric window blind shadows",
    h: "h-72",
  },
];

const INSTAGRAM_CUTE_DP = [
  {
    url: "/instagram-cute-dp/cute-dp-best-friend-poses-mirror-selfie.webp",
    label: "Best Friend Poses Mirror Selfie DP",
    keyword:
      "cute best friend poses mirror selfie vintage camera quirky friend pictures besties instagram cute dp",
    h: "h-96",
  },
  {
    url: "/instagram-cute-dp/cute-dp-best-friends-sunset-cafe.webp",
    label: "Best Friends Sunset Cafe DP",
    keyword:
      "cute friend photos best friends pictures coastal sunset cafe cute friend poses instagram dp",
    h: "h-96",
  },
  {
    url: "/instagram-cute-dp/cute-dp-blossom-pastel-smile.webp",
    label: "Pastel Blossom Smile DP",
    keyword: "Instagram cute DP with cherry blossom and sweet pastel smile aesthetic",
    h: "h-96",
  },
  {
    url: "/instagram-cute-dp/cute-dp-sunflower-daisy-smile.webp",
    label: "Sunflower Sunshine Smile DP",
    keyword: "Cute Instagram DP with sunny golden hour sunflower and cheerful smile",
    h: "h-80",
  },
  {
    url: "/instagram-cute-dp/cute-dp-cozy-lavender-cafe.webp",
    label: "Pastel Lavender Cafe DP",
    keyword: "Instagram cute DP with cozy pastel lavender knit sweater and cafe aesthetic",
    h: "h-96",
  },
  {
    url: "/instagram-cute-dp/cute-dp-strawberry-boba-pastel.webp",
    label: "Pastel Strawberry Boba DP",
    keyword: "Instagram cute DP with pastel strawberry boba sweet aesthetic portrait",
    h: "h-96",
  },
  {
    url: "/instagram-cute-dp/cute-dp-sunshine-puppy-cuddle.webp",
    label: "Sunshine Puppy Smile DP",
    keyword: "Cute Instagram DP with adorable puppy and sunny garden smile",
    h: "h-80",
  },
  {
    url: "/instagram-cute-dp/cute-dp-lavender-butterfly-dream.webp",
    label: "Lavender Butterfly Garden DP",
    keyword: "Cute Instagram DP with lavender garden and butterfly aesthetic",
    h: "h-80",
  },
  {
    url: "/instagram-cute-dp/pastel-sweet-dp.webp",
    label: "Pastel Sweet DP",
    keyword: "Instagram cute DP with pastel pink aesthetic portrait",
    h: "h-96",
  },
  {
    url: "/instagram-cute-dp/blossom-dream-dp.webp",
    label: "Blossom Dream DP",
    keyword: "Cute Instagram DP with cherry blossom background",
    h: "h-80",
  },
  {
    url: "/instagram-cute-dp/rooftop-glow-dp.webp",
    label: "Rooftop Glow DP",
    keyword: "Urban Instagram cute DP with city sunset vibes",
    h: "h-72",
  },
  {
    url: "/instagram-cute-dp/retro-charm-dp.webp",
    label: "Retro Charm DP",
    keyword: "Vintage-inspired Instagram cute DP portrait",
    h: "h-96",
  },
  {
    url: "/instagram-cute-dp/misty-morning-dp.webp",
    label: "Misty Morning DP",
    keyword: "Nature-inspired cute Instagram DP by a lake",
    h: "h-64",
  },
  {
    url: "/instagram-cute-dp/sunset-silhouette-dp.webp",
    label: "Sunset Silhouette DP",
    keyword: "Sunset silhouette Instagram cute DP",
    h: "h-80",
  },
  {
    url: "/instagram-cute-dp/fairy-glow-dp.webp",
    label: "Fairy Glow DP",
    keyword: "Cute Instagram DP with fairy light bokeh",
    h: "h-72",
  },
  {
    url: "/instagram-cute-dp/lavender-bliss-dp.webp",
    label: "Lavender Bliss DP",
    keyword: "Lavender field Instagram cute DP portrait",
    h: "h-96",
  },
  {
    url: "/instagram-cute-dp/neon-nights-dp.webp",
    label: "Neon Nights DP",
    keyword: "Neon aesthetic Instagram cute DP portrait",
    h: "h-64",
  },
  {
    url: "/instagram-cute-dp/cozy-reader-dp.webp",
    label: "Cozy Reader DP",
    keyword: "Cozy reading-themed Instagram cute DP",
    h: "h-80",
  },
  {
    url: "/instagram-cute-dp/sunflower-smile-dp.webp",
    label: "Sunflower Smile DP",
    keyword: "Sunflower-themed Instagram cute DP",
    h: "h-72",
  },
  {
    url: "/instagram-cute-dp/cloud-garden-dp.webp",
    label: "Cloud Garden DP",
    keyword: "Dreamy fantasy Instagram cute DP portrait",
    h: "h-96",
  },
  {
    url: "/instagram-cute-dp/luxe-minimal-dp.webp",
    label: "Luxe Minimal DP",
    keyword: "Luxury minimalist Instagram cute DP",
    h: "h-64",
  },
  {
    url: "/instagram-cute-dp/rainy-mood-dp.webp",
    label: "Rainy Mood DP",
    keyword: "Rainy cinematic Instagram cute DP portrait",
    h: "h-80",
  },
  {
    url: "/instagram-cute-dp/butterfly-magic-dp.webp",
    label: "Butterfly Magic DP",
    keyword: "Butterfly garden Instagram cute DP",
    h: "h-72",
  },
];

const LOVE_DP_FOR_INSTAGRAM = [
  {
    url: "/love-dp-for-instagram/blush-heart-love-dp.webp",
    label: "Blush Heart Love DP",
    keyword: "Romantic love DP for Instagram with a couple creating a heart shape",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/cherry-blossom-love-dp.webp",
    label: "Cherry Blossom Love DP",
    keyword: "Dreamy aesthetic love DP for Instagram with couple under cherry blossoms",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/luxury-rose-love-dp.webp",
    label: "Luxury Rose Love DP",
    keyword: "Luxury love DP for Instagram with elegant portrait and red rose",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/golden-lake-love-dp.webp",
    label: "Golden Lake Love DP",
    keyword: "Nature-inspired love DP for Instagram with couple beside a mountain lake",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/vintage-love-story-dp.webp",
    label: "Vintage Love Story DP",
    keyword: "Vintage love DP for Instagram with romantic couple in retro film style",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/double-exposure-love-dp.webp",
    label: "Double Exposure Love DP",
    keyword: "Artistic love DP for Instagram with romantic double exposure couple portrait",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/soft-minimal-love-dp.webp",
    label: "Soft Minimal Love DP",
    keyword: "Minimalist love DP for Instagram with soft portrait and pink flowers",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/sunset-silhouette-love-dp.webp",
    label: "Sunset Silhouette Love DP",
    keyword: "Cinematic love DP for Instagram with romantic couple sunset silhouette",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/modern-couple-love-dp.webp",
    label: "Modern Couple Love DP",
    keyword: "Elegant modern love DP for Instagram with stylish couple portrait",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/starlit-love-dp.webp",
    label: "Starlit Love DP",
    keyword: "Dreamy love DP for Instagram with couple under stars and fairy lights",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/crimson-love-art-dp.webp",
    label: "Crimson Love Art DP",
    keyword: "Artistic love DP for Instagram with dramatic red couple portrait",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/rainy-cafe-love-dp.webp",
    label: "Rainy Café Love DP",
    keyword: "Cozy love DP for Instagram with couple enjoying coffee on a rainy evening",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/golden-night-love-dp.webp",
    label: "Golden Night Love DP",
    keyword: "Glamorous love DP for Instagram with elegant couple at rooftop dinner",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/colorful-love-ride-dp.webp",
    label: "Colorful Love Ride DP",
    keyword: "Colorful aesthetic love DP for Instagram with happy couple riding bicycles",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/rose-romance-dp.webp",
    label: "Rose Romance DP",
    keyword: "Romantic love DP for Instagram with rose and sunset glow",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/sunset-love-silhouette.webp",
    label: "Sunset Love Silhouette",
    keyword: "Sunset couple silhouette love DP for Instagram",
    h: "h-96",
  },
  {
    url: "/love-dp-for-instagram/fairy-light-love-dp.webp",
    label: "Fairy Light Love DP",
    keyword: "Cute aesthetic love DP for Instagram with fairy lights",
    h: "h-80",
  },
  {
    url: "/love-dp-for-instagram/neon-heart-dp.webp",
    label: "Neon Heart DP",
    keyword: "Urban neon love DP for Instagram profile picture",
    h: "h-64",
  },
  {
    url: "/love-dp-for-instagram/royal-romance-dp.webp",
    label: "Royal Romance DP",
    keyword: "Elegant red dress love DP for Instagram",
    h: "h-[28rem]",
  },
  {
    url: "/love-dp-for-instagram/blossom-love-dp.webp",
    label: "Blossom Love DP",
    keyword: "Cherry blossom love DP for Instagram aesthetic",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/dream-heart-art-dp.webp",
    label: "Dream Heart Art DP",
    keyword: "Artistic double exposure love DP for Instagram",
    h: "h-[26rem]",
  },
  {
    url: "/love-dp-for-instagram/vintage-love-notes-dp.webp",
    label: "Vintage Love Notes DP",
    keyword: "Vintage love letter DP for Instagram profile",
    h: "h-96",
  },
  {
    url: "/love-dp-for-instagram/lavender-love-dp.webp",
    label: "Lavender Love DP",
    keyword: "Lavender field love DP for Instagram",
    h: "h-80",
  },
  {
    url: "/love-dp-for-instagram/minimal-heart-dp.webp",
    label: "Minimal Heart DP",
    keyword: "Minimalist love DP for Instagram with heart",
    h: "h-60",
  },
  {
    url: "/love-dp-for-instagram/rainy-love-mood-dp.webp",
    label: "Rainy Love Mood DP",
    keyword: "Rainy romantic love DP for Instagram profile",
    h: "h-[30rem]",
  },
  {
    url: "/love-dp-for-instagram/moonlit-love-dp.webp",
    label: "Moonlit Love DP",
    keyword: "Moonlight fantasy love DP for Instagram",
    h: "h-72",
  },
  {
    url: "/love-dp-for-instagram/coffee-love-dp.webp",
    label: "Coffee Love DP",
    keyword: "Cozy cafe love DP for Instagram aesthetic",
    h: "h-64",
  },
  {
    url: "/love-dp-for-instagram/luxury-love-dp.webp",
    label: "Luxury Love DP",
    keyword: "Luxury couple love DP for Instagram profile",
    h: "h-[27rem]",
  },
  {
    url: "/love-dp-for-instagram/sunrise-love-dp.webp",
    label: "Sunrise Love DP",
    keyword: "Nature love DP for Instagram with sunrise lake",
    h: "h-80",
  },
];

const INSTA_DP_FOR_BOYS = [
  {
    url: "/instagram-dp-for-boys/instagram-dp-for-boys-streetwear-flagship.webp",
    label: "Moody Streetwear Black Hoodie DP",
    keyword: "instagram dp for boys aesthetic streetwear oversized hoodie dark neon rim lighting",
    h: "h-80",
  },
  {
    url: "/instagram-dp-for-boys/instagram-dp-for-boys-attitude-king-suit.webp",
    label: "Attitude King Black Blazer DP",
    keyword: "attitude dp for boys luxury black tailored suit gold watch mysterious portrait",
    h: "h-80",
  },
  {
    url: "/instagram-dp-for-boys/instagram-dp-for-boys-gym-fitness-muscle.webp",
    label: "Gym Fitness Aesthetic Dumbbell DP",
    keyword: "gym fitness boy dp for instagram athletic physique muscle sleeveless hoodie",
    h: "h-80",
  },
  {
    url: "/instagram-dp-for-boys/instagram-dp-for-boys-superbike-rider-night.webp",
    label: "Superbike Racer Night City DP",
    keyword: "superbike rider boy dp for instagram black motorcycle leather jacket tokyo night",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-black-hoodie-streetwear-outfit.webp",
    label: "Black Streetwear Hoodie Attitude DP",
    keyword: "aesthetic black hoodie boy dp for instagram streetwear",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-black-zip-up-hoodie-minimal.webp",
    label: "Minimal Black Zip-Up Hoodie DP",
    keyword: "cool boys dp for instagram minimal black hoodie",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-dark-shadow-silhouette.webp",
    label: "Dark Shadow Silhouette Boy DP",
    keyword: "dark shadow attitude dp for boys mysterious silhouette",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-dark-academia.webp",
    label: "Dark Academia Vintage Boy DP",
    keyword: "dark academia aesthetic boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-casual-street.webp",
    label: "Urban Streetwear Casual Boy DP",
    keyword: "casual street style instagram dp for boys",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-future-glow.webp",
    label: "Cyber Neon Future Glow Boy DP",
    keyword: "cyberpunk neon glow boy dp for instagram cool anime style",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-crimson-cinema.webp",
    label: "Crimson Cinematic Shadow DP",
    keyword: "cinematic red shadow attitude dp for boys",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-blue-minimal.webp",
    label: "Electric Cyan Minimal Boy DP",
    keyword: "cool blue tone aesthetic boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-aesthetic-baggy-jeans-outfit.webp",
    label: "Baggy Denim Streetwear Boy DP",
    keyword: "aesthetic baggy jeans streetwear boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/rainy-window-silhouette.webp",
    label: "Rainy Window Lonely Boy DP",
    keyword: "alone sad dp for boys rainy window aesthetic",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/midnight-walk-solitude.webp",
    label: "Midnight Walk Solitude Boy DP",
    keyword: "alone dark moody boy dp for instagram midnight street",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/shadow-solitude-dp.webp",
    label: "Shadow Solitude Attitude Boy DP",
    keyword: "shadow alone sad dp for boys instagram",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/vintage-fog-dp.webp",
    label: "Misty Fog Vintage Boy DP",
    keyword: "mysterious misty fog boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/monochrome-grief-dp.webp",
    label: "Black & White Monochrome Boy DP",
    keyword: "monochrome black and white boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/lost-in-thoughts-dp.webp",
    label: "Lost in Thoughts Aesthetic Boy DP",
    keyword: "lost in thoughts cool boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/empty-bench-dusk-dp.webp",
    label: "Dusk Skyline Solitude Boy DP",
    keyword: "cool solitude dusk skyline boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-coffeehouse-aesthetic.webp",
    label: "Moody Cafe Aesthetic Boy DP",
    keyword: "vintage cafe aesthetic boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-color-splash.webp",
    label: "Urban Graffiti Splash Boy DP",
    keyword: "urban graffiti cool attitude boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-forest-serenity.webp",
    label: "Forest Wanderer Nature Boy DP",
    keyword: "outdoor wanderer aesthetic boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-vintage-bookstore-aesthetic.webp",
    label: "Classic Scholar Vintage Boy DP",
    keyword: "classic vintage aesthetic boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-luxury-gold-glow.webp",
    label: "Golden Hour Luxury Boy DP",
    keyword: "golden hour luxury city lights boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-golden-hour-glow-portrait.webp",
    label: "Golden Sunset Glow Attitude DP",
    keyword: "golden sunset glow attitude dp for boys",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-dream-cloud.webp",
    label: "Pastel Sky Minimalist Boy DP",
    keyword: "cloud sky aesthetic boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-emerald-elegance.webp",
    label: "Emerald Neon Aesthetic Boy DP",
    keyword: "emerald neon dark aesthetic boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cozy-plaid-flannel-shacket-outfit.webp",
    label: "Plaid Flannel Streetwear Boy DP",
    keyword: "cozy flannel shirt jacket boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-cozy-winter-wool-coat-outfit.webp",
    label: "Winter Trench Coat Aesthetic Boy DP",
    keyword: "winter long coat classy aesthetic boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/aesthetic-dp-for-instagram/aesthetic-dp-for-instagram-baggy-jeans-outfit-aesthetic-denim.webp",
    label: "Vintage Denim Street Style Boy DP",
    keyword: "vintage oversized denim streetwear boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/neon-rain-tear-dp.webp",
    label: "Cyber Rain Neon Boy DP",
    keyword: "cyberpunk neon rain boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/dark-corridor-dp.webp",
    label: "Underground Corridor Attitude Boy DP",
    keyword: "underground moody shadow attitude dp for boys",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/cloudy-rooftop-dp.webp",
    label: "Cloudy Rooftop Skyline Boy DP",
    keyword: "rooftop skyline aesthetic boy dp for instagram",
    h: "h-80",
  },
  {
    url: "/sad-dp-for-instagram/faded-polaroid-dp.webp",
    label: "Retro Polaroid Film Boy DP",
    keyword: "retro polaroid aesthetic boy dp for instagram",
    h: "h-80",
  },
];

export {
  COUPLE_DP,
  INSTA_DP_FOR_GIRLS,
  INSTA_HIJAB_DP,
  AESTHETIC_DP_FOR_INSTAGRAM,
  SAD_DP_FOR_INSTAGRAM,
  INSTAGRAM_CUTE_DP,
  LOVE_DP_FOR_INSTAGRAM,
  INSTA_DP_FOR_BOYS,
};
