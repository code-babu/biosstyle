// ─────────────────────────────────────────────────────────────────────────────
// Data: Hashtag Caption for Instagram — Complete Collection
// Primary: hashtag caption for instagram (33100V / 50KD)
// Secondary: hashtags captions for instagram, caption and hashtag for instagram,
//   travel captions, wedding captions, gym, friends, couples, sad, boy, girl
// ─────────────────────────────────────────────────────────────────────────────

export type CaptionCategory =
    | "Travel"
    | "Wedding"
    | "Gym"
    | "Friends"
    | "Couples"
    | "Sad"
    | "Boy"
    | "Girl"
    | "Royal Enfield"
    | "Indian Wedding";

export interface InstagramCaption {
    id: number;
    caption: string;
    hashtags: string[];
    category: CaptionCategory;
    vibe: "fun" | "romantic" | "motivational" | "sad" | "savage" | "aesthetic" | "bold" | "emotional";
    language: "English" | "Hindi" | "Hinglish";
    charCount?: number;
}

// ── Category config ───────────────────────────────────────────────────────────

export const CAPTION_CATEGORIES: {
    key: CaptionCategory | "All";
    label: string;
    emoji: string;
    accent: string;
    description: string;
    seoLabel: string;
}[] = [
        {
            key: "All",
            label: "All Captions",
            emoji: "✨",
            accent: "#8b5cf6",
            description: "Browse all Instagram captions with hashtags across every category.",
            seoLabel: "All Hashtag Captions for Instagram",
        },
        {
            key: "Travel",
            label: "Travel",
            emoji: "✈️",
            accent: "#06b6d4",
            description: "Best travel captions for Instagram with hashtags for every destination.",
            seoLabel: "Travel Captions for Instagram with Hashtags",
        },
        {
            key: "Wedding",
            label: "Wedding",
            emoji: "💍",
            accent: "#f472b6",
            description: "Hashtag wedding captions for Instagram — desi, royal & modern.",
            seoLabel: "Wedding Captions for Instagram with Hashtags",
        },
        {
            key: "Indian Wedding",
            label: "Indian Wedding",
            emoji: "🪔",
            accent: "#f59e0b",
            description: "Indian wedding captions for Instagram with hashtags — shaadi vibes.",
            seoLabel: "Indian Wedding Captions for Instagram with Hashtags",
        },
        {
            key: "Gym",
            label: "Gym",
            emoji: "💪",
            accent: "#ef4444",
            description: "Instagram captions for gym and hashtags to fuel your fitness posts.",
            seoLabel: "Instagram Captions for Gym and Hashtags",
        },
        {
            key: "Friends",
            label: "Friends",
            emoji: "👯",
            accent: "#10b981",
            description: "Instagram captions for friends going out with hashtags.",
            seoLabel: "Instagram Captions for Friends Going Out with Hashtags",
        },
        {
            key: "Couples",
            label: "Couples",
            emoji: "❤️",
            accent: "#f43f5e",
            description: "Instagram hashtag captions for couples — love, romance & togetherness.",
            seoLabel: "Instagram Hashtag Captions for Couples",
        },
        {
            key: "Sad",
            label: "Sad",
            emoji: "🌧️",
            accent: "#6366f1",
            description: "Sad hashtag captions for Instagram that say what words alone can't.",
            seoLabel: "Sad Hashtag Captions for Instagram",
        },
        {
            key: "Boy",
            label: "Boy",
            emoji: "🔥",
            accent: "#f97316",
            description: "Cool hashtag caption for Instagram boy — attitude, swag & daring.",
            seoLabel: "Cool Hashtag Caption for Instagram Boy",
        },
        {
            key: "Girl",
            label: "Girl",
            emoji: "💅",
            accent: "#ec4899",
            description: "Hashtage caption for girls pic on Instagram — slay, queen & vibe.",
            seoLabel: "Hashtag Caption for Girls Pic on Instagram",
        },
        {
            key: "Royal Enfield",
            label: "Royal Enfield",
            emoji: "🏍️",
            accent: "#d97706",
            description: "Royal Enfield hashtag caption for Instagram — biker life captions.",
            seoLabel: "Royal Enfield Hashtag Caption for Instagram",
        },
    ];

// ── Full caption data ─────────────────────────────────────────────────────────

export const INSTAGRAM_CAPTIONS: InstagramCaption[] = [

    // ── TRAVEL ──────────────────────────────────────────────────────────────────

    {
        id: 1,
        caption: "Collect moments, not things. This view? Priceless. 🌅",
        hashtags: ["#travel", "#wanderlust", "#travelgram", "#explore", "#adventure", "#travelcaptions", "#instamood", "#travelphotography", "#worldtravel", "#instatravel"],
        category: "Travel",
        vibe: "aesthetic",
        language: "English",
    },
    {
        id: 2,
        caption: "Not all those who wander are lost — but I genuinely have no idea where I am. 😂🗺️",
        hashtags: ["#travel", "#wanderlust", "#lostintravel", "#backpacking", "#travelhumor", "#travelblogger", "#travellife", "#roamtheplanet", "#solotravel", "#travelgram"],
        category: "Travel",
        vibe: "fun",
        language: "English",
    },
    {
        id: 3,
        caption: "Mountains are calling and I must go. 🏔️ No signal, no problems.",
        hashtags: ["#mountains", "#hiking", "#travelcaptions", "#mountainlife", "#adventure", "#naturelover", "#explore", "#trekking", "#wanderlust", "#outdoors"],
        category: "Travel",
        vibe: "aesthetic",
        language: "English",
    },
    {
        id: 4,
        caption: "Vitamin Sea is the only prescription I need. 🌊",
        hashtags: ["#beach", "#ocean", "#travelgram", "#seaside", "#beachvibes", "#vacationmode", "#islandlife", "#travel", "#sunsetlover", "#saltlife"],
        category: "Travel",
        vibe: "aesthetic",
        language: "English",
    },
    {
        id: 5,
        caption: "घर की याद आती है जब सफर लंबा हो — पर यह लम्हे कहीं नहीं मिलते। ✈️",
        hashtags: ["#travel", "#indiantravel", "#travelindia", "#exploreindia", "#desitravel", "#wanderlust", "#travelgram", "#pahad", "#nature", "#instatraveler"],
        category: "Travel",
        vibe: "emotional",
        language: "Hindi",
    },
    {
        id: 6,
        caption: "Adventure is out there. I found it. 📍",
        hashtags: ["#adventure", "#travelcaptions", "#explore", "#travel", "#roadtrip", "#wanderlust", "#outdoorlife", "#instatravel", "#discovernew", "#travelmore"],
        category: "Travel",
        vibe: "bold",
        language: "English",
    },
    {
        id: 7,
        caption: "PSA: Travelling is the only thing you buy that makes you richer. 💸✈️",
        hashtags: ["#travel", "#travelquotes", "#wanderlust", "#travelgram", "#travelmore", "#experiences", "#travelislife", "#explore", "#bucketlist", "#richlife"],
        category: "Travel",
        vibe: "motivational",
        language: "English",
    },
    {
        id: 8,
        caption: "New city. New coffee. New me. ☕🌆",
        hashtags: ["#citylife", "#travel", "#travelgram", "#urbanexplorer", "#streetphotography", "#coffeetravel", "#cityvibes", "#explore", "#traveldiaries", "#wanderer"],
        category: "Travel",
        vibe: "fun",
        language: "English",
    },

    // ── WEDDING ──────────────────────────────────────────────────────────────────

    {
        id: 9,
        caption: "Two hearts. One forever. This is our beginning. 💍",
        hashtags: ["#wedding", "#weddingday", "#justmarried", "#weddingcaptions", "#bride", "#groom", "#weddingphotography", "#love", "#togetherness", "#weddingvibes"],
        category: "Wedding",
        vibe: "romantic",
        language: "English",
    },
    {
        id: 10,
        caption: "I found my forever in you. 💕",
        hashtags: ["#wedding", "#justmarried", "#weddingcaption", "#love", "#soulmate", "#brideandgroom", "#foreverandever", "#weddingday", "#romance", "#happycouple"],
        category: "Wedding",
        vibe: "romantic",
        language: "English",
    },
    {
        id: 11,
        caption: "Today I marry my best friend. The one who laughs at my jokes — bless their soul. 😂💒",
        hashtags: ["#wedding", "#justmarried", "#weddinghumor", "#bestfriends", "#weddingday", "#bride", "#groom", "#loveandfriendship", "#weddingcaption", "#happyending"],
        category: "Wedding",
        vibe: "fun",
        language: "English",
    },
    {
        id: 12,
        caption: "And in that moment I knew — I was exactly where I was supposed to be. 🤍",
        hashtags: ["#wedding", "#weddingmoments", "#bride", "#weddingphotography", "#ido", "#weddingcaptions", "#love", "#together", "#forever", "#bridevibes"],
        category: "Wedding",
        vibe: "romantic",
        language: "English",
    },
    {
        id: 13,
        caption: "Happily ever after starts right here. 👰‍♀️🤵‍♂️",
        hashtags: ["#wedding", "#happilyeverafter", "#justmarried", "#weddingday", "#bride", "#groom", "#love", "#weddingphotographer", "#newchapter", "#fairytale"],
        category: "Wedding",
        vibe: "romantic",
        language: "English",
    },

    // ── INDIAN WEDDING ────────────────────────────────────────────────────────────

    {
        id: 14,
        caption: "Shaadi ki raat, zindagi ki nai shuruaat. 🪔❤️",
        hashtags: ["#indianwedding", "#shaadi", "#desibride", "#weddingindia", "#mehndi", "#haldi", "#sangeet", "#indianbride", "#desivibes", "#weddingcaptions"],
        category: "Indian Wedding",
        vibe: "romantic",
        language: "Hinglish",
    },
    {
        id: 15,
        caption: "Dulha dulhan ki entry — sab se grand moment. 🎺👑",
        hashtags: ["#indianwedding", "#dulhadulhan", "#desiwedding", "#shaadi", "#baraat", "#weddingentry", "#indianbride", "#desicouple", "#weddingreels", "#shaadiseason"],
        category: "Indian Wedding",
        vibe: "bold",
        language: "Hinglish",
    },
    {
        id: 16,
        caption: "Haldi lagao, khushi manao — shaadi ka mausam aaya hai! 💛🌸",
        hashtags: ["#haldi", "#haldifunction", "#indianwedding", "#desibride", "#shaadi", "#weddingfunctions", "#prewedding", "#haldiday", "#desivibes", "#indianbride"],
        category: "Indian Wedding",
        vibe: "fun",
        language: "Hinglish",
    },
    {
        id: 17,
        caption: "Mehendi rang layi, zindagi rang gayi. 🌿❤️",
        hashtags: ["#mehndi", "#mehndinight", "#mehendiceremony", "#indianwedding", "#desibride", "#bridalmehndi", "#mehndidesign", "#shaadi", "#indianbride", "#henna"],
        category: "Indian Wedding",
        vibe: "romantic",
        language: "Hinglish",
    },
    {
        id: 18,
        caption: "Sangeet ka jalwa — nacho, gao, celebrate karo! 💃🎶",
        hashtags: ["#sangeet", "#sangeetnight", "#indianwedding", "#shaadi", "#bollywooddance", "#desibride", "#weddingdance", "#desicouple", "#sangeetceremony", "#weddingfun"],
        category: "Indian Wedding",
        vibe: "fun",
        language: "Hinglish",
    },
    {
        id: 19,
        caption: "Saat phero ki kasam, ek dooje ke sang hamesha. 🔥🪔",
        hashtags: ["#indianwedding", "#saatphere", "#desiwedding", "#hinduwedding", "#shaadi", "#bride", "#groom", "#indianlove", "#desicouple", "#weddingtradition"],
        category: "Indian Wedding",
        vibe: "romantic",
        language: "Hindi",
    },

    // ── GYM ───────────────────────────────────────────────────────────────────────

    {
        id: 20,
        caption: "Sweat now. Shine later. 💪🔥",
        hashtags: ["#gym", "#fitness", "#workout", "#gymlife", "#fitnessmotivation", "#gymcaptions", "#grind", "#bodybuilding", "#fitfam", "#workoutmotivation"],
        category: "Gym",
        vibe: "motivational",
        language: "English",
    },
    {
        id: 21,
        caption: "Your body can. It's your mind you have to convince. 🏋️‍♂️",
        hashtags: ["#gym", "#fitness", "#mindovermatter", "#gymquotes", "#workout", "#gymlife", "#motivation", "#fitnessinspiration", "#bodybuilding", "#fitnessmotivation"],
        category: "Gym",
        vibe: "motivational",
        language: "English",
    },
    {
        id: 22,
        caption: "I don't sweat — I sparkle. 💎💪",
        hashtags: ["#gym", "#girlswholift", "#fitgirl", "#gymhumor", "#fitness", "#gymselfie", "#fitnessgirl", "#workout", "#gymlife", "#fitfam"],
        category: "Gym",
        vibe: "fun",
        language: "English",
    },
    {
        id: 23,
        caption: "Pain is temporary. Gains are forever. 🏆",
        hashtags: ["#gym", "#fitness", "#gains", "#bodybuilding", "#gymlife", "#workoutmotivation", "#nopainnogain", "#lift", "#gymcaption", "#fitnessmotivation"],
        category: "Gym",
        vibe: "motivational",
        language: "English",
    },
    {
        id: 24,
        caption: "Beast mode: always ON. 😤🔥",
        hashtags: ["#beastmode", "#gym", "#fitness", "#gymlife", "#workout", "#grind", "#hardwork", "#bodybuilding", "#fitnessmotivation", "#gymcaptions"],
        category: "Gym",
        vibe: "bold",
        language: "English",
    },
    {
        id: 25,
        caption: "Gym nahi gaya toh din nahi gaya. 💪🏋️",
        hashtags: ["#gym", "#fitnessindia", "#indiangym", "#desifit", "#workout", "#gymlife", "#fitnesshindi", "#gymhindi", "#fitfam", "#bodybuilding"],
        category: "Gym",
        vibe: "bold",
        language: "Hinglish",
    },
    {
        id: 26,
        caption: "Six-pack abs are made in the kitchen. But I'm in the gym just in case. 🤷‍♂️🥗",
        hashtags: ["#gym", "#fitness", "#gymhumor", "#sixpack", "#workout", "#fitfam", "#gymlife", "#bodygoals", "#fitnessmotivation", "#abs"],
        category: "Gym",
        vibe: "fun",
        language: "English",
    },

    // ── FRIENDS ──────────────────────────────────────────────────────────────────

    {
        id: 27,
        caption: "Good times + crazy friends = amazing memories. 🥂👯",
        hashtags: ["#friends", "#friendship", "#friendsgoals", "#friendsforever", "#friendscaptions", "#bestfriends", "#squadgoals", "#girlsnight", "#friendshipquotes", "#together"],
        category: "Friends",
        vibe: "fun",
        language: "English",
    },
    {
        id: 28,
        caption: "We don't go out. We invade. 😈👯‍♀️",
        hashtags: ["#friends", "#girlsnight", "#squadgoals", "#friendsgoingout", "#nightout", "#friendship", "#bestfriends", "#partynight", "#girlsgang", "#friendscaption"],
        category: "Friends",
        vibe: "savage",
        language: "English",
    },
    {
        id: 29,
        caption: "Side by side or miles apart, we're friends forever at heart. 🌍❤️",
        hashtags: ["#friends", "#longdistancefriends", "#friendship", "#bestfriends", "#friendsforever", "#friendshipgoals", "#soulsisters", "#friendcaption", "#bffs", "#friendshipquotes"],
        category: "Friends",
        vibe: "emotional",
        language: "English",
    },
    {
        id: 30,
        caption: "Yaar mil jaaye toh duniya phir kya cheez hai. 🎉🥳",
        hashtags: ["#friends", "#dosti", "#yaar", "#indianfriends", "#bestfriends", "#friendshipday", "#desigang", "#friendscaption", "#desifriends", "#friendsforever"],
        category: "Friends",
        vibe: "fun",
        language: "Hinglish",
    },
    {
        id: 31,
        caption: "Instagram captions for friends going out: we showed up. We slayed. We left. 💅",
        hashtags: ["#friendsgoingout", "#nightout", "#squadgoals", "#friendsnight", "#girlsgang", "#boystrip", "#friends", "#outout", "#bestfriends", "#friendscaption"],
        category: "Friends",
        vibe: "savage",
        language: "English",
    },
    {
        id: 32,
        caption: "Some friendships are so rare, they feel like a conspiracy. 🤝✨",
        hashtags: ["#friends", "#bestfriends", "#friendship", "#rareones", "#squad", "#friendshipgoals", "#chosen", "#soulmates", "#friendscaptions", "#forever"],
        category: "Friends",
        vibe: "aesthetic",
        language: "English",
    },

    // ── COUPLES ───────────────────────────────────────────────────────────────────

    {
        id: 33,
        caption: "You. Me. Always. 🫶",
        hashtags: ["#couple", "#couplegoals", "#love", "#together", "#romance", "#couplescaption", "#instacouples", "#loveofmylife", "#couplevibes", "#soulmates"],
        category: "Couples",
        vibe: "romantic",
        language: "English",
    },
    {
        id: 34,
        caption: "Instagram hashtag captions for couples: we're the plot twist no one saw coming. 💕",
        hashtags: ["#couple", "#couplegoals", "#love", "#romance", "#relationship", "#couplescaption", "#instalovers", "#together", "#couplevibes", "#baegoals"],
        category: "Couples",
        vibe: "fun",
        language: "English",
    },
    {
        id: 35,
        caption: "She's the chaos I always needed. He's the calm I never knew I wanted. ❤️🌊",
        hashtags: ["#couple", "#couplegoals", "#love", "#chaoticgood", "#instacouples", "#lovegoals", "#togetherness", "#couplecaption", "#romance", "#relationshipgoals"],
        category: "Couples",
        vibe: "romantic",
        language: "English",
    },
    {
        id: 36,
        caption: "Tera hath pakad ke chal du toh manzil kya cheez hai. 💑❤️",
        hashtags: ["#couple", "#hindilove", "#couplegoals", "#desicouple", "#romance", "#pyaar", "#indiancouple", "#couplevibes", "#lovehindiCaption", "#together"],
        category: "Couples",
        vibe: "romantic",
        language: "Hinglish",
    },
    {
        id: 37,
        caption: "My favourite notification is still from you. 📱💕",
        hashtags: ["#couple", "#love", "#couplegoals", "#romance", "#loveofmylife", "#relationshipgoals", "#instacouples", "#couplescaption", "#bae", "#foreverandever"],
        category: "Couples",
        vibe: "aesthetic",
        language: "English",
    },
    {
        id: 38,
        caption: "We are the kind of love story that Google can't find. 🔍💖",
        hashtags: ["#couple", "#uniquelove", "#couplegoals", "#lovegoals", "#instacouples", "#romance", "#together", "#couplevibes", "#soulmates", "#couplecaption"],
        category: "Couples",
        vibe: "aesthetic",
        language: "English",
    },

    // ── SAD ───────────────────────────────────────────────────────────────────────

    {
        id: 39,
        caption: "Smiling on the outside. Surviving on the inside. 🌧️",
        hashtags: ["#sad", "#sadcaption", "#sadlife", "#feelingsad", "#emotionalposts", "#sadquotes", "#brokenheart", "#sadinstagram", "#overthinking", "#sadvibes"],
        category: "Sad",
        vibe: "sad",
        language: "English",
    },
    {
        id: 40,
        caption: "Some days the silence is the loudest thing in the room. 🕯️",
        hashtags: ["#sad", "#sadcaption", "#alone", "#silence", "#feelings", "#sadquotes", "#overthinking", "#emotionalpost", "#innerpeace", "#sadinstagram"],
        category: "Sad",
        vibe: "sad",
        language: "English",
    },
    {
        id: 41,
        caption: "Dard hai, par bayan nahi hota. 💔🌑",
        hashtags: ["#sad", "#sadhindi", "#dard", "#sadcaption", "#hindiemotion", "#toota", "#sadquoteshindi", "#dil", "#rona", "#sadvibes"],
        category: "Sad",
        vibe: "emotional",
        language: "Hindi",
    },
    {
        id: 42,
        caption: "Sometimes you just have to be your own light in the dark. 🌑✨",
        hashtags: ["#sad", "#sadcaption", "#motivation", "#selfhealing", "#brokenheart", "#movingon", "#innerstrength", "#sadquotes", "#selfcare", "#healing"],
        category: "Sad",
        vibe: "sad",
        language: "English",
    },
    {
        id: 43,
        caption: "Not everything that's heavy has to be carried alone. But right now I do. 🫀",
        hashtags: ["#sad", "#sadcaptions", "#alone", "#loneliness", "#sadvibes", "#emotionalpost", "#feelings", "#brokensoul", "#mentalhealth", "#healing"],
        category: "Sad",
        vibe: "emotional",
        language: "English",
    },
    {
        id: 44,
        caption: "आँखें नम हैं, दिल भारी है — पर ज़िन्दगी चलती है। 🌧️",
        hashtags: ["#sad", "#sadhindi", "#aansu", "#dard", "#sadquoteshindi", "#hindifeeling", "#dil", "#emotion", "#hindipost", "#zindagi"],
        category: "Sad",
        vibe: "emotional",
        language: "Hindi",
    },

    // ── BOY ───────────────────────────────────────────────────────────────────────

    {
        id: 45,
        caption: "Daring by nature. Undefeated by choice. 🔥",
        hashtags: ["#boy", "#attitude", "#boyattitude", "#swagboy", "#daringboy", "#attitudecaption", "#instaboy", "#menswag", "#boldboy", "#attitudeboy"],
        category: "Boy",
        vibe: "bold",
        language: "English",
    },
    {
        id: 46,
        caption: "Too cool to care. Too focused to stop. 😎💼",
        hashtags: ["#boy", "#attitude", "#coolboy", "#focused", "#boyvibes", "#swag", "#boyattitude", "#hardwork", "#daringboy", "#grind"],
        category: "Boy",
        vibe: "savage",
        language: "English",
    },
    {
        id: 47,
        caption: "Real men don't follow trends. They set them. 🕶️",
        hashtags: ["#boy", "#realman", "#attitude", "#mensstyle", "#boyattitude", "#trendsetter", "#swag", "#mensfashion", "#boldboy", "#kingmenality"],
        category: "Boy",
        vibe: "bold",
        language: "English",
    },
    {
        id: 48,
        caption: "Apna attitude, apna style — kisi ko pasand nahi toh unka problem. 😏",
        hashtags: ["#boy", "#attitudeboy", "#desistyle", "#swagboy", "#indianboy", "#boyattitudehindi", "#daringboy", "#attitude", "#hindiattitude", "#boldboy"],
        category: "Boy",
        vibe: "savage",
        language: "Hinglish",
    },
    {
        id: 49,
        caption: "Best instagram captions for daring boy: the grind never stops, the results never lie. 💯",
        hashtags: ["#daringboy", "#grind", "#hustle", "#boyattitude", "#boldboy", "#neverstop", "#hardworkpaysoff", "#swagboy", "#attitude", "#boyvibes"],
        category: "Boy",
        vibe: "motivational",
        language: "English",
    },
    {
        id: 50,
        caption: "Born to stand out. Trained to take over. 👊",
        hashtags: ["#boy", "#attitude", "#standout", "#boyattitude", "#daringboy", "#swag", "#bornwinner", "#boldboy", "#instaman", "#coolboy"],
        category: "Boy",
        vibe: "bold",
        language: "English",
    },
    {
        id: 51,
        caption: "Instagram captions for brother going out: he's not going out. He's taking over. 🔥",
        hashtags: ["#brother", "#brothergoingout", "#siblings", "#boyattitude", "#brotherlove", "#boysnight", "#swagboy", "#attitude", "#brothers", "#boyvibes"],
        category: "Boy",
        vibe: "bold",
        language: "English",
    },

    // ── GIRL ──────────────────────────────────────────────────────────────────────

    {
        id: 52,
        caption: "She's not just pretty — she's a whole vibe. 💅✨",
        hashtags: ["#girl", "#girlvibes", "#queen", "#prettygirl", "#girlcaption", "#slay", "#girlattitude", "#instaqueen", "#girlpower", "#vibes"],
        category: "Girl",
        vibe: "aesthetic",
        language: "English",
    },
    {
        id: 53,
        caption: "Hashtagging my glow-up one pic at a time. 📸👑",
        hashtags: ["#girl", "#glowup", "#girlcaption", "#slay", "#queen", "#instabaddie", "#girlvibes", "#baddievibes", "#girlpower", "#selfie"],
        category: "Girl",
        vibe: "bold",
        language: "English",
    },
    {
        id: 54,
        caption: "Hashtage caption for girls pic: I didn't wake up like this. I worked for it. 💪💕",
        hashtags: ["#girl", "#girlboss", "#selfie", "#girlcaption", "#hardwork", "#glowup", "#baddiegirl", "#instafashion", "#queen", "#girlpower"],
        category: "Girl",
        vibe: "motivational",
        language: "English",
    },
    {
        id: 55,
        caption: "Too glam to give a damn. 💋🌟",
        hashtags: ["#girl", "#glam", "#girlcaption", "#slay", "#savage", "#attitude", "#girlattitude", "#baddiegirl", "#instaqueen", "#glamour"],
        category: "Girl",
        vibe: "savage",
        language: "English",
    },
    {
        id: 56,
        caption: "Apni photo aur apna swag — dono original hain. 🌸😏",
        hashtags: ["#girl", "#girlattitude", "#swaggergirl", "#desigirl", "#indiangirl", "#girlvibes", "#instadesi", "#queen", "#selfie", "#girlpower"],
        category: "Girl",
        vibe: "savage",
        language: "Hinglish",
    },

    // ── ROYAL ENFIELD ─────────────────────────────────────────────────────────────

    {
        id: 57,
        caption: "Four wheels move the body. Two wheels move the soul. 🏍️💨",
        hashtags: ["#royalenfield", "#royalenfieldcaption", "#bikerlife", "#bullet", "#biker", "#bikersofinstagram", "#motorcyclelife", "#rideordie", "#enfield", "#bikelove"],
        category: "Royal Enfield",
        vibe: "aesthetic",
        language: "English",
    },
    {
        id: 58,
        caption: "Not all classrooms have walls. Mine has handlebars. 🏍️🛣️",
        hashtags: ["#royalenfield", "#bullet", "#bikerlife", "#roadtrip", "#bikersofinstagram", "#motorcyclelovers", "#enfield", "#ridelife", "#bikelove", "#royalenfieldcaption"],
        category: "Royal Enfield",
        vibe: "aesthetic",
        language: "English",
    },
    {
        id: 59,
        caption: "Bullet ki thumka, dil ko chu jaati hai. 🏍️❤️",
        hashtags: ["#royalenfield", "#bullet", "#bulletbike", "#bikerindia", "#royalenfieldlover", "#enfield", "#bikersofinstagram", "#desibikers", "#bikelove", "#royalenfieldcaption"],
        category: "Royal Enfield",
        vibe: "emotional",
        language: "Hinglish",
    },
    {
        id: 60,
        caption: "Ride more. Worry less. The road is therapy. 🛣️🏍️",
        hashtags: ["#royalenfield", "#bikerlife", "#roadtrip", "#ridetherapy", "#motorcyclelife", "#bullet", "#bikersofinstagram", "#enfield", "#rideordie", "#bikelove"],
        category: "Royal Enfield",
        vibe: "motivational",
        language: "English",
    },
    {
        id: 61,
        caption: "Royal Enfield hashtag caption for Instagram: the sound of the engine is my morning alarm. 🔊🏍️",
        hashtags: ["#royalenfield", "#bulletbike", "#bikersofinstagram", "#engineroar", "#royalenfieldlovers", "#bikerlife", "#bullet", "#enfield", "#motorcyclelife", "#riderlife"],
        category: "Royal Enfield",
        vibe: "bold",
        language: "English",
    },
];

// ── FAQ ───────────────────────────────────────────────────────────────────────

export const CAPTION_FAQ = [
    {
        q: "What is the best hashtag caption for Instagram?",
        a: "The best hashtag caption for Instagram combines a punchy, relatable caption with 5-10 niche-relevant hashtags. The caption should match the mood of the photo — travel, gym, wedding, or friends — while hashtags expand your reach. Avoid generic hashtags like #love or #photo that have billions of posts. Our collection gives you ready-made caption + hashtag combos for every category.",
    },
    {
        q: "How many hashtags should I use in an Instagram caption?",
        a: "Instagram recommends 3-5 highly relevant hashtags for best reach in 2025. However, up to 10-15 niche-specific hashtags can still work well. Avoid spamming 30 hashtags — it looks inauthentic and can reduce engagement. Every caption and hashtag set in our collection is curated for balance.",
    },
    {
        q: "Should I put hashtags in the caption or in the comments on Instagram?",
        a: "Both work! Putting hashtags directly in the caption is the most common method — it's immediate. Posting them in the first comment keeps your caption clean. Either way, Instagram treats them identically for discovery. Our caption and hashtag combos work perfectly in either location.",
    },
    {
        q: "What are the best travel captions for Instagram with hashtags?",
        a: "The best travel captions for Instagram with hashtags are specific to your destination type — beach, mountains, city, or backpacking. Avoid overused phrases like 'wanderlust'; try more specific hashtags like #mountainsofinstagram or #beachvibes. Our travel section has 8+ ready-to-use travel captions with hashtags for every vibe.",
    },
    {
        q: "What are good Instagram captions for gym with hashtags?",
        a: "Great gym captions with hashtags should be short, punchy, and motivational. Pair a powerful line like 'Sweat now. Shine later.' with hashtags like #gymlife #fitness #beastmode for maximum reach. Our gym section has 7 caption + hashtag combos covering motivation, humor, and lifestyle.",
    },
    {
        q: "What are the best wedding captions for Instagram with hashtags?",
        a: "The best wedding captions for Instagram with hashtags range from romantic ('Two hearts, one forever') to funny ('Today I marry my best friend — bless their soul'). For Indian weddings, Hinglish captions with hashtags like #indianwedding #haldi #sangeet perform best. We cover both western weddings and Indian wedding captions with hashtags.",
    },
    {
        q: "What are cool hashtag captions for Instagram for boys?",
        a: "Cool hashtag captions for Instagram boys should reflect attitude, swag, or hustle. Lines like 'Born to stand out. Trained to take over.' paired with hashtags like #attitude #daringboy #boldboy perform well. Our Boy section has 7 captions covering attitude, motivation, and desi swag.",
    },
];

// ── Tips ─────────────────────────────────────────────────────────────────────

export const CAPTION_TIPS = [
    {
        icon: "🎯",
        title: "Use Niche Hashtags",
        text: "Big hashtags (#love, #photooftheday) have billions of posts — your content drowns. Use medium hashtags with 100K–2M posts for maximum visibility. All hashtags in our collection are niche-optimised.",
    },
    {
        icon: "✍️",
        title: "Caption First, Hashtags Second",
        text: "Write your caption to connect emotionally. Add hashtags after to extend reach. Never let hashtag strategy overpower your caption's voice — the best caption and hashtag combo feels natural.",
    },
    {
        icon: "🔢",
        title: "3–10 Hashtags Is the Sweet Spot",
        text: "In 2025, Instagram recommends 3–5 hashtags per post. Up to 10 niche hashtags still work well. More than 15 can look spammy. Quality over quantity every time.",
    },
    {
        icon: "🌍",
        title: "Match Language to Audience",
        text: "Posting for Indian audiences? Hinglish captions with Hindi + English hashtags get significantly better engagement. Our collection covers English, Hindi, and Hinglish for every category.",
    },
    {
        icon: "📍",
        title: "Always Add Location Tags",
        text: "Pairing your caption + hashtags with a location tag can triple your content's discoverability. For travel posts especially, location + hashtags + caption is the perfect triple combo.",
    },
    {
        icon: "📋",
        title: "Rotate Your Hashtag Sets",
        text: "Using the same hashtags every post can trigger Instagram's shadow filter. Rotate between different hashtag sets from the same category. Our collection gives you multiple options per category.",
    },
];

// ── Related pages ─────────────────────────────────────────────────────────────

export const RELATED_PAGES = [
    { href: "/bios/quotes-in-hindi-for-instagram-bio", label: "Quotes in Hindi for Instagram Bio", emoji: "✨" },
    { href: "/bios/sad-bio-for-instagram-in-hindi", label: "Sad Bio for Instagram in Hindi", emoji: "🌧️" },
    { href: "/bios/swag-attitude-bio-for-instagram-for-girl", label: "Swag Attitude Bio for Girls", emoji: "👑" },
    { href: "/bios/instagram-bio-for-girls", label: "Instagram Bio for Girls", emoji: "🌸" },
    { href: "/bios/instagram-bio-for-boys", label: "Instagram Bio for Boys", emoji: "🔥" },
    { href: "/bios/instagram-bio-for-boys-attitude", label: "Boys Attitude Bio", emoji: "⚡" },
    { href: "/bios/instagram-bio-shayari-hindi", label: "Instagram Bio Shayari Hindi", emoji: "📜" },
    { href: "/bios/instagram-stylish-bio", label: "Stylish Instagram Bio", emoji: "💫" },
];