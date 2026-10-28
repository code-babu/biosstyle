import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export interface Username {
  username: string;
  meaning?: string;
  tags?: string[];
}

export interface UsernameCategory {
  id: string;
  label: string;
  emoji: string;
  description: string;
  usernames: Username[];
}

export const rawCategories: UsernameCategory[] = [
  {
    id: "rainy-melancholy",
    label: "Rainy Days & Melancholy",
    emoji: "🌧️",
    description:
      "Atmospheric sad username for instagram handles capturing raindrops on window glass and quiet rainy afternoons.",
    usernames: [
      {
        username: "velvet.rain",
        meaning: "Soft mood washed in gentle rainy nostalgia and cool mist",
        tags: ["rain", "nostalgic", "soft"],
      },
      {
        username: "rainy.windowpane",
        meaning: "Watching droplets slide down cold glass on quiet gray afternoons",
        tags: ["rain", "window", "gray"],
      },
      {
        username: "tears.in.the.storm",
        meaning: "Crying where the storm hides your drops among thunder",
        tags: ["tears", "storm", "thunder"],
      },
      {
        username: "petrichor.ache",
        meaning: "The bittersweet nostalgic scent of dry earth kissing cold rain",
        tags: ["petrichor", "earth", "scent"],
      },
      {
        username: "gray.sky.echo",
        meaning: "A hollow echo swallowed by endless overcast gray skies",
        tags: ["sky", "gray", "overcast"],
      },
      {
        username: "drizzle.and.dusk",
        meaning: "Gentle evening drizzle cooling down a warm, tired forehead",
        tags: ["drizzle", "dusk", "mist"],
      },
      {
        username: "monochrome.rainfall",
        meaning: "Rain falling across a world that has lost its vibrant colors",
        tags: ["monochrome", "rainfall", "colors"],
      },
      {
        username: "washed.away.memories",
        meaning: "Old conversations fading as water cleanses stone paths",
        tags: ["washed", "memories", "fading"],
      },
      {
        username: "solitary.umbrella",
        meaning: "Walking alone under a black umbrella through empty street lanes",
        tags: ["umbrella", "solitary", "alone"],
      },
      {
        username: "cold.misty.morning",
        meaning: "A chilly morning where breath forms ghosts in the damp air",
        tags: ["mist", "cold", "ghosts"],
      },
      {
        username: "autumn.downpour",
        meaning: "Leaves falling heavily under October sheets of pouring rain",
        tags: ["autumn", "downpour", "october"],
      },
      {
        username: "drenched.in.sorrow",
        meaning: "Completely soaked in emotional reflections that won't dry",
        tags: ["drenched", "sorrow", "emotions"],
      },
      {
        username: "quiet.thunder.soul",
        meaning: "A soul whose thunder rumbles softly deep below the surface",
        tags: ["thunder", "quiet", "deep"],
      },
      {
        username: "clouded.over.mind",
        meaning: "Overcast thoughts obscuring sunlight for weeks at a time",
        tags: ["clouded", "overcast", "thoughts"],
      },
      {
        username: "rain.soaked.letters",
        meaning: "Ink bleeding across paper soaked by unexpected storm water",
        tags: ["letters", "ink", "soaked"],
      },
      {
        username: "gray.dawn.solace",
        meaning: "Finding gentle comfort in cold, sunless early dawn skies",
        tags: ["dawn", "gray", "solace"],
      },
      {
        username: "puddle.reflections",
        meaning: "Looking down into murky water to find distorted reflections",
        tags: ["puddle", "reflection", "water"],
      },
      {
        username: "misty.pavement",
        meaning: "Walking quiet wet sidewalks illuminated by yellow streetlights",
        tags: ["misty", "pavement", "streetlights"],
      },
      {
        username: "cold.drops.falling",
        meaning: "Individual cold drops reminding you of physical reality",
        tags: ["drops", "cold", "reality"],
      },
      {
        username: "stormy.serenade",
        meaning: "The soothing, mournful lullaby of rain tapping on tin roofs",
        tags: ["storm", "serenade", "lullaby"],
      },
      {
        username: "weeping.willow.rain",
        meaning: "Willow branches hanging low, dripping water into still ponds",
        tags: ["willow", "weeping", "pond"],
      },
      {
        username: "melancholy.mist",
        meaning: "Thick fog rolling across quiet pine forests at twilight",
        tags: ["mist", "melancholy", "forest"],
      },
      {
        username: "ashen.rainclouds",
        meaning: "Heavy clouds pregnant with unshed water drifting across peaks",
        tags: ["clouds", "ashen", "peaks"],
      },
      {
        username: "distant.thunder.sigh",
        meaning: "A sigh that mirrors the low vibration of storm clouds far off",
        tags: ["thunder", "distant", "sigh"],
      },
      {
        username: "rain.in.my.lungs",
        meaning: "Breathing in damp, heavy moisture that feels like grief",
        tags: ["rain", "lungs", "grief"],
      },
      {
        username: "umbrella.for.one",
        meaning: "Carrying shelter meant only for a single solitary traveler",
        tags: ["umbrella", "solitary", "traveler"],
      },
      {
        username: "overcast.afternoon",
        meaning: "Afternoons where clocks tick loudly in sunless gray rooms",
        tags: ["overcast", "afternoon", "clock"],
      },
      {
        username: "petals.in.the.gutter",
        meaning: "Fragile flower petals swept away by street gutter currents",
        tags: ["petals", "gutter", "water"],
      },
      {
        username: "damp.wooden.benches",
        meaning: "Empty park benches soaking under perpetual autumn drizzle",
        tags: ["bench", "park", "drizzle"],
      },
      {
        username: "echoes.in.the.rain",
        meaning: "Calling out a name that gets swallowed by drumming drops",
        tags: ["echoes", "rain", "calling"],
      },
      {
        username: "bleak.weather.vibe",
        meaning: "Vibing naturally with bleak forecasts and shivering winds",
        tags: ["bleak", "weather", "shivering"],
      },
      {
        username: "rainy.city.lights",
        meaning: "Neon signs blurring into red and blue streaks through wet glass",
        tags: ["neon", "city", "wet"],
      },
      {
        username: "misty.valley.tears",
        meaning: "A valley hidden by thick white weeping morning vapors",
        tags: ["valley", "misty", "vapors"],
      },
      {
        username: "heavy.cloud.cover",
        meaning: "No stars visible tonight, only a blanket of damp darkness",
        tags: ["clouds", "stars", "darkness"],
      },
      {
        username: "soaked.notebook.pages",
        meaning: "Scribbled poetry ruined by raindrops before drying",
        tags: ["notebook", "poetry", "soaked"],
      },
      {
        username: "chilly.drop.ache",
        meaning: "A sharp chill that sinks straight into the marrow",
        tags: ["chill", "marrow", "ache"],
      },
      {
        username: "rain.washed.gravel",
        meaning: "Crunching wet gravel underfoot during late night strolls",
        tags: ["gravel", "night", "stroll"],
      },
      {
        username: "dim.gray.sanctuary",
        meaning: "Finding peace behind drawn curtains while rain pours down",
        tags: ["curtains", "dim", "sanctuary"],
      },
      {
        username: "foggy.harbor.soul",
        meaning: "A soul floating like a lonely dinghy in thick harbor fog",
        tags: ["harbor", "fog", "boat"],
      },
      {
        username: "weeping.skies.above",
        meaning: "Even the heavens seem to weep alongside your quiet heart",
        tags: ["skies", "heavens", "weep"],
      },
      {
        username: "leaking.ceiling.tears",
        meaning: "Slow, rhythmic drops falling into buckets in empty halls",
        tags: ["leaking", "drops", "empty"],
      },
      {
        username: "cold.mist.reverie",
        meaning: "Daydreaming lost futures while mist clings to wool sweaters",
        tags: ["wool", "sweater", "daydream"],
      },
      {
        username: "rain.haunted.streets",
        meaning: "Pavements haunted by footsteps that no longer walk beside you",
        tags: ["haunted", "footsteps", "pavement"],
      },
      {
        username: "dull.gray.morning",
        meaning: "A morning devoid of sunrise warmth, wrapped in silver mist",
        tags: ["silver", "mist", "dull"],
      },
      {
        username: "cloudburst.solitude",
        meaning: "Sudden torrential rain clearing streets and leaving you alone",
        tags: ["cloudburst", "torrential", "streets"],
      },
      {
        username: "wet.leaves.decay",
        meaning: "The earthy smell of dying foliage on wet pavement stones",
        tags: ["foliage", "earthy", "decay"],
      },
      {
        username: "silent.downpour.me",
        meaning: "Standing motionless while torrents soak clothes and spirit",
        tags: ["silent", "downpour", "clothes"],
      },
      {
        username: "misty.window.sighs",
        meaning: "Tracing sad shapes with fingertips on steamed glass panes",
        tags: ["fingertip", "steamed", "glass"],
      },
      {
        username: "rain.swallowed.path",
        meaning: "The path home obscured by curtains of blinding gray water",
        tags: ["path", "obscured", "water"],
      },
      {
        username: "wistful.weather.co",
        meaning: "Weather that pulls out childhood nostalgia and gentle ache",
        tags: ["wistful", "nostalgia", "weather"],
      },
      {
        username: "petrichor.and.pain",
        meaning: "The fragrance of incoming rain mixed with lingering heartache",
        tags: ["petrichor", "heartache", "fragrance"],
      },
      {
        username: "gray.monsoon.ache",
        meaning: "Long monsoon seasons spent inside remembering lost promises",
        tags: ["monsoon", "promises", "season"],
      },
      {
        username: "rainy.windowpane.echo",
        meaning: "Raindrops racing each other down cold glass panes.",
        tags: ["rainy", "windowpane", "echo"],
      },
      {
        username: "petrichor.and.sorrow",
        meaning: "The smell of dry soil after rain carrying sweet sadness.",
        tags: ["petrichor", "sorrow", "rain"],
      },
      {
        username: "monsoon.whispers.she",
        meaning: "Heavy monsoon clouds speaking to lonely hearts.",
        tags: ["monsoon", "whispers", "lonely"],
      },
      {
        username: "overcast.afternoon.log",
        meaning: "Grey cloudy skies that match internal tired thoughts.",
        tags: ["overcast", "afternoon", "grey"],
      },
      {
        username: "umbrella.alone.in",
        meaning: "Standing beneath a black umbrella in an empty street.",
        tags: ["umbrella", "alone", "street"],
      },
      {
        username: "drenched.in.memories",
        meaning: "Soaked in nostalgia of past happy summers.",
        tags: ["drenched", "memories", "nostalgia"],
      },
      {
        username: "stormy.solitude.co",
        meaning: "Finding sacred calm while thunderstorms shake walls.",
        tags: ["stormy", "solitude", "thunder"],
      },
      {
        username: "rain.on.tin.roofs",
        meaning: "The soothing drumming sound of night downpours.",
        tags: ["rain", "tin roof", "comfort"],
      },
      {
        username: "puddle.reflections.x",
        meaning: "Looking at distorted grey sky reflections in water.",
        tags: ["puddle", "reflections", "grey"],
      },
      {
        username: "foggy.windshield.notes",
        meaning: "Wiping condensation off car windows during highway drives.",
        tags: ["foggy", "windshield", "drive"],
      },
      {
        username: "cloudy.eyes.weep",
        meaning: "Tears falling softly like gentle autumn precipitation.",
        tags: ["tears", "cloudy", "autumn"],
      },
      {
        username: "rainy.streetlamps.glow",
        meaning: "Amber streetlights blurred through water droplets.",
        tags: ["streetlamps", "glow", "blurred"],
      },
      {
        username: "soaked.paper.thoughts",
        meaning: "Notebook pages soaked by sudden downpours.",
        tags: ["soaked paper", "thoughts", "rain"],
      },
      {
        username: "autumn.drizzle.diaries",
        meaning: "Cold misty mornings in fallen golden leaves.",
        tags: ["autumn", "drizzle", "leaves"],
      },
      {
        username: "thunder.in.my.chest",
        meaning: "Heavy emotional pressure rumbling like distant storms.",
        tags: ["thunder", "chest", "emotion"],
      },
      {
        username: "rainy.cafe.corner",
        meaning: "Nursing cold black coffee while rain hits windows.",
        tags: ["cafe", "corner", "rain"],
      },
      {
        username: "misty.highway.drive",
        meaning: "Driving into heavy fog listening to sad melodies.",
        tags: ["misty", "highway", "music"],
      },
      {
        username: "wet.asphalt.echo",
        meaning: "Tires hissing on wet asphalt at 3am.",
        tags: ["wet asphalt", "echo", "night"],
      },
      {
        username: "rain.washed.regrets",
        meaning: "Letting rainfall wash away mistakes and grief.",
        tags: ["rain washed", "regrets", "cleansing"],
      },
      {
        username: "gloomy.day.reverie",
        meaning: "Embracing gloom as a peaceful sanctuary.",
        tags: ["gloomy", "sanctuary", "peace"],
      },
      {
        username: "drizzling.solace.co",
        meaning: "Finding gentle comfort in misty rain showers.",
        tags: ["drizzle", "solace", "gentle"],
      },
      {
        username: "stormcloud.lullaby",
        meaning: "Falling asleep to the rumble of thunder.",
        tags: ["stormcloud", "lullaby", "sleep"],
      },
      {
        username: "rainy.balcony.sigh",
        meaning: "Leaning on wet railings breathing damp cool air.",
        tags: ["balcony", "sigh", "air"],
      },
      {
        username: "puddle.of.unsaid.words",
        meaning: "Emotions accumulated that were never spoken.",
        tags: ["puddle", "unspoken", "words"],
      },
      {
        username: "monsoon.heartbreak.in",
        meaning: "When heartbreaks happen during rainy seasons.",
        tags: ["monsoon", "heartbreak", "sadness"],
      },
      {
        username: "damp.sweater.days",
        meaning: "Wool sweaters that smell like fresh outdoor rain.",
        tags: ["damp", "sweater", "cozy sad"],
      },
      {
        username: "fog.over.bridges",
        meaning: "Crossing river bridges where the far shore is invisible.",
        tags: ["fog", "bridges", "mystery"],
      },
      {
        username: "rainy.record.player",
        meaning: "Playing vinyl crackles while rain drums on glass.",
        tags: ["record player", "vinyl", "rain"],
      },
      {
        username: "overcast.horizon.x",
        meaning: "A sky that promises rain for days to come.",
        tags: ["overcast", "horizon", "waiting"],
      },
      {
        username: "rain.and.reverie.co",
        meaning: "Daydreaming lost loves during evening showers.",
        tags: ["rain", "reverie", "nostalgia"],
      },
      {
        username: "tear.mixed.with.rain",
        meaning: "Crying in the rain so nobody notices the water.",
        tags: ["crying in rain", "hidden", "tears"],
      },
      {
        username: "melancholic.downpour",
        meaning: "Heavy downpour that echoes internal sorrow.",
        tags: ["melancholic", "downpour", "heavy"],
      },
      {
        username: "silent.rainfall.log",
        meaning: "Documenting quiet rainy days and calm sadness.",
        tags: ["silent rainfall", "log", "calm"],
      },
    ],
  },
  {
    id: "heartbreak-unspoken",
    label: "Heartbreak & Unspoken Words",
    emoji: "💔",
    description:
      "Evocative sad instagram usernames reflecting on silent departures, lost love, and unsent messages.",
    usernames: [
      {
        username: "unsent.letters.to.you",
        meaning: "Pages filled with confessions that will never be posted",
        tags: ["unsent", "letters", "confessions"],
      },
      {
        username: "fading.photograph",
        meaning: "A portrait slowly losing contrast and color over years",
        tags: ["fading", "photo", "contrast"],
      },
      {
        username: "silent.goodbyes",
        meaning: "Departures that happened quietly without dramatic scenes",
        tags: ["silent", "goodbye", "departure"],
      },
      {
        username: "ghost.of.your.touch",
        meaning: "The phantom feeling of warmth on skin that has grown cold",
        tags: ["ghost", "touch", "warmth"],
      },
      {
        username: "broken.promises.hub",
        meaning: "A collection of words that sounded eternal when spoken",
        tags: ["broken", "promises", "words"],
      },
      {
        username: "unwritten.endings",
        meaning: "Stories cut short before the third act had time to unfold",
        tags: ["unwritten", "ending", "stories"],
      },
      {
        username: "strangers.again.now",
        meaning: "Two people who knew each other's secrets now avoiding eye contact",
        tags: ["strangers", "secrets", "eyes"],
      },
      {
        username: "echoes.of.us",
        meaning: "Faint vibrations of shared laughter in empty living rooms",
        tags: ["echoes", "laughter", "empty"],
      },
      {
        username: "half.hearted.hugs",
        meaning: "Embraces where you could already feel the other person leaving",
        tags: ["embraces", "leaving", "cold"],
      },
      {
        username: "forgotten.in.december",
        meaning: "Left behind in the bitter frost of a cold winter month",
        tags: ["december", "frost", "forgotten"],
      },
      {
        username: "aching.frequency",
        meaning: "A radio station tuned to memories that only produce static",
        tags: ["frequency", "static", "radio"],
      },
      {
        username: "the.love.that.lingers",
        meaning: "Love that refuses to pack its bags even after the eviction",
        tags: ["lingers", "love", "bags"],
      },
      {
        username: "unanswered.prayers.me",
        meaning: "Kneeling in dark rooms wondering why petitions met silence",
        tags: ["prayers", "silence", "dark"],
      },
      {
        username: "empty.passenger.seat",
        meaning: "Driving night highways with no one reaching for the radio dial",
        tags: ["passenger", "highway", "drive"],
      },
      {
        username: "shattered.glass.words",
        meaning: "Phrases spoken in anger that cannot be put back together",
        tags: ["shattered", "glass", "anger"],
      },
      {
        username: "whispered.regrets",
        meaning: "Admitting mistakes softly into pillows when nobody is around",
        tags: ["regrets", "pillow", "whisper"],
      },
      {
        username: "lost.in.your.silence",
        meaning: "Drowning in the deafening quiet of someone who stopped caring",
        tags: ["silence", "drowning", "quiet"],
      },
      {
        username: "memories.that.haunt",
        meaning: "Nostalgic clips playing on loop in the theater of your mind",
        tags: ["theater", "memories", "haunt"],
      },
      {
        username: "discarded.keepsake",
        meaning: "A silver locket tossed into the bottom of a thrift drawer",
        tags: ["locket", "keepsake", "discarded"],
      },
      {
        username: "phantom.footsteps",
        meaning: "Expecting to hear keys in the front door latch at midnight",
        tags: ["footsteps", "keys", "door"],
      },
      {
        username: "frozen.in.memory",
        meaning: "Trapped in the amber of a golden summer that cannot return",
        tags: ["amber", "frozen", "summer"],
      },
      {
        username: "wilted.roses.box",
        meaning: "Dried petals kept in shoeboxes from anniversaries gone by",
        tags: ["roses", "petals", "anniversary"],
      },
      {
        username: "tears.you.never.saw",
        meaning: "Crying alone in shower stalls so no one would ask questions",
        tags: ["shower", "tears", "hidden"],
      },
      {
        username: "call.me.stranger",
        meaning: "Accepting the painful promotion from lover to mere stranger",
        tags: ["stranger", "lover", "pain"],
      },
      {
        username: "erased.from.memory",
        meaning: "Watching your face vanish from social feeds and group chats",
        tags: ["erased", "feeds", "face"],
      },
      {
        username: "unheard.crying.soul",
        meaning: "A voice so cracked that no audible sound escapes the throat",
        tags: ["unheard", "crying", "voice"],
      },
      {
        username: "silent.scars.inside",
        meaning: "Injuries that don't bleed on clothes but bleed into dreams",
        tags: ["scars", "silent", "dreams"],
      },
      {
        username: "lost.our.wavelength",
        meaning: "Two radios tuned to different frequencies drifting apart",
        tags: ["wavelength", "radios", "apart"],
      },
      {
        username: "love.turned.to.ash",
        meaning: "The campfire went out and only cold white ashes remain",
        tags: ["ash", "campfire", "cold"],
      },
      {
        username: "empty.text.threads",
        meaning: "Scrolling up three years of blue bubbles to find dead ends",
        tags: ["bubbles", "threads", "scroll"],
      },
      {
        username: "haunted.by.perfume",
        meaning: "Catching a whiff of familiar lavender in crowded subway cars",
        tags: ["perfume", "subway", "haunted"],
      },
      {
        username: "words.we.choked.on",
        meaning: "The crucial apologies swallowed because pride was too big",
        tags: ["apologies", "pride", "swallowed"],
      },
      {
        username: "bleeding.in.silence",
        meaning: "Holding emotional bandages while smiling at co-workers",
        tags: ["bandages", "bleeding", "smile"],
      },
      {
        username: "never.meant.to.be",
        meaning: "A brutal conclusion carved into stone by reality's chisel",
        tags: ["chisel", "stone", "conclusion"],
      },
      {
        username: "forgotten.anniversary",
        meaning: "A calendar date that passes with zero notifications or bells",
        tags: ["calendar", "date", "anniversary"],
      },
      {
        username: "fractured.hearts.club",
        meaning: "A quiet club for people who survived the wreck of promises",
        tags: ["fractured", "club", "wreck"],
      },
      {
        username: "the.silence.between",
        meaning: "The agonizing space between two people sitting on one couch",
        tags: ["silence", "couch", "space"],
      },
      {
        username: "unspoken.ache.me",
        meaning: "Pain so specific that no language has coined a word for it",
        tags: ["ache", "unspoken", "language"],
      },
      {
        username: "shadows.of.departure",
        meaning: "Watching taillights fade down the driveway into blackness",
        tags: ["taillights", "driveway", "departure"],
      },
      {
        username: "hollow.promises.vow",
        meaning: "Vows that crumbled like dry sand when pressure arrived",
        tags: ["vows", "sand", "pressure"],
      },
      {
        username: "left.behind.again",
        meaning: "The familiar cold sensation of being discarded after use",
        tags: ["discarded", "cold", "alone"],
      },
      {
        username: "broken.musicbox",
        meaning: "Playing half a sad melody before the internal spring snaps",
        tags: ["musicbox", "melody", "spring"],
      },
      {
        username: "aching.for.closure",
        meaning: "Searching for answers when the door was already slammed shut",
        tags: ["closure", "door", "answers"],
      },
      {
        username: "whispering.your.name",
        meaning: "Speaking to empty walls in rooms that still hold memories",
        tags: ["walls", "whisper", "rooms"],
      },
      {
        username: "phantom.warmth.vibe",
        meaning: "Hugging pillows tightly pretending they have a beating heart",
        tags: ["pillow", "hug", "phantom"],
      },
      {
        username: "erased.conversations",
        meaning: "Deleting chat history so your eyes won't be tempted to read",
        tags: ["chat", "history", "delete"],
      },
      {
        username: "tear.stained.prose",
        meaning: "Notebooks warped and wavy from drops fallen while writing",
        tags: ["notebook", "warped", "prose"],
      },
      {
        username: "hollow.chest.ache",
        meaning: "A physical ache in the ribcage where warmth used to live",
        tags: ["ribcage", "ache", "hollow"],
      },
      {
        username: "unreturned.affection",
        meaning: "Pouring whole buckets of ocean into dry, ungrateful sand",
        tags: ["ocean", "sand", "unreturned"],
      },
      {
        username: "fading.in.your.mind",
        meaning: "The slow grief of realizing someone hasn't thought of you in weeks",
        tags: ["grief", "fading", "thought"],
      },
      {
        username: "goodbye.was.quiet",
        meaning: "No shouting, no rage, just a quiet closing of the latch",
        tags: ["latch", "quiet", "goodbye"],
      },
      {
        username: "lost.our.story",
        meaning: "The book closed halfway through and lost in forgotten stacks",
        tags: ["book", "stacks", "story"],
      },
      {
        username: "unopened.letters.to.you",
        meaning: "Letters drafted in notes apps that will never be sent.",
        tags: ["unopened letters", "unsent", "heartbreak"],
      },
      {
        username: "burning.polaroids.x",
        meaning: "Watching smiling memories turn to ashes in flames.",
        tags: ["burning polaroids", "closure", "fire"],
      },
      {
        username: "shattered.promises.log",
        meaning: "Vows whispered at midnight that vanished by morning.",
        tags: ["promises", "shattered", "grief"],
      },
      {
        username: "phantom.touch.echoes",
        meaning: "Still feeling someone's warmth long after they left.",
        tags: ["phantom touch", "memory", "longing"],
      },
      {
        username: "empty.chair.at.dusk",
        meaning: "Looking across the cafe table at an empty seat.",
        tags: ["empty chair", "cafe", "absence"],
      },
      {
        username: "silent.goodbyes.co",
        meaning: "Departing quietly without creating dramatic scenes.",
        tags: ["silent", "goodbye", "quiet"],
      },
      {
        username: "unanswered.calls.3am",
        meaning: "Staring at dial tones echoing into cold rooms.",
        tags: ["unanswered", "3am", "dial tone"],
      },
      {
        username: "torn.photographs.in",
        meaning: "Cutting past loves out of physical memory prints.",
        tags: ["torn", "photographs", "closure"],
      },
      {
        username: "hollow.laughter.echo",
        meaning: "Laughing at parties while crying on the inside.",
        tags: ["hollow laughter", "parties", "mask"],
      },
      {
        username: "ghost.of.your.smile",
        meaning: "Seeing familiar grins in crowded subway stations.",
        tags: ["ghost", "smile", "crowd"],
      },
      {
        username: "left.on.read.forever",
        meaning: "The silence that speaks louder than any cruel sentence.",
        tags: ["left on read", "silence", "pain"],
      },
      {
        username: "unspoken.apologies.x",
        meaning: "Words you wish they had the courage to say.",
        tags: ["apologies", "unspoken", "courage"],
      },
      {
        username: "heartbreak.hotel.guest",
        meaning: "Staying long in the corridor of sorrowful healing.",
        tags: ["heartbreak hotel", "healing", "guest"],
      },
      {
        username: "shattered.mirror.reflections",
        meaning: "Seeing yourself in jagged fragmented pieces.",
        tags: ["shattered mirror", "broken", "healing"],
      },
      {
        username: "faded.tattoos.of.us",
        meaning: "Memories etched deep that time struggles to erase.",
        tags: ["tattoos", "memories", "etched"],
      },
      {
        username: "cold.hands.warm.grief",
        meaning: "Shivering alone under blankets after breakups.",
        tags: ["cold hands", "grief", "breakup"],
      },
      {
        username: "unremembered.vows",
        meaning: "Promises that were forgotten by the one who made them.",
        tags: ["unremembered", "vows", "forgotten"],
      },
      {
        username: "broken.compass.hearts",
        meaning: "Losing moral direction after love departs.",
        tags: ["broken compass", "lost", "heart"],
      },
      {
        username: "scars.that.still.ache",
        meaning: "Wounds that throb when old songs start playing.",
        tags: ["scars", "songs", "ache"],
      },
      {
        username: "dancing.with.your.ghost",
        meaning: "Moving alone to songs that used to be ours.",
        tags: ["ghost", "dancing", "alone"],
      },
      {
        username: "perfume.on.empty.pillows",
        meaning: "Lingering scent on bedsheets after they packed bags.",
        tags: ["perfume", "pillows", "absence"],
      },
      {
        username: "unsaid.words.cemetery",
        meaning: "Where honest expressions were buried in pride.",
        tags: ["cemetery", "unsaid", "pride"],
      },
      {
        username: "tearstained.voicemail",
        meaning: "Listening to old voice notes just to hear a tone.",
        tags: ["voicemail", "voice note", "tears"],
      },
      {
        username: "broken.glass.memories",
        meaning: "Carefully stepping around fragile sensitive topics.",
        tags: ["broken glass", "fragile", "caution"],
      },
      {
        username: "the.art.of.losing.you",
        meaning: "Elizabeth Bishop poetry on mastering catastrophe.",
        tags: ["losing you", "poetry", "catastrophe"],
      },
      {
        username: "lonely.train.rides.home",
        meaning: "Looking out train windows after painful farewells.",
        tags: ["train", "farewell", "lonely"],
      },
      {
        username: "empty.promises.vault",
        meaning: "Storing words that held no real substance.",
        tags: ["empty promises", "substance", "vault"],
      },
      {
        username: "phantom.kisses.in.dark",
        meaning: "Remembering touches that will never return.",
        tags: ["phantom kisses", "dark", "memory"],
      },
      {
        username: "torn.love.letters.x",
        meaning: "Ripped envelope scraps scattered across floors.",
        tags: ["torn letters", "envelopes", "scraps"],
      },
      {
        username: "cold.coffee.and.tears",
        meaning: "Breakfast table abandoned during arguments.",
        tags: ["cold coffee", "tears", "abandoned"],
      },
      {
        username: "grieving.the.living",
        meaning: "Mourning someone who is alive but gone from your life.",
        tags: ["grieving", "living", "loss"],
      },
      {
        username: "heartbreak.diaries.in",
        meaning: "Documenting the slow, painful journey to recovery.",
        tags: ["heartbreak", "recovery", "diaries"],
      },
      {
        username: "unspoken.sorrow.hub",
        meaning: "The ultimate sanctuary for grieving hearts.",
        tags: ["unspoken", "sorrow", "sanctuary"],
      },
    ],
  },
  {
    id: "poetic-echoes",
    label: "Poetic Loneliness & Echoes",
    emoji: "🥀",
    description:
      "Lyrical sad username for instagram handles inspired by classical literature, prose, and elegies.",
    usernames: [
      {
        username: "lily.ache",
        meaning: "Delicate floral sorrow carried inside quiet, poetic lines",
        tags: ["floral", "poetic", "sad"],
      },
      {
        username: "solace.shade",
        meaning: "Finding a dim, calm place inside ancient cemetery trees",
        tags: ["calm", "shade", "poetic"],
      },
      {
        username: "fading.note",
        meaning: "A musical note struck on a piano that slowly dissolves into air",
        tags: ["piano", "note", "dissolves"],
      },
      {
        username: "soft.echoes",
        meaning: "Gentle echoes of a voice that used to whisper sweet things",
        tags: ["echoes", "voice", "whisper"],
      },
      {
        username: "whispered.hope",
        meaning: "A tiny candle of hope struggling against mountain winds",
        tags: ["hope", "whisper", "candle"],
      },
      {
        username: "autumn.elegies",
        meaning: "Poems written for dying oak leaves floating downstream",
        tags: ["elegies", "autumn", "oak"],
      },
      {
        username: "withered.laurel",
        meaning: "A crown of victory that dried up and crumbled to dust",
        tags: ["laurel", "crown", "withered"],
      },
      {
        username: "nocturne.melancholy",
        meaning: "Chopin nocturnes played on keys yellowed with age",
        tags: ["nocturne", "chopin", "keys"],
      },
      {
        username: "paper.swan.sorrow",
        meaning: "Origami swans floating down gutters toward sewage grates",
        tags: ["origami", "swan", "gutter"],
      },
      {
        username: "silent.monologue",
        meaning: "Speeches made to an audience that went home an hour ago",
        tags: ["monologue", "speech", "empty"],
      },
      {
        username: "dust.on.the.strings",
        meaning: "An acoustic guitar left unplayed in the attic corner",
        tags: ["guitar", "dust", "strings"],
      },
      {
        username: "faded.parchment.ink",
        meaning: "Old letters where the black ink has faded into sepia brown",
        tags: ["sepia", "parchment", "ink"],
      },
      {
        username: "poet.in.ruins",
        meaning: "A writer whose vocabulary only contains words for longing",
        tags: ["poet", "ruins", "longing"],
      },
      {
        username: "elegy.for.a.dream",
        meaning: "Mourning an idealized version of life that never arrived",
        tags: ["elegy", "dream", "mourning"],
      },
      {
        username: "wilted.prose",
        meaning: "Flowery language that failed to stop someone from leaving",
        tags: ["wilted", "prose", "language"],
      },
      {
        username: "echoes.in.marble",
        meaning: "Footsteps echoing through empty museums after closing bell",
        tags: ["marble", "museum", "echoes"],
      },
      {
        username: "haunted.by.stanzas",
        meaning: "Lines of poetry that sting every time winter rolls around",
        tags: ["poetry", "stanzas", "winter"],
      },
      {
        username: "dying.candelabra",
        meaning: "Wax dripping down silver candle holders into cold pools",
        tags: ["candelabra", "wax", "silver"],
      },
      {
        username: "unplucked.harp",
        meaning: "Instrument strings vibrating only when the cold wind blows",
        tags: ["harp", "wind", "strings"],
      },
      {
        username: "melancholic.muse",
        meaning: "A creative muse that only inspires tragic, weeping poems",
        tags: ["muse", "tragic", "poetic"],
      },
      {
        username: "solitary.sonnet",
        meaning: "Fourteen lines of rhymed grief kept in secret desk drawers",
        tags: ["sonnet", "rhyme", "grief"],
      },
      {
        username: "tombstone.inscriptions",
        meaning: "Names carved into granite slowly worn away by rainwater",
        tags: ["granite", "inscriptions", "tombstone"],
      },
      {
        username: "fading.harmonies",
        meaning: "Choral chords that suspend in the cathedral nave then die",
        tags: ["cathedral", "harmonies", "nave"],
      },
      {
        username: "broken.quill.pen",
        meaning: "Writing so furiously with grief that the nib splinters",
        tags: ["quill", "nib", "writing"],
      },
      {
        username: "sepia.nostalgia",
        meaning: "Viewing childhood through a lens of brown, grainy melancholy",
        tags: ["sepia", "nostalgia", "grainy"],
      },
      {
        username: "wilted.camellia",
        meaning: "A winter flower that falls whole onto the frost-bitten mud",
        tags: ["camellia", "winter", "mud"],
      },
      {
        username: "shadowed.stanzas",
        meaning: "Dark rhymes composed during bouts of insomnia and ache",
        tags: ["stanzas", "insomnia", "rhymes"],
      },
      {
        username: "hollow.metaphor",
        meaning: "Using words as shields to hide how badly the wound burns",
        tags: ["metaphor", "shields", "wound"],
      },
      {
        username: "poetic.desolation",
        meaning: "Finding tragic beauty in ruined towers and fallen walls",
        tags: ["desolation", "towers", "ruins"],
      },
      {
        username: "lonely.requiem",
        meaning: "A musical mass sung for things that should have survived",
        tags: ["requiem", "mass", "music"],
      },
      {
        username: "ashen.poetry",
        meaning: "Verses salvaged from fire pits before turning into carbon",
        tags: ["ashen", "poetry", "fire"],
      },
      {
        username: "silent.ballad",
        meaning: "A love ballad sung without guitar under a moonless sky",
        tags: ["ballad", "moonless", "silent"],
      },
      {
        username: "withered.garland",
        meaning: "Flowers woven for a victory celebration that never happened",
        tags: ["garland", "flowers", "celebration"],
      },
      {
        username: "echoing.solitude",
        meaning: "Walking vast empty hallways where your breath is the only sound",
        tags: ["hallways", "solitude", "echoing"],
      },
      {
        username: "haunted.inkwell",
        meaning: "Ink that seems to write tragedies regardless of intentions",
        tags: ["inkwell", "tragedy", "ink"],
      },
      {
        username: "weeping.prose.co",
        meaning: "Sentences structured like teardrops sliding down a face",
        tags: ["prose", "sentences", "teardrops"],
      },
      {
        username: "fading.cadence",
        meaning: "The closing notes of a symphony before the auditorium empties",
        tags: ["cadence", "symphony", "auditorium"],
      },
      {
        username: "poet.of.the.void",
        meaning: "Staring into the empty abyss and dictating what is observed",
        tags: ["abyss", "void", "poet"],
      },
      {
        username: "melancholy.ode",
        meaning: "A serious, lyrical poem praising the depth of sorrow",
        tags: ["ode", "sorrow", "lyrical"],
      },
      {
        username: "dusty.folio.pages",
        meaning: "Ancient books of sad tales untouched by human hands for years",
        tags: ["folio", "books", "dusty"],
      },
      {
        username: "silent.orchestra",
        meaning: "Musicians holding bows above strings without making a sound",
        tags: ["orchestra", "bows", "silent"],
      },
      {
        username: "autumn.soliloquy",
        meaning: "Speaking to falling leaves about the cruelty of seasons",
        tags: ["soliloquy", "leaves", "autumn"],
      },
      {
        username: "wilted.hymns",
        meaning: "Spiritual songs that lost their joy and turned to mournful chants",
        tags: ["hymns", "chants", "mournful"],
      },
      {
        username: "echoes.of.petals",
        meaning: "Remembering when the branch was heavy with spring flowers",
        tags: ["petals", "spring", "branch"],
      },
      {
        username: "sad.little.verse",
        meaning: "A short couplet that summarizes an entire lifetime of ache",
        tags: ["verse", "couplet", "ache"],
      },
      {
        username: "tragic.reverie",
        meaning: "Daydreams that always culminate in departures and tears",
        tags: ["tragic", "reverie", "tears"],
      },
      {
        username: "ink.and.sorrow",
        meaning: "A bottle of black ink mixed with salty tears on blotting paper",
        tags: ["ink", "paper", "blotting"],
      },
      {
        username: "poetic.lament",
        meaning: "A formal expression of grief mourning a lost kingdom of joy",
        tags: ["lament", "kingdom", "formal"],
      },
      {
        username: "faded.scrolls.me",
        meaning: "Manuscripts documenting treaties of peace that failed to hold",
        tags: ["scrolls", "treaties", "manuscripts"],
      },
      {
        username: "withered.vines.ache",
        meaning: "Vines clinging to ruined brick facades after winter freeze",
        tags: ["vines", "brick", "freeze"],
      },
      {
        username: "elegiac.mind",
        meaning: "A mental state predisposed to mourn everything that passes",
        tags: ["elegiac", "mind", "mourn"],
      },
      {
        username: "whispering.prose",
        meaning: "Quiet sentences whispered into the dark before sleep comes",
        tags: ["whispering", "prose", "dark"],
      },
      {
        username: "echoes.of.unsaid.poetry",
        meaning: "Poems recited in minds that never reached the page.",
        tags: ["echoes", "unsaid", "poetry"],
      },
      {
        username: "sepia.sorrow.verses",
        meaning: "Writing rhyming stanzas in brown fountain pen ink.",
        tags: ["sepia", "sorrow", "fountain pen"],
      },
      {
        username: "solitary.sonnets.co",
        meaning: "Fourteen lines dedicated to quiet contemplation.",
        tags: ["sonnets", "solitary", "rhyme"],
      },
      {
        username: "stanza.of.my.tears",
        meaning: "Structuring crying moments into literary meter.",
        tags: ["stanza", "tears", "meter"],
      },
      {
        username: "wilted.rose.couplets",
        meaning: "Rhyming pairs describing decaying gardens.",
        tags: ["wilted rose", "couplets", "garden"],
      },
      {
        username: "quill.and.heartache",
        meaning: "Dipping feathered quills into sorrowful black ink.",
        tags: ["quill", "heartache", "black ink"],
      },
      {
        username: "poetic.melancholia.in",
        meaning: "Celebrating the artistic depth found in melancholy.",
        tags: ["melancholia", "artistic", "depth"],
      },
      {
        username: "rhymes.for.the.broken",
        meaning: "Verses crafted to bandage bleeding spirits.",
        tags: ["rhymes", "broken", "bandage"],
      },
      {
        username: "elegies.for.lost.days",
        meaning: "Formal funeral poems honoring lost youth and love.",
        tags: ["elegies", "lost days", "funeral"],
      },
      {
        username: "haiku.of.loneliness",
        meaning: "Seventeen syllables capturing infinite distance.",
        tags: ["haiku", "loneliness", "syllables"],
      },
      {
        username: "metaphors.for.pain",
        meaning: "Explaining sorrow as ocean depth or desert dryness.",
        tags: ["metaphors", "pain", "ocean"],
      },
      {
        username: "parchment.and.sighs",
        meaning: "Yellowed paper absorbing deep weary breaths.",
        tags: ["parchment", "sighs", "breath"],
      },
      {
        username: "lyrical.sadness.co",
        meaning: "Melodies that hurt beautifully like cello solos.",
        tags: ["lyrical", "sadness", "cello"],
      },
      {
        username: "poet.in.the.shadows",
        meaning: "Author writing in dimly lit corners of libraries.",
        tags: ["poet", "shadows", "library"],
      },
      {
        username: "rhyming.with.ruins",
        meaning: "Finding cadence in crumbling historical stones.",
        tags: ["rhyming", "ruins", "stones"],
      },
      {
        username: "ballad.of.the.alone",
        meaning: "Folk song recounting solitary journeys through snow.",
        tags: ["ballad", "alone", "folk"],
      },
      {
        username: "sonnets.to.the.void",
        meaning: "Addressing verses to an empty uncaring cosmos.",
        tags: ["sonnets", "void", "cosmos"],
      },
      {
        username: "verses.etched.in.glass",
        meaning: "Fragile poetry that shatters if touched roughly.",
        tags: ["verses", "glass", "fragile"],
      },
      {
        username: "melancholy.ode.hub",
        meaning: "Classic poetic odes dedicated to sorrow.",
        tags: ["melancholy", "ode", "classic"],
      },
      {
        username: "prose.of.unopened.eyes",
        meaning: "Describing nightmares that occur while waking.",
        tags: ["prose", "eyes", "waking"],
      },
      {
        username: "broken.stanza.diaries",
        meaning: "Irregular meter reflecting jagged emotional states.",
        tags: ["broken stanza", "meter", "emotion"],
      },
      {
        username: "inkstained.solitude",
        meaning: "Fingers covered in black ink from night writing.",
        tags: ["inkstained", "solitude", "writing"],
      },
      {
        username: "verses.from.the.crypt",
        meaning: "Poetry unearthed from old sorrowful memories.",
        tags: ["verses", "crypt", "memory"],
      },
      {
        username: "ghazal.of.separation",
        meaning: "Urdu poetic form honoring the agony of distance.",
        tags: ["ghazal", "separation", "distance"],
      },
      {
        username: "rhyming.with.rain",
        meaning: "Matching lyrical rhythm to raindrops on zinc roofs.",
        tags: ["rhyme", "rain", "rhythm"],
      },
      {
        username: "poetic.cemetery.x",
        meaning: "Resting place for abandoned metaphors.",
        tags: ["poetic", "cemetery", "metaphors"],
      },
      {
        username: "lament.of.the.willow",
        meaning: "The tree weeping poetry over silent streams.",
        tags: ["lament", "willow", "stream"],
      },
      {
        username: "solitary.verses.log",
        meaning: "Keeping track of daily sorrow in rhyming logs.",
        tags: ["solitary", "verses", "log"],
      },
      {
        username: "dante.in.the.dark",
        meaning: "Wandering through nine circles of private grief.",
        tags: ["dante", "dark", "inferno"],
      },
      {
        username: "poetic.heartbreak.co",
        meaning: "Transforming rejection into immortal literature.",
        tags: ["poetic", "literature", "immortal"],
      },
      {
        username: "tears.into.typography",
        meaning: "Setting crying episodes in beautiful serifs.",
        tags: ["tears", "typography", "serif"],
      },
      {
        username: "poetic.sorrow.vault",
        meaning: "Locker holding the rawest verses ever penned.",
        tags: ["sorrow", "vault", "verses"],
      },
      {
        username: "echoes.in.rhyme",
        meaning: "The ultimate rhyming poetic echo username.",
        tags: ["echoes", "rhyme", "definitive"],
      },
    ],
  },
  {
    id: "midnight-thoughts",
    label: "Nocturnal Midnight Thoughts",
    emoji: "🌙",
    description:
      "Late-night sad username for instagram handles for 3 AM overthinking and insomnia.",
    usernames: [
      {
        username: "midnight.sigh",
        meaning: "A heavy breath released into dark bedrooms while the city sleeps",
        tags: ["midnight", "sigh", "bedroom"],
      },
      {
        username: "three.am.echoes",
        meaning: "The terrifying quiet of early morning hours when regrets speak loud",
        tags: ["3am", "regrets", "echoes"],
      },
      {
        username: "insomnia.and.void",
        meaning: "Staring at ceiling cracks waiting for sleep that never arrives",
        tags: ["insomnia", "ceiling", "void"],
      },
      {
        username: "nocturnal.ached",
        meaning: "Physical and mental ache that intensifies when the sun sets",
        tags: ["nocturnal", "ache", "sunset"],
      },
      {
        username: "moonlit.overthinking",
        meaning: "Analyzing every word spoken six months ago under silver moonlight",
        tags: ["moonlight", "overthinking", "words"],
      },
      {
        username: "stars.dont.hear.me",
        meaning: "Looking up at distant galaxies that remain completely indifferent",
        tags: ["stars", "galaxies", "indifferent"],
      },
      {
        username: "shadows.on.my.wall",
        meaning: "Watching headlight shadows crawl across plaster in the dark",
        tags: ["shadows", "plaster", "headlights"],
      },
      {
        username: "midnight.whispers.co",
        meaning: "Voices of self-doubt creeping out from underneath closet doors",
        tags: ["whispers", "doubt", "closet"],
      },
      {
        username: "the.night.knows",
        meaning: "The dark room knows secrets you would never dare speak in daylight",
        tags: ["secrets", "night", "room"],
      },
      {
        username: "sleeping.in.sorrow",
        meaning: "Pulling comforters over your head to block out cold reality",
        tags: ["sorrow", "comforter", "sleep"],
      },
      {
        username: "darkness.and.static",
        meaning: "Lying in bed hearing only tinnitus and hum of refrigerators",
        tags: ["static", "darkness", "hum"],
      },
      {
        username: "midnight.crying.club",
        meaning: "A silent membership for people who weep into soft flannel",
        tags: ["flannel", "crying", "midnight"],
      },
      {
        username: "cold.pillow.cases",
        meaning: "Flipping over the pillow hoping the cool side offers relief",
        tags: ["pillow", "cold", "relief"],
      },
      {
        username: "two.am.thoughts.me",
        meaning: "Dangerous mental territories entered when everyone else dreams",
        tags: ["2am", "thoughts", "dreams"],
      },
      {
        username: "silent.bedroom.walls",
        meaning: "Four walls that have absorbed thousands of silent tears",
        tags: ["walls", "tears", "bedroom"],
      },
      {
        username: "night.shift.sorrow",
        meaning: "Working lonely hours when the rest of humanity is unconscious",
        tags: ["nightshift", "lonely", "hours"],
      },
      {
        username: "moonlit.melancholia",
        meaning: "Bathed in cold lunar luminescence while weeping softly",
        tags: ["moonlight", "lunar", "weeping"],
      },
      {
        username: "restless.in.the.dark",
        meaning: "Tossing and turning across bed sheets tangled with anxiety",
        tags: ["restless", "sheets", "anxiety"],
      },
      {
        username: "staring.at.ceilings",
        meaning: "Counting hairline cracks in drywall until alarms ring",
        tags: ["drywall", "ceiling", "alarm"],
      },
      {
        username: "lonely.lamplight",
        meaning: "A solitary 40-watt bulb burning in a dark apartment block",
        tags: ["lamplight", "bulb", "apartment"],
      },
      {
        username: "midnight.confessions.co",
        meaning: "Truths typed into Notes apps then immediately deleted",
        tags: ["notesapp", "confessions", "deleted"],
      },
      {
        username: "awake.while.they.sleep",
        meaning: "The heavy isolation of being the only waking person in town",
        tags: ["isolation", "waking", "town"],
      },
      {
        username: "screaming.in.silence",
        meaning: "A silent internal scream muffled by teeth biting blankets",
        tags: ["screaming", "blankets", "silent"],
      },
      {
        username: "ghosts.of.midnight",
        meaning: "Memories that take solid form the moment clocks strike twelve",
        tags: ["ghosts", "midnight", "clocks"],
      },
      {
        username: "darkness.takes.over",
        meaning: "The welcome retreat of blackness swallowing sensory overload",
        tags: ["darkness", "sensory", "blackness"],
      },
      {
        username: "midnight.reverie.hub",
        meaning: "Drifting into dark daydream scenarios where you disappear",
        tags: ["reverie", "disappear", "daydream"],
      },
      {
        username: "tangled.in.sheets",
        meaning: "Trapped in bed as if linen were ropes tying down ambition",
        tags: ["sheets", "linen", "trapped"],
      },
      {
        username: "nocturnal.ache.me",
        meaning: "When bone-deep tiredness meets an overactive, terrified brain",
        tags: ["tiredness", "brain", "ache"],
      },
      {
        username: "dim.screen.glow",
        meaning: "Phone light casting blue hues on wet cheeks at 3:45 AM",
        tags: ["phone", "screen", "blue"],
      },
      {
        username: "silent.night.tears",
        meaning: "Tears so quiet that sleeping roommates never notice a thing",
        tags: ["roommates", "quiet", "tears"],
      },
      {
        username: "cold.lunar.gaze",
        meaning: "The pale moon staring down like an unblinking, cold eye",
        tags: ["moon", "gaze", "lunar"],
      },
      {
        username: "unquiet.mind.era",
        meaning: "A head buzzing like broken neon transformers late at night",
        tags: ["buzzing", "neon", "unquiet"],
      },
      {
        username: "darkness.swallows.all",
        meaning: "Watching familiar bedroom shapes dissolve into absolute pitch",
        tags: ["pitch", "black", "dissolve"],
      },
      {
        username: "midnight.drifter.soul",
        meaning: "A soul wandering empty kitchen floors looking for water",
        tags: ["kitchen", "wander", "water"],
      },
      {
        username: "haunted.by.the.clock",
        meaning: "Watching red digital numbers advance toward morning duties",
        tags: ["clock", "digital", "morning"],
      },
      {
        username: "thoughts.in.the.dark",
        meaning: "Questions that have no answers multiplying in the shadows",
        tags: ["shadows", "questions", "answers"],
      },
      {
        username: "nighttime.meltdown",
        meaning: "Breaking down in private so you can perform tomorrow by 9 AM",
        tags: ["meltdown", "private", "performance"],
      },
      {
        username: "silent.stars.weep",
        meaning: "Imagining that twinkling stars are icy tears frozen in space",
        tags: ["stars", "icy", "frozen"],
      },
      {
        username: "solitary.in.the.dark",
        meaning: "Knowing that nobody on earth is thinking about you right now",
        tags: ["solitary", "earth", "dark"],
      },
      {
        username: "whispering.to.the.void",
        meaning: "Speaking hopes into room air knowing they drop like stones",
        tags: ["void", "air", "whisper"],
      },
      {
        username: "empty.midnight.roads",
        meaning: "Walking centerline street paint when no cars travel by",
        tags: ["centerline", "roads", "empty"],
      },
      {
        username: "insomniac.echoes",
        meaning: "Hearing phantom music and voices in the drone of fans",
        tags: ["fan", "drone", "insomniac"],
      },
      {
        username: "dark.bedroom.sanctuary",
        meaning: "The only place where you are allowed to drop the brave mask",
        tags: ["mask", "brave", "sanctuary"],
      },
      {
        username: "fading.in.the.night",
        meaning: "Wishing you could fade away like fog when dawn arrives",
        tags: ["fade", "fog", "dawn"],
      },
      {
        username: "restless.soul.ache",
        meaning: "A spirit that cannot find comfortable posture in this world",
        tags: ["spirit", "posture", "restless"],
      },
      {
        username: "moonlit.regrets.co",
        meaning: "Recalling every harsh sentence you wish you had never said",
        tags: ["regrets", "sentences", "moonlit"],
      },
      {
        username: "lonely.dawn.approaching",
        meaning: "The dread of morning birds singing while you haven't slept",
        tags: ["birds", "singing", "dread"],
      },
      {
        username: "midnight.fog.soul",
        meaning: "A mental state as opaque, damp, and chilly as coastal fog",
        tags: ["coastal", "fog", "opaque"],
      },
      {
        username: "dark.thoughts.prevail",
        meaning: "When exhaustion weakens defenses and darkness takes over",
        tags: ["defenses", "exhaustion", "dark"],
      },
      {
        username: "weeping.in.the.shadows",
        meaning: "Hiding face in knees until breathing returns to normal",
        tags: ["knees", "breathing", "shadows"],
      },
      {
        username: "silent.night.sighs",
        meaning: "Exhaling all air from chest and wishing morning was cancelled",
        tags: ["exhale", "chest", "morning"],
      },
      {
        username: "nocturnal.solitude.me",
        meaning: "The stark, brutal peace of total midnight abandonment",
        tags: ["abandonment", "peace", "nocturnal"],
      },
      {
        username: "3am.ceiling.stare",
        meaning: "Counting ceiling cracks while sleep refuses to arrive.",
        tags: ["3am", "ceiling", "insomnia"],
      },
      {
        username: "nocturnal.overthinker.x",
        meaning: "Replaying conversations from 5 years ago in bed.",
        tags: ["overthinker", "nocturnal", "regret"],
      },
      {
        username: "midnight.spiral.vault",
        meaning: "Locking away anxious spirals before they consume sleep.",
        tags: ["midnight", "spiral", "anxiety"],
      },
      {
        username: "insomnia.diaries.co",
        meaning: "Documenting the strange liminal hours of 4am.",
        tags: ["insomnia", "diaries", "liminal"],
      },
      {
        username: "sleep.is.a.stranger",
        meaning: "Forgetting what restful peaceful sleep feels like.",
        tags: ["sleep", "stranger", "tired"],
      },
      {
        username: "midnight.cigarette.sigh",
        meaning: "Blowing smoke out balcony windows at 2:30am.",
        tags: ["cigarette", "balcony", "sigh"],
      },
      {
        username: "overthinking.under.stars",
        meaning: "Feeling microscopically small beneath galaxies.",
        tags: ["overthinking", "stars", "existential"],
      },
      {
        username: "silent.house.at.night",
        meaning: "The strange creaking sounds of a quiet dark home.",
        tags: ["silent house", "creaking", "night"],
      },
      {
        username: "bedtime.existential.dread",
        meaning: "When the universe's vastness hits right before sleep.",
        tags: ["existential", "dread", "bedtime"],
      },
      {
        username: "screen.glow.in.the.dark",
        meaning: "Blue light illuminating tired heavy eyes.",
        tags: ["screen glow", "blue light", "eyes"],
      },
      {
        username: "headphones.and.3am.rain",
        meaning: "Listening to acoustic guitars while rain pours down.",
        tags: ["headphones", "3am", "acoustic"],
      },
      {
        username: "nocturne.anxiety.loop",
        meaning: "Thoughts trapped in repetitive worrying cycles.",
        tags: ["nocturne", "anxiety", "loop"],
      },
      {
        username: "wide.awake.with.ghosts",
        meaning: "Haunted by regrets when the city sleeps.",
        tags: ["wide awake", "ghosts", "regrets"],
      },
      {
        username: "midnight.tea.and.tears",
        meaning: "Brewing chamomile tea while wiping hot tears.",
        tags: ["tea", "tears", "chamomile"],
      },
      {
        username: "lost.in.the.witching.hour",
        meaning: "Roaming between 3am and 4am without direction.",
        tags: ["witching hour", "3am", "lost"],
      },
      {
        username: "nightlamp.confessions",
        meaning: "Small yellow lamp illuminating private diary entries.",
        tags: ["nightlamp", "confessions", "diary"],
      },
      {
        username: "clock.ticking.in.silence",
        meaning: "Every second echoing like a sledgehammer in quiet rooms.",
        tags: ["clock ticking", "silence", "time"],
      },
      {
        username: "midnight.wanderer.thoughts",
        meaning: "Thinking about where life went wrong on night walks.",
        tags: ["midnight", "wanderer", "regret"],
      },
      {
        username: "tired.soul.awake",
        meaning: "Body exhausted, mind racing at 100 miles per hour.",
        tags: ["tired soul", "racing mind", "exhaustion"],
      },
      {
        username: "3am.playlist.melancholy",
        meaning: "Slow sad songs saved specifically for late night.",
        tags: ["playlist", "melancholy", "music"],
      },
      {
        username: "staring.at.blank.walls",
        meaning: "Waiting for exhaustion to finally overpower thoughts.",
        tags: ["blank walls", "exhaustion", "waiting"],
      },
      {
        username: "the.quiet.after.everyone.leaves",
        meaning: "The deafening silence when the front door shuts.",
        tags: ["quiet", "leaves", "lonely"],
      },
      {
        username: "midnight.epiphany.ache",
        meaning: "Realizing hard truths when it's too late to fix them.",
        tags: ["epiphany", "ache", "too late"],
      },
      {
        username: "haunted.by.2am.memories",
        meaning: "Flashbacks of times you felt safe and loved.",
        tags: ["flashbacks", "memories", "safe"],
      },
      {
        username: "cold.linens.and.insomnia",
        meaning: "Tossing and turning across tangled cotton sheets.",
        tags: ["linens", "insomnia", "tangled"],
      },
      {
        username: "whispers.of.the.night.sky",
        meaning: "Asking the stars why things turned out this way.",
        tags: ["whispers", "night sky", "stars"],
      },
      {
        username: "overloaded.brain.at.dawn",
        meaning: "Sunrise arriving before you managed to fall asleep.",
        tags: ["dawn", "sunrise", "exhausted"],
      },
      {
        username: "midnight.notes.to.self",
        meaning: "Raw unfiltered voice memos recorded in pitch black.",
        tags: ["notes to self", "voice memos", "raw"],
      },
      {
        username: "solitary.nocturne.x",
        meaning: "Solitary existence magnified under moonlight.",
        tags: ["solitary", "nocturne", "moonlight"],
      },
      {
        username: "3am.tears.in.pillows",
        meaning: "Muffling crying sounds so roommates don't worry.",
        tags: ["tears", "pillows", "muffled"],
      },
      {
        username: "drifting.in.midnight.haze",
        meaning: "Mental fog hanging between consciousness and sleep.",
        tags: ["haze", "fog", "sleep"],
      },
      {
        username: "nocturnal.confessional.hub",
        meaning: "Safe haven for midnight overthinkers.",
        tags: ["nocturnal", "confessional", "haven"],
      },
      {
        username: "midnight.spiral.safe",
        meaning: "Surviving the 3am spiral and seeing morning light.",
        tags: ["spiral", "morning", "survival"],
      },
    ],
  },
  {
    id: "vulnerable-girls",
    label: "Soft Vulnerable Girls Handles",
    emoji: "🥀",
    description:
      "Tender, emotional sad username for instagram for girl handles with fragile floral and wistful aesthetics.",
    usernames: [
      {
        username: "teardrop.bloom",
        meaning: "A fragile flower whose petals are nourished by sorrow",
        tags: ["teardrop", "bloom", "girls"],
      },
      {
        username: "crying.in.pastels",
        meaning: "Dressed in soft blush pink while feeling entirely broken",
        tags: ["pastels", "crying", "blush"],
      },
      {
        username: "broken.porcelain.girl",
        meaning: "Delicate vintage porcelain cracked across the delicate cheek",
        tags: ["porcelain", "cracked", "vintage"],
      },
      {
        username: "sad.little.flower",
        meaning: "A flower growing beside highways breathing in heavy exhaust",
        tags: ["flower", "highway", "exhaust"],
      },
      {
        username: "fragile.fairy.tears",
        meaning: "Glistening drops shining like dew on gossamer wings",
        tags: ["fairy", "gossamer", "tears"],
      },
      {
        username: "wilted.baby.breath",
        meaning: "Tiny white bridal flowers turning brown and dry on stems",
        tags: ["babybreath", "bridal", "wilted"],
      },
      {
        username: "soft.bruised.soul",
        meaning: "A gentle girl who bruised easily because she loved deeply",
        tags: ["bruised", "loved", "gentle"],
      },
      {
        username: "crying.ballerina",
        meaning: "Dancing on blistered toes while tears drop onto satin slippers",
        tags: ["ballerina", "satin", "slippers"],
      },
      {
        username: "pale.pink.melancholy",
        meaning: "A soft pastel color palette draped over heavy grief",
        tags: ["pink", "pastel", "grief"],
      },
      {
        username: "doll.with.cracked.eyes",
        meaning: "A beloved toy whose glass eyes have been dulled by dust",
        tags: ["doll", "glass", "cracked"],
      },
      {
        username: "fading.soft.girl",
        meaning: "Slowly turning invisible in high school hallways and corners",
        tags: ["softgirl", "invisible", "hallways"],
      },
      {
        username: "angel.with.clipped.wings",
        meaning: "A heavenly spirit grounded by heavy earthly disappointments",
        tags: ["angel", "wings", "clipped"],
      },
      {
        username: "velvet.and.sorrow",
        meaning: "Luxurious soft fabric soaked in bitter cold tears",
        tags: ["velvet", "fabric", "sorrow"],
      },
      {
        username: "crying.in.the.rain.girl",
        meaning: "Walking home after school letting rain mask stream on cheeks",
        tags: ["school", "rain", "crying"],
      },
      {
        username: "fragile.ribbons.tied",
        meaning: "Silk ribbons tying together pieces that keep coming undone",
        tags: ["ribbons", "silk", "fragile"],
      },
      {
        username: "sad.cherry.blossom",
        meaning: "Petals falling before they had time to fully bloom in spring",
        tags: ["cherryblossom", "spring", "bloom"],
      },
      {
        username: "broken.butterfly.wing",
        meaning: "A colorful creature crawling because flying is no longer possible",
        tags: ["butterfly", "crawling", "wing"],
      },
      {
        username: "weeping.maiden",
        meaning: "Sitting by castle wells looking at ripples of lost promises",
        tags: ["maiden", "well", "ripples"],
      },
      {
        username: "soft.and.abandoned",
        meaning: "Left behind on shelves like a forgotten vintage doll",
        tags: ["abandoned", "vintage", "shelves"],
      },
      {
        username: "little.sad.princess",
        meaning: "A tiny crown slipping off tangled hair wet with tears",
        tags: ["princess", "crown", "tears"],
      },
      {
        username: "bruised.lavender",
        meaning: "Fragrant flowers crushed under heavy boots on stone paths",
        tags: ["lavender", "crushed", "boots"],
      },
      {
        username: "tears.on.my.sweater",
        meaning: "Oversized woolen sweater with wet sleeves from wiping eyes",
        tags: ["sweater", "woolen", "sleeves"],
      },
      {
        username: "fading.in.the.crowd",
        meaning: "Surrounded by smiling classmates while feeling utterly alone",
        tags: ["classmates", "crowd", "alone"],
      },
      {
        username: "fragile.locket.heart",
        meaning: "An antique locket holding a picture of someone who forgot her",
        tags: ["locket", "antique", "picture"],
      },
      {
        username: "wilted.rose.girl",
        meaning: "Thorns remain sharp even after all red petals have fallen",
        tags: ["rose", "thorns", "petals"],
      },
      {
        username: "soft.spoken.sorrow",
        meaning: "A voice so quiet people speak right over her pain",
        tags: ["quiet", "voice", "pain"],
      },
      {
        username: "crying.to.cassettes",
        meaning: "Listening to old mixed tapes made by someone who moved on",
        tags: ["tapes", "cassettes", "music"],
      },
      {
        username: "pale.and.pensive",
        meaning: "Sitting pale by window frames with a chin resting on hands",
        tags: ["pensive", "window", "pale"],
      },
      {
        username: "fragile.glass.wings",
        meaning: "Wings so brittle that a harsh wind could shatter them",
        tags: ["glass", "wings", "brittle"],
      },
      {
        username: "sad.girl.poetry.co",
        meaning: "Rhyming sorrow with tomorrow and crying onto pillow cases",
        tags: ["poetry", "pillow", "rhyme"],
      },
      {
        username: "withered.daisy.chain",
        meaning: "Crowns made from wild daisies turning yellow and brittle",
        tags: ["daisy", "yellow", "withered"],
      },
      {
        username: "soft.tears.falling",
        meaning: "Silent drops dripping off eyelashes onto cotton dresses",
        tags: ["eyelashes", "cotton", "dresses"],
      },
      {
        username: "bruised.peaches.vibe",
        meaning: "Sweet fruit with dark bruises beneath the soft fuzzy skin",
        tags: ["peaches", "bruised", "sweet"],
      },
      {
        username: "fading.ballerina.shoes",
        meaning: "Torn satin ribbons resting in forgotten gym bags",
        tags: ["ballerina", "ribbons", "torn"],
      },
      {
        username: "weeping.in.lace",
        meaning: "Antique white lace veil covering reddened, puffy eyes",
        tags: ["lace", "veil", "puffy"],
      },
      {
        username: "fragile.porcelain.doll",
        meaning: "Handled carefully because one drop will break her apart",
        tags: ["porcelain", "doll", "fragile"],
      },
      {
        username: "sad.little.swan",
        meaning: "Swimming alone in frozen ponds while the flock flew south",
        tags: ["swan", "frozen", "pond"],
      },
      {
        username: "crying.in.mirrors",
        meaning: "Staring into mirrors wondering why you weren't enough",
        tags: ["mirror", "enough", "crying"],
      },
      {
        username: "soft.sorrow.whispers",
        meaning: "Whispering confessions to plush animals at bedtime",
        tags: ["plush", "animals", "whispers"],
      },
      {
        username: "broken.music.melody",
        meaning: "Singing lullabies to yourself because no one is there to help",
        tags: ["lullaby", "singing", "alone"],
      },
      {
        username: "wilted.lily.petal",
        meaning: "White petals turning translucent and rotting on damp grass",
        tags: ["lily", "translucent", "grass"],
      },
      {
        username: "teardrop.on.satin",
        meaning: "A dark circle expanding on delicate satin bed sheets",
        tags: ["satin", "circle", "sheets"],
      },
      {
        username: "pale.angel.ache",
        meaning: "An angel who forgot how to return to the clouds above",
        tags: ["angel", "clouds", "lost"],
      },
      {
        username: "fragile.heart.girl",
        meaning: "Loving so hard that every single separation shatters her",
        tags: ["heart", "separation", "fragile"],
      },
      {
        username: "sad.eyes.pretty.smile",
        meaning: "Smiling for group photos while eyes reveal the devastation",
        tags: ["photos", "smile", "eyes"],
      },
      {
        username: "soft.lonely.maiden",
        meaning: "Sitting by the shoreline waiting for ships that sank years ago",
        tags: ["shoreline", "ships", "sank"],
      },
      {
        username: "bruised.and.beautiful",
        meaning: "Retaining aesthetic beauty even with wounds on the heart",
        tags: ["beautiful", "wounds", "heart"],
      },
      {
        username: "crying.in.the.shower.co",
        meaning: "Letting steaming water mask tears and sobs after hard days",
        tags: ["shower", "steam", "sobs"],
      },
      {
        username: "fading.sunflower.me",
        meaning: "A sunflower whose head dropped low when sunlight departed",
        tags: ["sunflower", "sunlight", "dropped"],
      },
      {
        username: "fragile.little.bird",
        meaning: "A robin with broken wing sheltered under hedge brambles",
        tags: ["robin", "wing", "hedge"],
      },
      {
        username: "wilted.and.wistful",
        meaning: "Looking back on youth with wistful sorrow and gentle tears",
        tags: ["wistful", "youth", "tears"],
      },
      {
        username: "soft.girl.requiem",
        meaning: "A quiet farewell to the cheerful girl you used to be",
        tags: ["requiem", "farewell", "cheerful"],
      },
      {
        username: "fragile.heart.she",
        meaning: "A heart made of delicate porcelain that feels deeply.",
        tags: ["fragile", "heart", "delicate"],
      },
      {
        username: "crying.in.pastel.hues",
        meaning: "Tears falling softly on soft pink and lavender blankets.",
        tags: ["crying", "pastel", "soft"],
      },
      {
        username: "broken.doll.aesthetic",
        meaning: "Honoring emotional fractures with gentle kindness.",
        tags: ["broken doll", "kindness", "gentle"],
      },
      {
        username: "soft.sobs.in.the.dark",
        meaning: "Quiet weeping muffled into stuffed animals.",
        tags: ["soft sobs", "dark", "gentle"],
      },
      {
        username: "sensitive.flower.girl",
        meaning: "Petals that bruise easily in rough environments.",
        tags: ["sensitive", "flower", "bruise"],
      },
      {
        username: "lonely.ballerina.x",
        meaning: "Dancing gracefully while tears fall on wooden floors.",
        tags: ["ballerina", "dance", "tears"],
      },
      {
        username: "bruised.butterfly.wings",
        meaning: "Wings that were touched roughly but still try to flutter.",
        tags: ["butterfly", "bruised", "flutter"],
      },
      {
        username: "tender.hearted.tear",
        meaning: "Feeling other people's pain like it was personal.",
        tags: ["tender hearted", "empathy", "pain"],
      },
      {
        username: "wilted.daisy.she",
        meaning: "A sunny cheerful blossom that ran out of water.",
        tags: ["wilted", "daisy", "exhausted"],
      },
      {
        username: "glass.girl.shattered",
        meaning: "Transparent honest soul that was dropped carelessly.",
        tags: ["glass girl", "shattered", "honest"],
      },
      {
        username: "sad.fairy.tales.log",
        meaning: "Princess stories where the ending wasn't happy.",
        tags: ["fairy tales", "sad", "unhappy"],
      },
      {
        username: "softly.broken.inside",
        meaning: "Smiling at school while falling apart internally.",
        tags: ["softly broken", "smile", "internal"],
      },
      {
        username: "weeping.willow.girl",
        meaning: "Branches bowed down in beautiful gentle grief.",
        tags: ["weeping willow", "grief", "gentle"],
      },
      {
        username: "delicate.scars.she",
        meaning: "Emotional marks left by words that stung too deep.",
        tags: ["delicate", "scars", "words"],
      },
      {
        username: "lonely.princess.room",
        meaning: "Sitting alone in a tower waiting for someone to care.",
        tags: ["princess", "tower", "alone"],
      },
      {
        username: "crying.mascara.lines",
        meaning: "Black streaks running down cheeks after breakdowns.",
        tags: ["mascara", "tears", "breakdown"],
      },
      {
        username: "paper.wings.in.rain",
        meaning: "Fragile wings dissolving in cold autumn showers.",
        tags: ["paper wings", "rain", "fragile"],
      },
      {
        username: "quiet.girl.sobbing",
        meaning: "Hiding in bathroom stalls so nobody sees vulnerability.",
        tags: ["quiet girl", "bathroom", "vulnerable"],
      },
      {
        username: "tender.soul.aching",
        meaning: "A heart that loves too much in an uncaring world.",
        tags: ["tender soul", "aching", "love"],
      },
      {
        username: "unloved.little.bird",
        meaning: "A small sparrow pushed out of the nest too early.",
        tags: ["little bird", "unloved", "nest"],
      },
      {
        username: "bruised.peach.sweetness",
        meaning: "Sweet gentle heart that carries heavy bruises.",
        tags: ["bruised peach", "sweet", "gentle"],
      },
      {
        username: "teardrop.on.porcelain",
        meaning: "Clear water drop glistening on pale cheeks.",
        tags: ["teardrop", "porcelain", "cheeks"],
      },
      {
        username: "vulnerable.girl.diaries",
        meaning: "Raw honest chronicles of emotional sensitivity.",
        tags: ["vulnerable", "diaries", "sensitive"],
      },
      {
        username: "soft.cries.in.pillows",
        meaning: "Buried face muffling the ache of abandonment.",
        tags: ["soft cries", "pillows", "abandoned"],
      },
      {
        username: "fragile.spirit.aching",
        meaning: "Needing gentle hands in a harsh abrasive world.",
        tags: ["fragile spirit", "gentle", "harsh"],
      },
      {
        username: "sad.little.ballerina",
        meaning: "Music box dancer winding down in slow motion.",
        tags: ["music box", "ballerina", "slow"],
      },
      {
        username: "shattered.sweetheart",
        meaning: "A kind girl whose generosity was taken for granted.",
        tags: ["sweetheart", "shattered", "generous"],
      },
      {
        username: "gentle.grief.she",
        meaning: "Grieving quietly without demanding public attention.",
        tags: ["gentle grief", "quiet", "dignity"],
      },
      {
        username: "soft.sadness.notes",
        meaning: "Gentle journal entries written in pink ballpoint ink.",
        tags: ["soft sadness", "journal", "pink ink"],
      },
      {
        username: "unseen.tears.flowing",
        meaning: "Rivers cried in darkness where nobody looks.",
        tags: ["unseen tears", "rivers", "darkness"],
      },
      {
        username: "bruised.soul.safe",
        meaning: "A sanctuary where sensitive girls can rest.",
        tags: ["bruised soul", "safe", "sanctuary"],
      },
      {
        username: "fragile.beauty.weeps",
        meaning: "Breathtaking beauty framed by sorrowful eyes.",
        tags: ["fragile beauty", "weeps", "eyes"],
      },
      {
        username: "vulnerable.and.real",
        meaning: "The ultimate honest vulnerable girl username.",
        tags: ["vulnerable", "real", "honest"],
      },
    ],
  },
  {
    id: "short-monochrome",
    label: "Short Monochrome Expressions",
    emoji: "🖤",
    description:
      "Minimalist, punchy sad username for instagram handles in clean lowercase aesthetic.",
    usernames: [
      {
        username: "broken.sky",
        meaning: "A vast mental sky fractured by deep, quiet sadness",
        tags: ["sky", "broken", "minimal"],
      },
      {
        username: "hollow.echo",
        meaning: "An empty sound that bounces off bare walls indefinitely",
        tags: ["hollow", "echo", "walls"],
      },
      {
        username: "distant.fault",
        meaning: "A past regret that still feels like an open wound",
        tags: ["regret", "fault", "open"],
      },
      {
        username: "frosted.vein",
        meaning: "Cold emotion moving through quiet, numb intensity",
        tags: ["cold", "vein", "numb"],
      },
      {
        username: "embers.void",
        meaning: "Fading warmth in an ash-filled hollow fire pit",
        tags: ["embers", "void", "fire"],
      },
      {
        username: "shadowed.chord",
        meaning: "A dark piano chord held down on the pedal to drone",
        tags: ["chord", "piano", "drone"],
      },
      {
        username: "numb.heart",
        meaning: "Having cried so much that feelings have completely shut off",
        tags: ["numb", "shutoff", "feelings"],
      },
      {
        username: "bleak.soul",
        meaning: "A soul stripped of all color and decoration, standing bare",
        tags: ["bleak", "bare", "soul"],
      },
      {
        username: "lost.echo",
        meaning: "A voice shouting into canyons that returns no answer",
        tags: ["lost", "canyon", "echo"],
      },
      {
        username: "pure.ache",
        meaning: "Pain distilled down into its most potent, concentrated drop",
        tags: ["ache", "concentrated", "pure"],
      },
      {
        username: "cold.void",
        meaning: "An empty space where temperature never rises above freezing",
        tags: ["cold", "void", "freezing"],
      },
      {
        username: "dim.light",
        meaning: "A weak flashlight whose batteries are slowly giving out",
        tags: ["flashlight", "batteries", "dim"],
      },
      {
        username: "pale.ghost",
        meaning: "Moving through life like a transparent wraith unnoticed",
        tags: ["ghost", "wraith", "pale"],
      },
      {
        username: "hollow.ribs",
        meaning: "A ribcage that echoes like an empty wooden barrel",
        tags: ["ribs", "barrel", "hollow"],
      },
      {
        username: "dead.stars",
        meaning: "Light traveling across light years from an exploded sun",
        tags: ["stars", "exploded", "light"],
      },
      {
        username: "faded.gray",
        meaning: "Color saturation turned down to absolute zero everywhere",
        tags: ["gray", "saturation", "zero"],
      },
      {
        username: "dark.well",
        meaning: "Looking down into a stone well that has no bottom or water",
        tags: ["well", "stone", "dark"],
      },
      {
        username: "silent.wound",
        meaning: "An injury that makes no noise while sapping daily strength",
        tags: ["wound", "silent", "strength"],
      },
      {
        username: "cold.stone",
        meaning: "A granite step worn smooth by feet of people who moved on",
        tags: ["granite", "stone", "cold"],
      },
      {
        username: "lost.cause",
        meaning: "Accepting that things will never be restored to original state",
        tags: ["cause", "lost", "restored"],
      },
      {
        username: "numb.pulse",
        meaning: "A heartbeat that registers on monitors but feels robotic",
        tags: ["pulse", "robotic", "heartbeat"],
      },
      {
        username: "empty.room",
        meaning: "Floorboards with square dust marks where furniture used to sit",
        tags: ["dust", "furniture", "room"],
      },
      {
        username: "fading.fast",
        meaning: "Slipping away from conversations and social circles quietly",
        tags: ["fast", "fading", "circles"],
      },
      {
        username: "ashen.dust",
        meaning: "What remains after the fire has consumed all photographs",
        tags: ["ash", "dust", "fire"],
      },
      {
        username: "cold.tears",
        meaning: "Tears that chill the face rather than bringing emotional warmth",
        tags: ["tears", "chill", "cold"],
      },
      {
        username: "dark.water",
        meaning: "Ocean surface at midnight with unseen depths below",
        tags: ["ocean", "depths", "water"],
      },
      {
        username: "hollow.vow",
        meaning: "Words carved in wood that termites ate from inside out",
        tags: ["vow", "termites", "hollow"],
      },
      {
        username: "broken.latch",
        meaning: "A door that can never be locked to keep sadness outside",
        tags: ["latch", "door", "broken"],
      },
      {
        username: "bleak.dawn",
        meaning: "The sun rising behind heavy gray clouds with no warmth",
        tags: ["dawn", "bleak", "clouds"],
      },
      {
        username: "fading.spark",
        meaning: "The final red glimmer on a piece of burnt charcoal",
        tags: ["spark", "charcoal", "fading"],
      },
      {
        username: "pure.sorrow",
        meaning: "Sorrow that needs no explanation or theatrical display",
        tags: ["sorrow", "pure", "display"],
      },
      {
        username: "cold.veins",
        meaning: "Blood running cold like melted glacier water",
        tags: ["glacier", "veins", "cold"],
      },
      {
        username: "lost.soul.hub",
        meaning: "The central gathering point for spirits without destination",
        tags: ["lost", "soul", "hub"],
      },
      {
        username: "dim.shadow",
        meaning: "A shadow that blends into surrounding murky darkness",
        tags: ["shadow", "murky", "dim"],
      },
      {
        username: "silent.ache",
        meaning: "Suffering without moaning or letting tears hit the floor",
        tags: ["ache", "silent", "suffering"],
      },
      {
        username: "numb.gaze",
        meaning: "Staring blankly ahead with zero emotional engagement",
        tags: ["blank", "gaze", "numb"],
      },
      {
        username: "empty.vase",
        meaning: "Glass vessel on tables where flowers died a month ago",
        tags: ["vase", "flowers", "dead"],
      },
      {
        username: "dead.leaves",
        meaning: "Crisp brown oak leaves crushed under boots into dust",
        tags: ["leaves", "crushed", "dust"],
      },
      {
        username: "pale.dusk",
        meaning: "The brief colorless transition between gray day and pitch night",
        tags: ["dusk", "pale", "pitch"],
      },
      {
        username: "hollow.mind",
        meaning: "A brain completely drained of creativity, joy, and spark",
        tags: ["mind", "drained", "hollow"],
      },
      {
        username: "broken.reed",
        meaning: "A river reed snapped in half by ruthless winter currents",
        tags: ["reed", "river", "snapped"],
      },
      {
        username: "cold.flame",
        meaning: "A flame that burns with blue light but produces zero heat",
        tags: ["flame", "cold", "blue"],
      },
      {
        username: "lost.in.gray",
        meaning: "Blended into neutral fog until identity vanishes",
        tags: ["fog", "gray", "identity"],
      },
      {
        username: "bleak.sky",
        meaning: "A vast ceiling of overcast slate clouds pressing down",
        tags: ["sky", "slate", "bleak"],
      },
      {
        username: "dark.roots",
        meaning: "Roots tangled in dry underground clay unable to find water",
        tags: ["roots", "clay", "dark"],
      },
      {
        username: "faded.note",
        meaning: "A scribbled reminder on yellow sticky paper losing adhesive",
        tags: ["note", "adhesive", "faded"],
      },
      {
        username: "pure.numb",
        meaning: "A state of total emotional anesthesia and detachment",
        tags: ["anesthesia", "detachment", "numb"],
      },
      {
        username: "cold.ash",
        meaning: "Fire pit remnants washed away by icy November rain",
        tags: ["ash", "november", "icy"],
      },
      {
        username: "silent.fog",
        meaning: "Mist creeping into towns like a silent cold blanket",
        tags: ["fog", "blanket", "silent"],
      },
      {
        username: "dim.echo",
        meaning: "A weak reverberation dying against thick acoustic foam",
        tags: ["echo", "reverberation", "dim"],
      },
      {
        username: "lost.dream",
        meaning: "A vision once cherished now impossible to even remember",
        tags: ["dream", "lost", "cherished"],
      },
      {
        username: "numb.core",
        meaning: "The center of your emotional existence turned to dry pumice",
        tags: ["pumice", "core", "numb"],
      },
      {
        username: "sad.raw",
        meaning: "Sorrow in its most unvarnished, direct state.",
        tags: ["sad", "raw", "short"],
      },
      {
        username: "cry.zero",
        meaning: "Tears run dry until numbness takes over.",
        tags: ["cry", "zero", "numb"],
      },
      {
        username: "pain.hq",
        meaning: "Headquarters for processing emotional trauma.",
        tags: ["pain", "hq", "trauma"],
      },
      {
        username: "grief.zed",
        meaning: "The final exhaustion at the end of mourning.",
        tags: ["grief", "zed", "mourning"],
      },
      {
        username: "lost.core",
        meaning: "The dense inner center of feeling aimless.",
        tags: ["lost", "core", "aimless"],
      },
      {
        username: "ache.raw",
        meaning: "A dull throb in the chest that never leaves.",
        tags: ["ache", "raw", "chest"],
      },
      {
        username: "dark.tear",
        meaning: "Black tear falling under mascara shadows.",
        tags: ["dark", "tear", "noir"],
      },
      {
        username: "hollow.zed",
        meaning: "Emptiness stretching to the absolute final point.",
        tags: ["hollow", "zed", "empty"],
      },
      {
        username: "grey.rain",
        meaning: "Monochrome drizzle matching grey thoughts.",
        tags: ["grey", "rain", "drizzle"],
      },
      {
        username: "mute.grief",
        meaning: "Sorrow so profound that words completely fail.",
        tags: ["mute", "grief", "speechless"],
      },
      {
        username: "void.sob",
        meaning: "Sobbing into an empty room that offers no comfort.",
        tags: ["void", "sob", "empty"],
      },
      {
        username: "numb.mode",
        meaning: "Operating in shock where feeling is disconnected.",
        tags: ["numb", "mode", "shock"],
      },
      {
        username: "tear.drop.x",
        meaning: "Single water droplet falling from chin to floor.",
        tags: ["tear", "drop", "water"],
      },
      {
        username: "grim.pain",
        meaning: "Serious enduring pain faced without whining.",
        tags: ["grim", "pain", "stoic"],
      },
      {
        username: "lone.sigh",
        meaning: "A heavy breath released into cold air.",
        tags: ["lone", "sigh", "breath"],
      },
      {
        username: "fade.dark",
        meaning: "Slowly fading into the background shadows.",
        tags: ["fade", "dark", "shadows"],
      },
      {
        username: "dead.rose",
        meaning: "Dried brittle petals crumbling to brown dust.",
        tags: ["dead rose", "brittle", "dust"],
      },
      {
        username: "null.ache",
        meaning: "An ache that can't be explained by doctors.",
        tags: ["null", "ache", "inexplicable"],
      },
      {
        username: "grey.veil",
        meaning: "Viewing life through a veil of chronic depression.",
        tags: ["grey veil", "depression", "view"],
      },
      {
        username: "hollow.drft",
        meaning: "Drifting like dry autumn leaves across streets.",
        tags: ["hollow", "drft", "leaves"],
      },
      {
        username: "dim.light.x",
        meaning: "Flickering candle about to extinguish.",
        tags: ["dim light", "candle", "flicker"],
      },
      {
        username: "gone.core",
        meaning: "Realizing part of your soul left with them.",
        tags: ["gone", "core", "loss"],
      },
      {
        username: "cold.numb",
        meaning: "Freezing emotional state protecting the heart.",
        tags: ["cold", "numb", "protection"],
      },
      {
        username: "dark.echo.x",
        meaning: "Reverberation of a slammed door in an empty hall.",
        tags: ["dark", "echo", "door"],
      },
      {
        username: "mute.pain",
        meaning: "Quiet suffering endured in silence.",
        tags: ["mute", "pain", "endure"],
      },
      {
        username: "void.tear",
        meaning: "Crying into the vacuum of space.",
        tags: ["void", "tear", "space"],
      },
      {
        username: "grey.core",
        meaning: "The slate center of unexpressed sadness.",
        tags: ["grey", "core", "slate"],
      },
      {
        username: "fade.away.x",
        meaning: "Wishing to vanish without disturbing anyone.",
        tags: ["fade away", "vanish", "quiet"],
      },
      {
        username: "lone.tear",
        meaning: "Single drop traced along the cheekbone.",
        tags: ["lone tear", "cheek", "single"],
      },
      {
        username: "grim.veil",
        meaning: "Serious mourning veil worn over downcast eyes.",
        tags: ["grim", "veil", "mourning"],
      },
      {
        username: "sad.drft.in",
        meaning: "The ultimate minimalist monochrome sad handle.",
        tags: ["sad", "drft", "minimalist"],
      },
    ],
  },
];

export const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: "purple" as AccentColor,
  items: cat.usernames.map((item, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageMetadata = {
  title: "300+ Sad Username for Instagram (2026) – Poetic & Moody Handles",
  description:
    "Discover 300+ sad username for Instagram ideas. Copy poetic, melancholy, heartbreak & sad username for Instagram for girl handles in 1 click.",
  canonical: "https://www.biosstyle.com/usernames/sad-instagram-usernames",
  keywords: [
    "sad instagram usernames",
    "sad username for instagram",
    "instagram username ideas",
    "best instagram handles 2026",
  ],
};

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "508+ Handles · Updated 2026",
    titlePrimary: "Sad Username for Instagram",
    titleSecondary: "Poetic, Rainy & Moody Handles",
    subheading:
      "Express genuine vulnerability and emotional depth with 300+ soulful sad username for Instagram presets for rainy days, poetry, and quiet reflection.",
    stats: [
      { value: "508+", label: "Moody Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "🌧️",
      title: "Channel Rainy Weather Nostalgia",
      text: "Pairings like velvet.rain and petrichor.ache evoke cozy, contemplative afternoons watching drops on glass.",
    },
    {
      icon: "💔",
      title: "Express Unspoken Emotional Honesty",
      text: "Handles reflecting quiet closures and unsent letters provide authentic outlets for real feelings.",
    },
    {
      icon: "🥀",
      title: "Borrow from Classical Literary Elegies",
      text: "Poetic words like elegies, nocturne, and wilting florals create haunting artistic beauty.",
    },
    {
      icon: "🌙",
      title: "Capture 3 AM Midnight Contemplation",
      text: "Nocturnal phrases resonate deeply with creative night-owls and thoughtful introspective minds.",
    },
  ],

  faqs: [
    {
      question: "How do I choose the best sad instagram usernames?",
      answer:
        "Pick a handle that resonates with your personal energy and aesthetic. Tap any username card in our collection to copy it instantly and test it inside Instagram.",
    },
    {
      question: "Are these usernames available on Instagram?",
      answer:
        "With millions of active accounts, common single words may be claimed. If your favorite handle is taken, try adding a clean prefix or suffix like '.', '_', 'i', 'the', or 'official' without using random numbers.",
    },
    {
      question: "Can I use special symbols or spaces in Instagram usernames?",
      answer:
        "Instagram only permits letters, numbers, periods (.), and underscores (_). Special Unicode fancy fonts are ideal for your Profile Name field (Display Name), which supports stylized typography.",
    },
    {
      question: "How often should I change my Instagram username?",
      answer:
        "It is best to maintain a consistent handle to build recognition with your followers and search algorithm. Instagram lets you revert to your old username within 14 days if you change your mind.",
    },
    {
      question: "How do I check if a username is taken without losing my current one?",
      answer:
        "Open Instagram Settings > Accounts Center > Profiles > Username, type your desired handle, and Instagram will immediately display a green checkmark if it is free before you click Save.",
    },
  ],

  relatedPages: [
    {
      href: "/usernames/instagram-username-for-girls",
      title: "Instagram Names for Girls",
      emoji: "🌸",
      description: "Aesthetic, cute & classy handles for girls",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Instagram Names for Boys",
      emoji: "🌙",
      description: "Attitude, sigma & cool handles for boys",
    },
    {
      href: "/usernames/attitude-instagram-usernames",
      title: "Attitude Instagram Usernames",
      emoji: "🔥",
      description: "Savage, dominant & fearless handles",
    },
    {
      href: "/usernames/aesthetic-instagram-usernames",
      title: "Aesthetic Instagram Usernames",
      emoji: "✨",
      description: "Soft, poetic & moody username ideas",
    },
    {
      href: "/usernames/unique-instagram-usernames",
      title: "Unique Instagram Usernames",
      emoji: "🌟",
      description: "Rare untranslatable words & creative handles",
    },
  ],

  seoIntro: {
    title: "300+ Sad Username for Instagram (2026) – Poetic & Moody Handles",
    paragraphs: [
      "True beauty often resides in our ability to honor emotional vulnerability and bittersweet nostalgia. Selecting a thoughtful sad username for instagram offers a safe sanctuary for creative expression, poetic prose, and raw honesty.",
      "Explore our collection of evocative sad instagram usernames, including gentle sad username for instagram for girl handles, midnight rain acoustics, and quiet introspective phrases ready to paste.",
    ],
  },
  contentType: "username",
  accentColor: "purple" as AccentColor,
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
    name: pageMetadata.title,
    numberOfItems: categories.reduce((sum, c) => sum + c.items.length, 0),
    itemListElement: categories
      .flatMap((c) => c.items)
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
  mainEntity: pageData.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
