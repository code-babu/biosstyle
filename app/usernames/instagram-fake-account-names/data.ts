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
    id: "ghost-stealth",
    label: "Stalker-Proof & Ghost Alts",
    emoji: "👻",
    description:
      "Completely anonymous, untraceable, and silent watcher handles designed for stealth browsing and zero footprint on Instagram.",
    usernames: [
      {
        username: "ghost.protocol.x",
        meaning: "Zero digital trail with high-tech stealth protocol.",
        tags: ["ghost", "stealth", "anonymous"],
      },
      {
        username: "stealth.frequency",
        meaning: "Operating on an untraceable silent radio wave.",
        tags: ["stealth", "frequency", "secret"],
      },
      {
        username: "cipher_nobody",
        meaning: "Encrypted identity with zero personal references.",
        tags: ["cipher", "nobody", "anonymous"],
      },
      {
        username: "incognito.observer",
        meaning: "Quiet watcher viewing feeds without leaving footsteps.",
        tags: ["incognito", "observer", "stealth"],
      },
      {
        username: "zero.footprint",
        meaning: "Leaves absolutely no trace across comments or likes.",
        tags: ["zero footprint", "ghost", "stalker-proof"],
      },
      {
        username: "specter_mode",
        meaning: "Apparition-like presence that vanishes at will.",
        tags: ["specter", "ghost", "mystery"],
      },
      {
        username: "phantom.orbit",
        meaning: "Circling quietly on the periphery of social feeds.",
        tags: ["phantom", "orbit", "alt"],
      },
      {
        username: "whisper_signal",
        meaning: "Subtle communication below standard detection.",
        tags: ["whisper", "signal", "covert"],
      },
      {
        username: "shadow_viewer",
        meaning: "Observing stories and posts from the darkness.",
        tags: ["shadow", "viewer", "anonymous"],
      },
      {
        username: "untracked.user",
        meaning: "System-style anonymous handle indicating clean privacy.",
        tags: ["untracked", "clean", "minimal"],
      },
      {
        username: "null.entity",
        meaning: "Database term for non-existent or blank user presence.",
        tags: ["null", "entity", "tech"],
      },
      {
        username: "anonymous.lens",
        meaning: "Looking through a camera lens without showing your face.",
        tags: ["anonymous", "lens", "camera"],
      },
      {
        username: "obscura.pulse",
        meaning: "Camera obscura dark room reference with secret heartbeat.",
        tags: ["obscura", "pulse", "dark"],
      },
      {
        username: "silent.visitor",
        meaning: "Browsing quietly without engaging or alerting mutuals.",
        tags: ["silent", "visitor", "lurker"],
      },
      {
        username: "radar_evader",
        meaning: "Flying completely below friends and acquaintances radars.",
        tags: ["radar", "evader", "stealth"],
      },
      {
        username: "glitch_presence",
        meaning: "Appearing and disappearing like a digital visual artifact.",
        tags: ["glitch", "presence", "cyber"],
      },
      {
        username: "mask.protocol",
        meaning: "Formal security barrier concealing true identity.",
        tags: ["mask", "protocol", "security"],
      },
      {
        username: "void.observer",
        meaning: "Watching from an empty aesthetic digital void.",
        tags: ["void", "observer", "space"],
      },
      {
        username: "unseen_signal",
        meaning: "Radio wave that transmits without showing origin.",
        tags: ["unseen", "signal", "radio"],
      },
      {
        username: "lost.frequency",
        meaning: "An unclaimed radio signal wandering the digital ether.",
        tags: ["lost", "frequency", "ambient"],
      },
      {
        username: "hidden.frequency",
        meaning: "Tuned into secret wavelengths away from main profiles.",
        tags: ["hidden", "frequency", "alt"],
      },
      {
        username: "covert.watcher",
        meaning: "Watching stories and highlights with tactical stealth.",
        tags: ["covert", "watcher", "lurker"],
      },
      {
        username: "stealth.vibe",
        meaning: "Relaxed energy kept completely away from daily contacts.",
        tags: ["stealth", "vibe", "chill"],
      },
      {
        username: "phantom_trace",
        meaning: "A subtle footprint left by a ghost account.",
        tags: ["phantom", "trace", "secret"],
      },
      {
        username: "zero.signal.x",
        meaning: "Dead silence across notifications and search feeds.",
        tags: ["zero signal", "minimal", "stealth"],
      },
      {
        username: "cipher.ghost",
        meaning: "Double encrypted mystery handle with phantom aura.",
        tags: ["cipher", "ghost", "untraceable"],
      },
      {
        username: "specter.archive",
        meaning: "Quiet vault holding saved posts without public exposure.",
        tags: ["specter", "archive", "private"],
      },
      {
        username: "radar.blind",
        meaning: "Completely undetected by common social algorithms.",
        tags: ["radar blind", "stealth", "ghost"],
      },
      {
        username: "hollow.echo.x",
        meaning: "A mysterious whisper in an empty auditorium.",
        tags: ["hollow", "echo", "dark"],
      },
      {
        username: "cloaked.entity",
        meaning: "Wrapped in a digital invisibility cloak.",
        tags: ["cloaked", "entity", "anonymous"],
      },
      {
        username: "umbra.wanderer",
        meaning: "Umbra means the darkest part of a shadow.",
        tags: ["umbra", "shadow", "wanderer"],
      },
      {
        username: "stealth.monarch",
        meaning: "Ruler of private browsing with untouchable dignity.",
        tags: ["stealth", "monarch", "quiet"],
      },
      {
        username: "covert.nomad",
        meaning: "Traveling across Instagram explore without a fixed identity.",
        tags: ["covert", "nomad", "lurker"],
      },
      {
        username: "void.stranger",
        meaning: "An unfamiliar account wandering peaceful feeds.",
        tags: ["void", "stranger", "quiet"],
      },
      {
        username: "invisible.nomad",
        meaning: "Roaming profiles without ever being identified.",
        tags: ["invisible", "nomad", "secret"],
      },
      {
        username: "blindspot.x",
        meaning: "Located right where nobody thinks to look.",
        tags: ["blindspot", "secret", "alt"],
      },
      {
        username: "silent.footsteps",
        meaning: "Walking through public profiles like falling snow.",
        tags: ["silent", "footsteps", "quiet"],
      },
      {
        username: "phantom.glitch",
        meaning: "A ghost account appearing as a minor digital glitch.",
        tags: ["phantom", "glitch", "tech"],
      },
      {
        username: "covert.archive",
        meaning: "A personal collection of saved reels and photos.",
        tags: ["covert", "archive", "storage"],
      },
      {
        username: "shadow.stranger",
        meaning: "A friendly stranger resting in the background.",
        tags: ["shadow", "stranger", "neutral"],
      },
      {
        username: "cipher.lens",
        meaning: "Seeing the world through private coded vision.",
        tags: ["cipher", "lens", "visual"],
      },
      {
        username: "incognito.aura",
        meaning: "An energetic presence that stays hidden in plain sight.",
        tags: ["incognito", "aura", "mysterious"],
      },
      {
        username: "specter_vault",
        meaning: "Secret locker for bookmarked memories and aesthetic inspiration.",
        tags: ["specter", "vault", "burner"],
      },
      {
        username: "whispering.void",
        meaning: "Gentle, non-intrusive handle for quiet lurkers.",
        tags: ["whispering", "void", "calm"],
      },
      {
        username: "ghostly.stranger",
        meaning: "Unassuming handle that keeps people guessing.",
        tags: ["ghostly", "stranger", "casual"],
      },
      {
        username: "stealth.operator",
        meaning: "Efficient, tactical handle for monitoring trends.",
        tags: ["stealth", "operator", "tactical"],
      },
      {
        username: "unnamed.drifter",
        meaning: "Drifting between creative accounts with no agenda.",
        tags: ["unnamed", "drifter", "artistic"],
      },
      {
        username: "umbra.watcher",
        meaning: "Quietly standing in the darkest corner of the room.",
        tags: ["umbra", "watcher", "lurker"],
      },
      {
        username: "masked.wanderer",
        meaning: "Traveling digital corridors with a creative mask.",
        tags: ["masked", "wanderer", "privacy"],
      },
      {
        username: "null.signal.box",
        meaning: "Empty mailbox that sends no notifications.",
        tags: ["null", "signal", "offline"],
      },
      {
        username: "silent.spectator",
        meaning: "Enjoys observing art and memes without performing.",
        tags: ["silent", "spectator", "passive"],
      },
      {
        username: "phantom.whisper",
        meaning: "Soft presence that leaves no comment trail.",
        tags: ["phantom", "whisper", "peaceful"],
      },
      {
        username: "offline.nomad",
        meaning: "Online technically, but emotionally completely offline.",
        tags: ["offline", "nomad", "peace"],
      },
      {
        username: "covert.observer.x",
        meaning: "Clean stealth observer with contemporary suffix.",
        tags: ["covert", "observer", "modern"],
      },
      {
        username: "hollow.voyager",
        meaning: "Floating through cyberspace without baggage.",
        tags: ["hollow", "voyager", "minimal"],
      },
      {
        username: "shadow.entity.0",
        meaning: "Base level shadow user that blends into the background.",
        tags: ["shadow", "entity", "stealth"],
      },
      {
        username: "inconspicuous.me",
        meaning: "Designed deliberately not to attract any attention.",
        tags: ["inconspicuous", "subtle", "simple"],
      },
      {
        username: "untraceable.pulse",
        meaning: "Alive and active, but impossible to link to your real name.",
        tags: ["untraceable", "pulse", "privacy"],
      },
      {
        username: "covert.horizon",
        meaning: "A distant viewpoint away from main account drama.",
        tags: ["covert", "horizon", "calm"],
      },
      {
        username: "hidden.specter",
        meaning: "Ultimate ghost burner username for privacy lovers.",
        tags: ["hidden", "specter", "ghost"],
      },
      {
        username: "phantom.signal.zero",
        meaning: "A transmission with zero originating IP coordinates.",
        tags: ["phantom", "signal", "stealth"],
      },
      {
        username: "stealth.voyager.x",
        meaning: "Traveling cyber space in silent cloaked mode.",
        tags: ["stealth", "voyager", "privacy"],
      },
      {
        username: "unseen.spectator.co",
        meaning: "Quietly admiring art without dropping a like.",
        tags: ["unseen", "spectator", "lurker"],
      },
      {
        username: "radar.evasion.protocol",
        meaning: "Evading detection by friends and acquaintances.",
        tags: ["radar", "evasion", "privacy"],
      },
      {
        username: "covert.stranger.x",
        meaning: "An unrecognizable face passing through public feeds.",
        tags: ["covert", "stranger", "neutral"],
      },
      {
        username: "incognito.drifter",
        meaning: "Roaming Explore algorithms with zero tracking cookies.",
        tags: ["incognito", "drifter", "stealth"],
      },
      {
        username: "cipher.node.null",
        meaning: "Encrypted node leading to an empty digital mailbox.",
        tags: ["cipher", "null", "tech"],
      },
      {
        username: "specter.footsteps",
        meaning: "Walking through accounts without leaving footprints.",
        tags: ["specter", "footsteps", "ghost"],
      },
      {
        username: "zero.pulse.lurker",
        meaning: "No heartbeat detected in comments or direct messages.",
        tags: ["zero pulse", "lurker", "quiet"],
      },
      {
        username: "untraceable.entity.0",
        meaning: "Completely untraceable burner identity.",
        tags: ["untraceable", "burner", "anonymous"],
      },
      {
        username: "shadow.visitor.x",
        meaning: "Popping in to view a public story, then disappearing.",
        tags: ["shadow", "visitor", "stories"],
      },
      {
        username: "ghost.frequency.io",
        meaning: "Private frequency tuned away from mutual friends.",
        tags: ["ghost", "frequency", "alt"],
      },
      {
        username: "silent.recon.user",
        meaning: "Reconnaissance without engaging in public chat.",
        tags: ["recon", "silent", "tactical"],
      },
      {
        username: "cloaked.presence",
        meaning: "Camouflaged against the background of social feeds.",
        tags: ["cloaked", "presence", "stealth"],
      },
      {
        username: "whispering.specter",
        meaning: "Barely perceptible presence passing through.",
        tags: ["whispering", "specter", "ghost"],
      },
      {
        username: "mask.and.mirrors",
        meaning: "Concealing true identity behind creative optical tricks.",
        tags: ["mask", "mirrors", "mystery"],
      },
      {
        username: "umbra.stranger",
        meaning: "Unknown account resting in darkest corner of explore.",
        tags: ["umbra", "stranger", "dark"],
      },
      {
        username: "hollow.signal.box",
        meaning: "Mailbox that receives zero outside notifications.",
        tags: ["hollow", "signal", "offline"],
      },
      {
        username: "blindspot.browser",
        meaning: "Browsing from the blindspot of social circles.",
        tags: ["blindspot", "browser", "stealth"],
      },
      {
        username: "null.observer.x",
        meaning: "Null account monitoring trends without participating.",
        tags: ["null", "observer", "passive"],
      },
      {
        username: "covert.lens.hub",
        meaning: "Camera looking out, never showing who holds it.",
        tags: ["covert", "lens", "camera"],
      },
      {
        username: "ghostly.footprint.zero",
        meaning: "Leaving zero likes, zero comments, zero history.",
        tags: ["ghostly", "zero", "clean"],
      },
      {
        username: "untracked.voyager",
        meaning: "Exploring world photography with total privacy.",
        tags: ["untracked", "voyager", "privacy"],
      },
      {
        username: "cipher.phantom.box",
        meaning: "Locker for private aesthetic inspirations.",
        tags: ["cipher", "locker", "secret"],
      },
      {
        username: "incognito.aura.x",
        meaning: "Clean, modern anonymous handle for private viewing.",
        tags: ["incognito", "aura", "clean"],
      },
      {
        username: "specter.protocol.99",
        meaning: "Final stealth protocol for burner accounts.",
        tags: ["specter", "protocol", "stealth"],
      },
      {
        username: "stalker.proof.id",
        meaning: "Ironic handle designed to be untraceable.",
        tags: ["stalker proof", "ironic", "alt"],
      },
    ],
  },
  {
    id: "aesthetic-finsta",
    label: "Aesthetic Finsta & Photo Dumps",
    emoji: "📸",
    description:
      "Casual, unfiltered, soft aesthetic spam handles perfect for camera roll dumps, golden hour outtakes, and cozy personal archives.",
    usernames: [
      {
        username: "blurry.mornings",
        meaning: "Aesthetic morning coffee snapshots without heavy edits.",
        tags: ["blurry", "mornings", "finsta"],
      },
      {
        username: "unfiltered.dump",
        meaning: "Raw camera roll uploads celebrating genuine moments.",
        tags: ["unfiltered", "dump", "candid"],
      },
      {
        username: "disposable.film.roll",
        meaning: "Grainy 90s vintage disposable camera aesthetic.",
        tags: ["disposable", "film", "vintage"],
      },
      {
        username: "raw_candid_cuts",
        meaning: "Unedited snippets of real everyday life.",
        tags: ["candid", "raw", "aesthetic"],
      },
      {
        username: "grainy.recollections",
        meaning: "Memories captured with vintage film grain.",
        tags: ["grainy", "recollections", "nostalgia"],
      },
      {
        username: "polaroid.rejects",
        meaning: "The imperfect snapshots that carry the most warmth.",
        tags: ["polaroid", "rejects", "chill"],
      },
      {
        username: "archive.of.unsaid",
        meaning: "Visual diary expressing emotions words cannot describe.",
        tags: ["archive", "unsaid", "poetic"],
      },
      {
        username: "messy.hair.days",
        meaning: "Embracing casual, relaxed mornings and cozy vibes.",
        tags: ["messy hair", "casual", "cozy"],
      },
      {
        username: "pocket.moments",
        meaning: "Small pocket-sized memories saved for close friends.",
        tags: ["pocket", "moments", "spam"],
      },
      {
        username: "casual.camera.roll",
        meaning: "Zero curation, 100% authentic camera roll dumping.",
        tags: ["casual", "camera roll", "real"],
      },
      {
        username: "goldenhour.blooper",
        meaning: "Funny failed attempts during sunset photography.",
        tags: ["golden hour", "blooper", "fun"],
      },
      {
        username: "film.drafts.only",
        meaning: "Unfinished 35mm film concepts and raw scans.",
        tags: ["film", "drafts", "photography"],
      },
      {
        username: "scratched.lens",
        meaning: "Authentic imperfections of vintage analog glass.",
        tags: ["scratched", "lens", "retro"],
      },
      {
        username: "downtime.diaries",
        meaning: "Quiet personal updates shared only with inner circle.",
        tags: ["downtime", "diaries", "private"],
      },
      {
        username: "sunday.scraps",
        meaning: "Weekend leftovers, brunch plates, and sleepy naps.",
        tags: ["sunday", "scraps", "weekend"],
      },
      {
        username: "candid_fragments",
        meaning: "Short spontaneous clips and unposed laughter.",
        tags: ["candid", "fragments", "laughter"],
      },
      {
        username: "cozy.archive",
        meaning: "Warm sweaters, rain on windows, and warm drinks.",
        tags: ["cozy", "archive", "warmth"],
      },
      {
        username: "soft.outtakes",
        meaning: "Gentle lighting outtakes that didn't make the main feed.",
        tags: ["soft", "outtakes", "aesthetic"],
      },
      {
        username: "midnight.film.drop",
        meaning: "Posting 10 raw photos at 2am for close friends.",
        tags: ["midnight", "film", "late night"],
      },
      {
        username: "coffee_stains_daily",
        meaning: "Everyday study desks, books, and spilled coffee rings.",
        tags: ["coffee stains", "daily", "study"],
      },
      {
        username: "random.dump.box",
        meaning: "Open storage box for unorganized life moments.",
        tags: ["random", "dump", "box"],
      },
      {
        username: "unpolished.snaps",
        meaning: "Zero facetune, pure genuine smile photography.",
        tags: ["unpolished", "snaps", "genuine"],
      },
      {
        username: "afterhours.vault",
        meaning: "Memories from late nights with cherished friends.",
        tags: ["afterhours", "vault", "party"],
      },
      {
        username: "quiet.snapshots",
        meaning: "Serene outdoor walks and silent street views.",
        tags: ["quiet", "snapshots", "nature"],
      },
      {
        username: "ceiling.thoughts.log",
        meaning: "Thoughts you stare at the ceiling about at night.",
        tags: ["ceiling thoughts", "log", "chill"],
      },
      {
        username: "dusty.polaroids",
        meaning: "Old-school analog prints preserved in an album.",
        tags: ["dusty", "polaroids", "vintage"],
      },
      {
        username: "finsta.diaries.x",
        meaning: "Classic private secondary account handle.",
        tags: ["finsta", "diaries", "personal"],
      },
      {
        username: "messy.bedsheet.mornings",
        meaning: "Lazy Saturday mornings tangled in cotton sheets.",
        tags: ["messy", "bedsheet", "morning"],
      },
      {
        username: "candid.overspill",
        meaning: "Too many good candid photos that need a home.",
        tags: ["candid", "overspill", "dump"],
      },
      {
        username: "blurred.motion.aesthetic",
        meaning: "Intentional camera blur evoking dreamlike motion.",
        tags: ["blurred", "motion", "aesthetic"],
      },
      {
        username: "faded.film.strip",
        meaning: "Sun-bleached negative strips full of nostalgia.",
        tags: ["faded", "film strip", "retro"],
      },
      {
        username: "late.night.cravings.log",
        meaning: "Photos of ramen, ice cream, and midnight snacks.",
        tags: ["late night", "cravings", "food"],
      },
      {
        username: "unfiltered.smiles.only",
        meaning: "Real laughing moments with genuine happiness.",
        tags: ["unfiltered", "smiles", "happy"],
      },
      {
        username: "pocket.sized.chaos",
        meaning: "Fun, disorganized chaos shared with trusted friends.",
        tags: ["pocket", "chaos", "fun"],
      },
      {
        username: "analog.memoir",
        meaning: "Living life like a 1990s indie cinema scene.",
        tags: ["analog", "memoir", "cinematic"],
      },
      {
        username: "scraps.of.paper",
        meaning: "Doodles, receipts, and train tickets saved.",
        tags: ["scraps", "paper", "scrapbook"],
      },
      {
        username: "vintage.rejects",
        meaning: "Quirky frames that feel more artistic than perfection.",
        tags: ["vintage", "rejects", "art"],
      },
      {
        username: "softly.unfocused",
        meaning: "Dreamy soft blur highlighting cozy atmospheres.",
        tags: ["softly", "unfocused", "dreamy"],
      },
      {
        username: "afternoon.slump.dump",
        meaning: "Casual 3pm mood photos of work and snacks.",
        tags: ["afternoon", "slump", "casual"],
      },
      {
        username: "silent.camera.clicks",
        meaning: "Quiet street captures from everyday commutes.",
        tags: ["silent", "camera", "street"],
      },
      {
        username: "sunlit.dust.motes",
        meaning: "Golden sunlight streaming through bedroom blinds.",
        tags: ["sunlit", "dust motes", "golden hour"],
      },
      {
        username: "spill.the.coffee",
        meaning: "Aesthetic messy morning moments with friends.",
        tags: ["coffee", "spill", "morning"],
      },
      {
        username: "cozy.sweater.weather",
        meaning: "Autumn leaves, knit cardigans, and warm teas.",
        tags: ["cozy", "sweater", "autumn"],
      },
      {
        username: "unspoken.captures",
        meaning: "Visual moments that require zero caption explanation.",
        tags: ["unspoken", "captures", "visual"],
      },
      {
        username: "half.empty.cups",
        meaning: "Cafe conversations that lingered for three hours.",
        tags: ["cafe", "cups", "conversations"],
      },
      {
        username: "sidewalk.flowers.daily",
        meaning: "Finding tiny wildflowers breaking through pavement.",
        tags: ["flowers", "sidewalk", "details"],
      },
      {
        username: "rainy.windowpane",
        meaning: "Rain droplets streaming down glass during study hour.",
        tags: ["rainy", "windowpane", "cozy"],
      },
      {
        username: "casual.glances",
        meaning: "Quick glances caught across a crowded room.",
        tags: ["casual", "glances", "spontaneous"],
      },
      {
        username: "film.roll.number.4",
        meaning: "Sequenced analog documentation of life.",
        tags: ["film roll", "analog", "documentary"],
      },
      {
        username: "warm.hazel.glow",
        meaning: "Warm brown and amber color palette photography.",
        tags: ["warm", "hazel", "glow"],
      },
      {
        username: "pocket.diaries.x",
        meaning: "Miniature private thoughts kept safe.",
        tags: ["pocket", "diaries", "secret"],
      },
      {
        username: "oversized.hoodie.days",
        meaning: "Comfiest days when you just want to relax.",
        tags: ["hoodie", "relaxed", "comfort"],
      },
      {
        username: "messy.desk.aesthetic",
        meaning: "Art supplies, laptop chargers, and creative frenzy.",
        tags: ["messy desk", "creative", "aesthetic"],
      },
      {
        username: "raw.reels.vault",
        meaning: "Uncut behind-the-scenes video snippets.",
        tags: ["raw", "reels", "bts"],
      },
      {
        username: "candid.corner.club",
        meaning: "A warm space for unfiltered realness.",
        tags: ["candid", "corner", "club"],
      },
      {
        username: "golden.hour.scraps",
        meaning: "Photos captured when the sun melts into dusk.",
        tags: ["golden hour", "scraps", "sunset"],
      },
      {
        username: "unfiltered.life.co",
        meaning: "Refusing modern social media perfectionism.",
        tags: ["unfiltered", "life", "authentic"],
      },
      {
        username: "faded.denim.days",
        meaning: "Worn-in blue jeans and casual street walking.",
        tags: ["faded denim", "casual", "vintage"],
      },
      {
        username: "warm.grain.vault",
        meaning: "Warm analog colors and soft film exposure.",
        tags: ["warm grain", "vault", "film"],
      },
      {
        username: "the.secret.dump.page",
        meaning: "Direct and self-aware finsta title.",
        tags: ["secret", "dump", "finsta"],
      },
      {
        username: "grainy.morning.brew",
        meaning: "Warm drip coffee photographed with vintage film grain.",
        tags: ["grainy", "coffee", "morning"],
      },
      {
        username: "blurry.polaroid.drop",
        meaning: "Unfocused candid photos holding real warmth.",
        tags: ["blurry", "polaroid", "candid"],
      },
      {
        username: "casual.closet.dump",
        meaning: "Messy piles of sweaters and thrifted jackets.",
        tags: ["casual", "closet", "finsta"],
      },
      {
        username: "raw.35mm.scraps",
        meaning: "Film cuts that didn't make the professional album.",
        tags: ["35mm", "scraps", "film"],
      },
      {
        username: "disposable.camera.roll.2",
        meaning: "Second roll of disposable snapshots with friends.",
        tags: ["disposable", "friends", "snapshots"],
      },
      {
        username: "midnight.cereal.snaps",
        meaning: "Eating cereal in pajamas under kitchen neon.",
        tags: ["cereal", "midnight", "candid"],
      },
      {
        username: "unfiltered.laughter.box",
        meaning: "Candid laughing faces with closed eyes and wrinkles.",
        tags: ["unfiltered", "laughter", "genuine"],
      },
      {
        username: "messy.notebook.pages",
        meaning: "Spilled tea and ink scratches in a private journal.",
        tags: ["messy", "journal", "tea"],
      },
      {
        username: "golden.hour.blooper.co",
        meaning: "Failed sunset poses that ended up being hilarious.",
        tags: ["golden hour", "blooper", "fun"],
      },
      {
        username: "dusty.vinyl.scraps",
        meaning: "Stack of thrifted records on a bedroom rug.",
        tags: ["dusty", "vinyl", "music"],
      },
      {
        username: "rainy.window.doodle",
        meaning: "Tracing shapes on steamed up bus windows.",
        tags: ["rainy", "window", "doodle"],
      },
      {
        username: "afterhours.pizza.run",
        meaning: "Grabbing late-night dollar slices after parties.",
        tags: ["afterhours", "pizza", "memories"],
      },
      {
        username: "unposed.moments.vault",
        meaning: "The moments between poses when you were just yourself.",
        tags: ["unposed", "vault", "real"],
      },
      {
        username: "bedroom.ceiling.diaries",
        meaning: "Staring at the ceiling thinking about the future.",
        tags: ["ceiling", "diaries", "chill"],
      },
      {
        username: "quiet.street.wander",
        meaning: "Walking through empty neighborhood streets at dawn.",
        tags: ["quiet", "street", "dawn"],
      },
      {
        username: "faded.receipts.log",
        meaning: "Saving concert tickets and cafe receipts.",
        tags: ["receipts", "tickets", "scrapbook"],
      },
      {
        username: "soft.blur.aesthetic",
        meaning: "Dreamlike intentional blur capturing moving lights.",
        tags: ["soft blur", "motion", "lights"],
      },
      {
        username: "casual.sunday.snaps",
        meaning: "Zero makeup, oversized hoodies, warm pancakes.",
        tags: ["sunday", "casual", "pancakes"],
      },
      {
        username: "film.roll.rejects.only",
        meaning: "Celebrating the beauty of photographic accidents.",
        tags: ["film roll", "accidents", "art"],
      },
      {
        username: "sunlit.breakfast.table",
        meaning: "Toast crumbs, coffee cups, and morning paper.",
        tags: ["sunlit", "breakfast", "morning"],
      },
      {
        username: "unpolished.memories.co",
        meaning: "Real life without social media perfectionism.",
        tags: ["unpolished", "real", "life"],
      },
      {
        username: "candid.friends.archive",
        meaning: "Photos your best friends took when you didn't look.",
        tags: ["candid", "friends", "archive"],
      },
      {
        username: "dusty.car.dashboard",
        meaning: "Road trip snacks and sunglasses on the dash.",
        tags: ["road trip", "dashboard", "adventure"],
      },
      {
        username: "midnight.sketchbook.log",
        meaning: "Half-finished pencil drawings done in bed.",
        tags: ["sketchbook", "pencil", "drawing"],
      },
      {
        username: "the.secret.camera.roll",
        meaning: "Direct and unpretentious finsta title.",
        tags: ["secret", "camera roll", "finsta"],
      },
      {
        username: "pocket.polaroids.vault",
        meaning: "Tiny pictures carried in wallet sleeves.",
        tags: ["pocket", "polaroids", "wallet"],
      },
      {
        username: "vintage.drafts.only",
        meaning: "Unfinished creative thoughts kept safe.",
        tags: ["vintage", "drafts", "safe"],
      },
    ],
  },
  {
    id: "funny-burner",
    label: "Funny & Sarcastic Burner Names",
    emoji: "🎭",
    description:
      "Hilarious, self-deprecating, and meme-worthy fake account handles that make viewers laugh before they even check your posts.",
    usernames: [
      {
        username: "definitely_not_stalking_u",
        meaning: "The ultimate honest sarcastic fake account handle.",
        tags: ["funny", "sarcastic", "stalker-proof"],
      },
      {
        username: "certified_lurker_pro",
        meaning: "Professional credentials in minding other peoples feeds.",
        tags: ["lurker", "pro", "funny"],
      },
      {
        username: "ur_local_ghost_account",
        meaning: "Friendly neighborhood apparition browsing stories.",
        tags: ["local ghost", "humor", "alt"],
      },
      {
        username: "error_404_human_not_found",
        meaning: "Computer error indicating an empty personality.",
        tags: ["error 404", "tech humor", "burner"],
      },
      {
        username: "just_here_for_memes_bro",
        meaning: "Pledging pure allegiance to humor and cat reels.",
        tags: ["memes", "casual", "funny"],
      },
      {
        username: "unsolicited_opinions_inc",
        meaning: "Ready to leave unsolicited remarks in comment sections.",
        tags: ["opinions", "sarcastic", "humor"],
      },
      {
        username: "pro_procrastinator_99",
        meaning: "Browsing Instagram instead of doing important work.",
        tags: ["procrastinator", "relatable", "funny"],
      },
      {
        username: "who_even_cares_tho",
        meaning: "Unbothered existential humor in username form.",
        tags: ["apathy", "funny", "unbothered"],
      },
      {
        username: "accidental_influencer_zero",
        meaning: "Influencing nobody with zero followers and proud.",
        tags: ["influencer", "zero", "parody"],
      },
      {
        username: "low_budget_villain",
        meaning: "Lacks the funding for proper world domination.",
        tags: ["villain", "low budget", "comedy"],
      },
      {
        username: "wifi_leech_club",
        meaning: "Connecting to free cafe networks to stream reels.",
        tags: ["wifi", "leech", "relatable"],
      },
      {
        username: "social_battery_empty",
        meaning: "Zero social energy remaining for real conversations.",
        tags: ["social battery", "introvert", "funny"],
      },
      {
        username: "sleeping_through_life",
        meaning: "Prefers napping over achieving societal expectations.",
        tags: ["sleeping", "nap", "funny"],
      },
      {
        username: "crying_in_cool_fonts",
        meaning: "Turning emotional breakdowns into aesthetic typography.",
        tags: ["crying", "fonts", "aesthetic meme"],
      },
      {
        username: "professional_overthinker",
        meaning: "Turning a 2-word text into a 3-hour forensic case.",
        tags: ["overthinker", "relatable", "humor"],
      },
      {
        username: "out_of_context_human",
        meaning: "Everything you do makes zero sense without context.",
        tags: ["out of context", "weird", "fun"],
      },
      {
        username: "offline_emotionally",
        meaning: "Account is online, but brain checked out hours ago.",
        tags: ["offline", "emotional", "joke"],
      },
      {
        username: "not_your_ex_relax",
        meaning: "Immediately comforting profile visitors.",
        tags: ["ex", "relax", "sarcastic"],
      },
      {
        username: "eating_cereal_at_2am",
        meaning: "Peak human behavior captured in one handle.",
        tags: ["cereal", "2am", "relatable"],
      },
      {
        username: "unpaid_actor_life",
        meaning: "Living in a movie nobody bought tickets for.",
        tags: ["unpaid actor", "dramatic", "funny"],
      },
      {
        username: "existential_crisis_inc",
        meaning: "Incorporated business dealing in 3am life questions.",
        tags: ["existential", "crisis", "dark humor"],
      },
      {
        username: "meme_storage_facility",
        meaning: "Profile dedicated solely to sending memes to friends.",
        tags: ["meme storage", "dms", "funny"],
      },
      {
        username: "professional_couch_potato",
        meaning: "Olympic champion at horizontal living.",
        tags: ["couch potato", "lazy", "funny"],
      },
      {
        username: "i_lost_my_password_again",
        meaning: "Legitimate reason for creating this burner account.",
        tags: ["lost password", "relatable", "burner"],
      },
      {
        username: "certified_clown_moment",
        meaning: "Embracing silly decisions with a red nose.",
        tags: ["clown", "moment", "self-deprecating"],
      },
      {
        username: "delete_this_later_maybe",
        meaning: "Temporary account that has somehow lasted 3 years.",
        tags: ["delete later", "temporary", "alt"],
      },
      {
        username: "nobody_famous_here",
        meaning: "Dispelling any rumors of celebrity status immediately.",
        tags: ["nobody famous", "humble", "funny"],
      },
      {
        username: "caffeine_and_chaos",
        meaning: "Powered strictly by iced lattes and poor choices.",
        tags: ["caffeine", "chaos", "fun"],
      },
      {
        username: "brain_cells_buffering",
        meaning: "Loading bar stuck at 1% during exams and work.",
        tags: ["buffering", "brain cells", "tech humor"],
      },
      {
        username: "stalking_your_dog_only",
        meaning: "Here purely for golden retriever videos and puppies.",
        tags: ["dog", "wholesome", "funny"],
      },
      {
        username: "drama_free_zone_lol",
        meaning: "Claims to avoid drama while actively observing it.",
        tags: ["drama free", "sarcasm", "lol"],
      },
      {
        username: "ghost_with_wifi",
        meaning: "Haunting your explore page with strong broadband.",
        tags: ["ghost", "wifi", "funny"],
      },
      {
        username: "overdressed_for_bed",
        meaning: "Wearing luxury pajamas to watch Netflix.",
        tags: ["overdressed", "bed", "comical"],
      },
      {
        username: "running_on_low_battery",
        meaning: "Living life at constant 1% charge.",
        tags: ["low battery", "relatable", "sloth"],
      },
      {
        username: "wrong_number_account",
        meaning: "You definitely clicked the wrong profile.",
        tags: ["wrong number", "mystery", "funny"],
      },
      {
        username: "confused_since_2004",
        meaning: "Decades of walking around with questions.",
        tags: ["confused", "funny", "honest"],
      },
      {
        username: "scrolling_until_tomorrow",
        meaning: "Caught in the infinite algorithmic scroll hole.",
        tags: ["scrolling", "infinite", "humor"],
      },
      {
        username: "too_lazy_to_think_of_name",
        meaning: "Absolute minimalist honesty in handle creation.",
        tags: ["lazy", "honest", "funny"],
      },
      {
        username: "npc_energy_daily",
        meaning: "Standing in the background repeating generic dialogue.",
        tags: ["npc", "gamer humor", "funny"],
      },
      {
        username: "my_cat_runs_this_account",
        meaning: "Blaming all questionable posts on the feline.",
        tags: ["cat", "excuses", "wholesome"],
      },
      {
        username: "serial_story_watcher",
        meaning: "Watches 50 stories in a row without a single like.",
        tags: ["story watcher", "lurker", "funny"],
      },
      {
        username: "not_an_fbi_agent",
        meaning: "Exactly what an FBI agent under cover would say.",
        tags: ["fbi agent", "conspiracy", "comedy"],
      },
      {
        username: "unstable_wifi_connection",
        meaning: "Cutting out whenever awkward questions arise.",
        tags: ["unstable wifi", "escape", "joke"],
      },
      {
        username: "professional_nap_taker",
        meaning: "Taking naps to prepare for going to bed.",
        tags: ["nap taker", "cozy", "humor"],
      },
      {
        username: "awkward_silence_club",
        meaning: "Specialist in making rooms delightfully uncomfortable.",
        tags: ["awkward silence", "introvert", "funny"],
      },
      {
        username: "zero_followers_boss",
        meaning: "Leading an empire of zero loyal subjects.",
        tags: ["zero followers", "boss", "parody"],
      },
      {
        username: "please_ignore_this_page",
        meaning: "Reverse psychology designed to make people look.",
        tags: ["ignore", "reverse psychology", "funny"],
      },
      {
        username: "snack_detector_pro",
        meaning: "Locates the nearest kitchen snacks instantly.",
        tags: ["snack detector", "foodie", "humor"],
      },
      {
        username: "living_in_drafts_folder",
        meaning: "Never actually hitting the publish button.",
        tags: ["drafts folder", "hesitant", "funny"],
      },
      {
        username: "who_let_me_have_wifi",
        meaning: "A danger to online shopping carts at 1am.",
        tags: ["wifi", "shopping", "funny"],
      },
      {
        username: "keyboard_warrior_trainee",
        meaning: "Currently studying how to win useless arguments.",
        tags: ["keyboard warrior", "sarcastic", "parody"],
      },
      {
        username: "mystery_shopper_alt",
        meaning: "Evaluating your profile aesthetic for quality.",
        tags: ["mystery shopper", "review", "alt"],
      },
      {
        username: "lurking_with_permission",
        meaning: "Granted myself full authorization to browse.",
        tags: ["lurking", "permission", "humor"],
      },
      {
        username: "silent_laughing_at_memes",
        meaning: "Wheezing quietly in bed so family doesn't hear.",
        tags: ["silent laugh", "memes", "relatable"],
      },
      {
        username: "definitely_a_real_person",
        meaning: "Standard robot greeting to avoid captchas.",
        tags: ["real person", "robot", "sarcastic"],
      },
      {
        username: "coffee_deprived_entity",
        meaning: "Do not interact before caffeine ingestion.",
        tags: ["coffee deprived", "grumpy", "funny"],
      },
      {
        username: "unorganized_chaos_zone",
        meaning: "No theme, no color palette, pure disorder.",
        tags: ["unorganized", "chaos", "real"],
      },
      {
        username: "lurker_supreme_edition",
        meaning: "Gold edition upgrade of silent browsing.",
        tags: ["supreme", "lurker", "funny"],
      },
      {
        username: "undercover_clown_agent",
        meaning: "Performing secret missions for circus intelligence.",
        tags: ["undercover", "clown", "comedy"],
      },
      {
        username: "why_are_you_reading_this",
        meaning: "Catches people red-handed inspecting profile headers.",
        tags: ["why", "curious", "gotcha"],
      },
      {
        username: "definitely_not_ur_ex_lol",
        meaning: "Calming profile visitors down immediately.",
        tags: ["ex", "lol", "sarcastic"],
      },
      {
        username: "professional_cat_meme_hoarder",
        meaning: "Saving 5,000 cat reels and sending to mom.",
        tags: ["cat memes", "hoarder", "funny"],
      },
      {
        username: "here_for_free_drama_only",
        meaning: "Grabbing popcorn to watch public comment fights.",
        tags: ["drama", "popcorn", "spectator"],
      },
      {
        username: "wifi_freeloader_supreme",
        meaning: "Stealing neighbor's password with pride.",
        tags: ["wifi", "freeloader", "humor"],
      },
      {
        username: "accidental_adult_since_2018",
        meaning: "Still waiting to feel like a real grown-up.",
        tags: ["adulting", "relatable", "funny"],
      },
      {
        username: "social_battery_negative_10",
        meaning: "Do not message, battery has drained past zero.",
        tags: ["social battery", "introvert", "humor"],
      },
      {
        username: "pro_napper_certified",
        meaning: "Napping during important zoom calls with camera off.",
        tags: ["nap", "certified", "relatable"],
      },
      {
        username: "confused_in_4k_resolution",
        meaning: "High definition confusion about life choices.",
        tags: ["4k", "confused", "comedy"],
      },
      {
        username: "unpaid_therapist_to_friends",
        meaning: "Listening to 3-hour breakup voicemails daily.",
        tags: ["therapist", "friends", "funny"],
      },
      {
        username: "who_gave_me_a_credit_card",
        meaning: "Online shopping carts crying at 1:30am.",
        tags: ["credit card", "shopping", "humor"],
      },
      {
        username: "lurking_with_a_snack",
        meaning: "Eating chips while inspecting someone's 2014 posts.",
        tags: ["snack", "lurking", "relatable"],
      },
      {
        username: "living_in_airplane_mode",
        meaning: "Spiritually completely disconnected from calls.",
        tags: ["airplane mode", "peace", "funny"],
      },
      {
        username: "professional_overthinker_pro",
        meaning: "Upgrading overthinking to enterprise edition.",
        tags: ["overthinker", "enterprise", "humor"],
      },
      {
        username: "error_404_motivation_missing",
        meaning: "Motivation server crashed, restart tomorrow.",
        tags: ["error 404", "motivation", "tech humor"],
      },
      {
        username: "crying_in_comic_sans",
        meaning: "Having emotional moments in the worst font possible.",
        tags: ["comic sans", "crying", "design humor"],
      },
      {
        username: "delete_my_search_history_pls",
        meaning: "If anything happens to me, clear my browser.",
        tags: ["search history", "panic", "funny"],
      },
      {
        username: "too_tired_to_stalk_properly",
        meaning: "Accidentally liking a photo from 6 years ago.",
        tags: ["tired", "stalking", "oops"],
      },
      {
        username: "my_wifi_is_faster_than_me",
        meaning: "Gigabit internet, snail-paced human movement.",
        tags: ["wifi", "snail", "sloth"],
      },
      {
        username: "out_of_office_mentally",
        meaning: "Body is present; brain checked out to Tahiti.",
        tags: ["out of office", "vacation", "humor"],
      },
      {
        username: "certified_couch_potato_pro",
        meaning: "Horizontal living master with gold medals.",
        tags: ["couch potato", "lazy", "funny"],
      },
      {
        username: "wrong_profile_go_away",
        meaning: "Direct boundary with humorous bite.",
        tags: ["wrong profile", "go away", "sarcastic"],
      },
      {
        username: "keyboard_warrior_retired",
        meaning: "Retired from arguing with strangers on the internet.",
        tags: ["retired", "peace", "funny"],
      },
      {
        username: "snack_archivist_99",
        meaning: "Cataloging the best midnight snacks available.",
        tags: ["snacks", "archivist", "foodie"],
      },
      {
        username: "not_a_spy_just_curious",
        meaning: "Curiosity that rivals national intelligence.",
        tags: ["spy", "curious", "investigator"],
      },
      {
        username: "ghost_lurker_deluxe",
        meaning: "Deluxe package of silent story watching.",
        tags: ["ghost", "deluxe", "lurker"],
      },
      {
        username: "why_am_i_awake_at_3am",
        meaning: "Classic nocturnal human existential question.",
        tags: ["3am", "awake", "relatable"],
      },
      {
        username: "burner_account_for_memes_only",
        meaning: "Clean, direct, and self-aware meme account.",
        tags: ["burner", "memes", "clean"],
      },
    ],
  },
  {
    id: "cryptic-minimal",
    label: "Cryptic & Minimal Mystery",
    emoji: "👁️",
    description:
      "Short, abstract, mono-word, and system-like cryptic usernames that leave an aura of intrigue and high-end minimalism.",
    usernames: [
      {
        username: "null_set",
        meaning: "Mathematical set containing no elements.",
        tags: ["null", "minimal", "math"],
      },
      {
        username: "void.drift",
        meaning: "Slow floating movement across an empty space.",
        tags: ["void", "drift", "abstract"],
      },
      {
        username: "zero.lux",
        meaning: "Total absence of light; absolute pitch black.",
        tags: ["zero lux", "dark", "minimal"],
      },
      {
        username: "monochrome.rune",
        meaning: "Black and white sacred symbol from ancient times.",
        tags: ["monochrome", "rune", "cryptic"],
      },
      {
        username: "abstract_syntax",
        meaning: "Coding framework term denoting core logic structure.",
        tags: ["abstract", "syntax", "code"],
      },
      {
        username: "latent.space",
        meaning: "Mathematical manifold in AI where hidden concepts live.",
        tags: ["latent", "space", "cyber"],
      },
      {
        username: "grey.matter.x",
        meaning: "Neural computing tissue inside the human mind.",
        tags: ["grey matter", "intellect", "cryptic"],
      },
      {
        username: "stateless.entity",
        meaning: "Computing architecture that retains no past records.",
        tags: ["stateless", "clean", "minimal"],
      },
      {
        username: "echo_vector",
        meaning: "Directional velocity of a reverberating sound.",
        tags: ["echo", "vector", "physics"],
      },
      {
        username: "drift.system",
        meaning: "An organic system allowed to wander freely.",
        tags: ["drift", "system", "minimal"],
      },
      {
        username: "flux_point",
        meaning: "The exact coordinates where state change occurs.",
        tags: ["flux", "point", "science"],
      },
      {
        username: "obscure_datum",
        meaning: "A single piece of rare or unknown information.",
        tags: ["obscure", "datum", "intellect"],
      },
      {
        username: "static_reverie",
        meaning: "Daydreams woven into white noise frequencies.",
        tags: ["static", "reverie", "poetic"],
      },
      {
        username: "binary_drift",
        meaning: "Zeros and ones slowly drifting into the digital void.",
        tags: ["binary", "drift", "cyber"],
      },
      {
        username: "quantum.static",
        meaning: "Subatomic electromagnetic fluctuation.",
        tags: ["quantum", "static", "physics"],
      },
      {
        username: "dark.matter.lab",
        meaning: "Invisible gravitational substance holding galaxies together.",
        tags: ["dark matter", "space", "mystery"],
      },
      {
        username: "phase.shift.x",
        meaning: "Instant transformation between two physical states.",
        tags: ["phase shift", "energy", "modern"],
      },
      {
        username: "hollow_index",
        meaning: "An archive containing titles with blank pages.",
        tags: ["hollow", "index", "minimal"],
      },
      {
        username: "subtext.io",
        meaning: "The unspoken meaning living between the lines.",
        tags: ["subtext", "tech", "literary"],
      },
      {
        username: "umbra.pulse",
        meaning: "Rhythmic heartbeat echoing from deep shadow.",
        tags: ["umbra", "pulse", "dark"],
      },
      {
        username: "void.walker.x",
        meaning: "Moving fearlessly through unfamiliar territory.",
        tags: ["void walker", "scifi", "modern"],
      },
      {
        username: "entropy_scale",
        meaning: "Measurement of universe progression toward disorder.",
        tags: ["entropy", "scale", "physics"],
      },
      {
        username: "zenith.zero",
        meaning: "The very highest celestial point stripped of excess.",
        tags: ["zenith", "zero", "clean"],
      },
      {
        username: "cipher_text_raw",
        meaning: "Encrypted message before the secret key unlocks it.",
        tags: ["cipher", "text", "cryptic"],
      },
      {
        username: "nodal.point",
        meaning: "Central intersecting hub of interconnected systems.",
        tags: ["nodal", "point", "network"],
      },
      {
        username: "kinetic.still",
        meaning: "Motion frozen into absolute sculptural silence.",
        tags: ["kinetic", "still", "sculptural"],
      },
      {
        username: "analog.ghost",
        meaning: "Ghostly resonance lingering on magnetic tape.",
        tags: ["analog", "ghost", "tape"],
      },
      {
        username: "delta.wave.x",
        meaning: "Slowest brainwave frequency associated with deep sleep.",
        tags: ["delta wave", "sleep", "science"],
      },
      {
        username: "prism.void",
        meaning: "Splitting unseen black light into hidden spectra.",
        tags: ["prism", "void", "optical"],
      },
      {
        username: "covert.glyph",
        meaning: "A secret hieroglyphic carving.",
        tags: ["glyph", "covert", "symbol"],
      },
      {
        username: "unindexed.file",
        meaning: "Deep web document hidden from search bots.",
        tags: ["unindexed", "file", "secret"],
      },
      {
        username: "white.noise.vault",
        meaning: "Calming television static protecting your privacy.",
        tags: ["white noise", "vault", "ambient"],
      },
      {
        username: "silicon.shadow",
        meaning: "A microchip casting a digital silhouette.",
        tags: ["silicon", "shadow", "cyber"],
      },
      {
        username: "blind.spot.sys",
        meaning: "A system process operating outside human eyesight.",
        tags: ["blind spot", "system", "stealth"],
      },
      {
        username: "liminal.threshold",
        meaning: "The boundary space between leaving and arriving.",
        tags: ["liminal", "threshold", "mystery"],
      },
      {
        username: "chasm.echo",
        meaning: "Deep canyon sound reflection lasting forever.",
        tags: ["chasm", "echo", "deep"],
      },
      {
        username: "spectral.node",
        meaning: "Network point existing in spectral light.",
        tags: ["spectral", "node", "tech"],
      },
      {
        username: "null.pointer.ex",
        meaning: "Pointer referencing memory that does not exist.",
        tags: ["null pointer", "coding", "humor"],
      },
      {
        username: "zenith.void",
        meaning: "Top of the sky collapsing into a calm vacuum.",
        tags: ["zenith", "void", "minimal"],
      },
      {
        username: "monolith.black",
        meaning: "Imposing dark obelisk of mysterious origin.",
        tags: ["monolith", "black", "cinematic"],
      },
      {
        username: "covert.pulse",
        meaning: "Underground vibration felt rather than heard.",
        tags: ["covert", "pulse", "subtle"],
      },
      {
        username: "blank.canvas.sys",
        meaning: "Infinite creative potential before the first stroke.",
        tags: ["blank canvas", "art", "clean"],
      },
      {
        username: "silent.frequency.io",
        meaning: "Tech-forward stealth audio streaming handle.",
        tags: ["silent frequency", "tech", "minimal"],
      },
      {
        username: "hollow.grid",
        meaning: "A blueprint matrix waiting for architectural data.",
        tags: ["hollow", "grid", "architecture"],
      },
      {
        username: "dark.pixel.box",
        meaning: "A single dead pixel containing an entire universe.",
        tags: ["dark pixel", "box", "minimal"],
      },
      {
        username: "subzero.void",
        meaning: "Absolute zero where even atomic motion freezes.",
        tags: ["subzero", "void", "cold"],
      },
      {
        username: "entropy.drift",
        meaning: "Gracefully decaying like autumn leaves.",
        tags: ["entropy", "drift", "nature"],
      },
      {
        username: "static.whisper",
        meaning: "Faint human voices heard over an AM radio.",
        tags: ["static", "whisper", "eerie"],
      },
      {
        username: "umbra.core",
        meaning: "The dense black core of a solar eclipse.",
        tags: ["umbra", "core", "astronomy"],
      },
      {
        username: "nodal.drift",
        meaning: "Moving between nodes across a boundless grid.",
        tags: ["nodal", "drift", "future"],
      },
      {
        username: "phantom.lux",
        meaning: "Illumination originating from an unseen light source.",
        tags: ["phantom", "lux", "light"],
      },
      {
        username: "cipher.zero",
        meaning: "The initial baseline key of every code.",
        tags: ["cipher", "zero", "clean"],
      },
      {
        username: "quantum.echo",
        meaning: "Entangled particles singing the same tune.",
        tags: ["quantum", "echo", "scifi"],
      },
      {
        username: "hidden.datum",
        meaning: "Crucial puzzle piece kept safely tucked away.",
        tags: ["hidden", "datum", "intellect"],
      },
      {
        username: "phase.zero.x",
        meaning: "Pre-launch development stage where rules don't exist.",
        tags: ["phase zero", "dev", "minimal"],
      },
      {
        username: "abstract.void",
        meaning: "Concept of nothingness rendered with beauty.",
        tags: ["abstract", "void", "artistic"],
      },
      {
        username: "silent.syntax",
        meaning: "Programming languages designed to communicate without speech.",
        tags: ["syntax", "silent", "code"],
      },
      {
        username: "umbra.glyph",
        meaning: "Dark ancient markings on stone temple walls.",
        tags: ["umbra", "glyph", "ancient"],
      },
      {
        username: "monochrome.echo",
        meaning: "Reverberation composed strictly of slate and ivory.",
        tags: ["monochrome", "echo", "minimal"],
      },
      {
        username: "terminus.null",
        meaning: "The ultimate final endpoint of all computation.",
        tags: ["terminus", "null", "scifi"],
      },
      {
        username: "null_pointer_exception_x",
        meaning: "Reference to nonexistent memory space.",
        tags: ["null pointer", "coding", "minimal"],
      },
      {
        username: "void.syntax.io",
        meaning: "Minimal code syntax operating without output.",
        tags: ["void", "syntax", "code"],
      },
      {
        username: "zero.entropy.scale",
        meaning: "Absolute crystalline order with zero disturbance.",
        tags: ["zero entropy", "order", "physics"],
      },
      {
        username: "monochrome.lattice",
        meaning: "Grid of black and white coordinate points.",
        tags: ["monochrome", "lattice", "grid"],
      },
      {
        username: "abstract.datum.0",
        meaning: "Single abstract piece of unindexed information.",
        tags: ["abstract", "datum", "clean"],
      },
      {
        username: "stateless.pulse.io",
        meaning: "Heartbeat without past or future records.",
        tags: ["stateless", "pulse", "tech"],
      },
      {
        username: "flux.vector.x",
        meaning: "Directional rate of state change across boundaries.",
        tags: ["flux", "vector", "science"],
      },
      {
        username: "dark.matter.matrix",
        meaning: "Invisible cosmic framework binding celestial bodies.",
        tags: ["dark matter", "matrix", "space"],
      },
      {
        username: "hollow.index.sys",
        meaning: "Index containing references to blank pages.",
        tags: ["hollow", "index", "minimal"],
      },
      {
        username: "silent.glyph.x",
        meaning: "Unspoken hieroglyph carved into obsidian stone.",
        tags: ["glyph", "obsidian", "ancient"],
      },
      {
        username: "quantum.void.core",
        meaning: "Subatomic emptiness filled with potential.",
        tags: ["quantum", "void", "physics"],
      },
      {
        username: "nodal.drift.io",
        meaning: "Shifting between nodal points across cyberspace.",
        tags: ["nodal", "drift", "cyber"],
      },
      {
        username: "cipher.lux.zero",
        meaning: "Encrypted light code at zero baseline.",
        tags: ["cipher", "lux", "zero"],
      },
      {
        username: "spectral.monolith",
        meaning: "Ghostly obelisk standing in desolate landscapes.",
        tags: ["spectral", "monolith", "mystery"],
      },
      {
        username: "binary.haze.x",
        meaning: "Dense fog composed of zeros and ones.",
        tags: ["binary", "haze", "tech"],
      },
      {
        username: "terminus.node",
        meaning: "The ultimate final stop on the network line.",
        tags: ["terminus", "node", "final"],
      },
      {
        username: "static.pulse.sys",
        meaning: "White noise frequency pulsating in rhythm.",
        tags: ["static", "pulse", "system"],
      },
      {
        username: "umbra.core.zero",
        meaning: "The exact center of the darkest shadow.",
        tags: ["umbra", "core", "dark"],
      },
      {
        username: "liminal.flux.x",
        meaning: "Transitioning through threshold states.",
        tags: ["liminal", "flux", "threshold"],
      },
      {
        username: "zenith.null",
        meaning: "The highest summit collapsing into peace.",
        tags: ["zenith", "null", "minimal"],
      },
      {
        username: "blank.slate.sys",
        meaning: "Tabula rasa; completely clean slate for new beginnings.",
        tags: ["blank slate", "clean", "fresh"],
      },
      {
        username: "chasm.frequency",
        meaning: "Sound frequencies bouncing through grand canyons.",
        tags: ["chasm", "frequency", "echo"],
      },
      {
        username: "unindexed.pulse",
        meaning: "Life heartbeat kept hidden from search engines.",
        tags: ["unindexed", "pulse", "privacy"],
      },
      {
        username: "phase.shift.zero",
        meaning: "Instant transition with zero lag.",
        tags: ["phase shift", "zero lag", "speed"],
      },
      {
        username: "entropy.node.x",
        meaning: "Tracking universal disorder with clean typography.",
        tags: ["entropy", "node", "physics"],
      },
      {
        username: "void.walker.core",
        meaning: "Moving across unfamiliar digital dimensions.",
        tags: ["void walker", "dimensions", "scifi"],
      },
      {
        username: "monolith.null",
        meaning: "The black obelisk stripped of all ornamentation.",
        tags: ["monolith", "null", "minimalist"],
      },
    ],
  },
  {
    id: "gaming-smurf",
    label: "Gaming & Secondary Alt Accounts",
    emoji: "🕹️",
    description:
      "Tactical smurf handles, stealth respawns, noob disguises, and burner gamertags for competitive gaming alts and clip channels.",
    usernames: [
      {
        username: "casual_smurf_lord",
        meaning: "Dominated top ranks, now relaxing in casual lobbies.",
        tags: ["smurf", "gaming", "tactical"],
      },
      {
        username: "noob_in_disguise",
        meaning: "Feigning confusion right before hitting an ace clutch.",
        tags: ["noob", "disguise", "gamer"],
      },
      {
        username: "ping_999_gamer",
        meaning: "Blaming lag for every questionable gameplay decision.",
        tags: ["ping", "lag", "funny gamer"],
      },
      {
        username: "stealth_respawn",
        meaning: "Back in the game before opponents notice you died.",
        tags: ["respawn", "stealth", "fps"],
      },
      {
        username: "afk_sensi",
        meaning: "Master who wins matches while away from keyboard.",
        tags: ["afk", "sensei", "gamer"],
      },
      {
        username: "clutch_or_kick_x",
        meaning: "Living under immense competitive squad pressure.",
        tags: ["clutch", "kick", "competitive"],
      },
      {
        username: "silent_headshot",
        meaning: "Clean, suppressed elimination from cross-map.",
        tags: ["headshot", "silent", "sniper"],
      },
      {
        username: "pixel_burner",
        meaning: "Burner profile dedicated to streaming clip montages.",
        tags: ["pixel", "burner", "clips"],
      },
      {
        username: "ghost_looter",
        meaning: "Stealing high-tier loot without leaving combat footprints.",
        tags: ["looter", "battle royale", "stealth"],
      },
      {
        username: "sidequest_wanderer",
        meaning: "Ignoring main storyline to collect virtual flowers.",
        tags: ["sidequest", "rpg", "casual"],
      },
      {
        username: "undercover_pro_alt",
        meaning: "Secret alt account of an esports competitor.",
        tags: ["undercover", "esports", "pro"],
      },
      {
        username: "smurf_account_01",
        meaning: "Blunt, unashamed declaration of a secondary gaming profile.",
        tags: ["smurf", "ranked", "alt"],
      },
      {
        username: "zero_recoil_king",
        meaning: "Perfect mechanical spray control across all weapons.",
        tags: ["zero recoil", "aim", "fps"],
      },
      {
        username: "loot_goblin_alt",
        meaning: "Hoarding medkits and ammo for no apparent reason.",
        tags: ["loot goblin", "hoarder", "gamer"],
      },
      {
        username: "spawn_camper_pro",
        meaning: "Tactical positioning that infuriates enemy squads.",
        tags: ["spawn camper", "tactical", "humor"],
      },
      {
        username: "tactical_potato_x",
        meaning: "A warm potato with tactical night vision goggles.",
        tags: ["potato", "tactical", "comedy"],
      },
      {
        username: "lag_switch_god",
        meaning: "Teleporting through combat encounters miraculously.",
        tags: ["lag switch", "funny", "gamer"],
      },
      {
        username: "sub_account_boss",
        meaning: "A secondary profile with higher stats than your main.",
        tags: ["sub account", "boss", "alt"],
      },
      {
        username: "ranked_sleeper",
        meaning: "Quiet player with terrifying aim when awakened.",
        tags: ["sleeper", "ranked", "aim"],
      },
      {
        username: "fps_phantom_alt",
        meaning: "Appearing on killcams like an unexplainable ghost.",
        tags: ["fps", "phantom", "shooter"],
      },
      {
        username: "covert_striker",
        meaning: "Executing squad wipes before radar sweeps complete.",
        tags: ["covert", "striker", "tactical"],
      },
      {
        username: "shadow_gamertag",
        meaning: "A sleek, dark secondary profile tag for Discord & Insta.",
        tags: ["shadow", "gamertag", "clean"],
      },
      {
        username: "bullet_whisperer",
        meaning: "Landing impossible wallbang shots with precision.",
        tags: ["sniper", "precision", "fps"],
      },
      {
        username: "stealth_grenadier",
        meaning: "Landing grenade bankshots from across the map.",
        tags: ["stealth", "grenade", "clips"],
      },
      {
        username: "no_mic_carry",
        meaning: "Carrying whole lobbies without uttering a single word.",
        tags: ["no mic", "carry", "pro"],
      },
      {
        username: "smurf_syndicate",
        meaning: "Underground alliance of competitive secondary accounts.",
        tags: ["syndicate", "smurf", "clan"],
      },
      {
        username: "quickscope_ghost",
        meaning: "Instant sniper sightlines with zero delay.",
        tags: ["quickscope", "sniper", "ghost"],
      },
      {
        username: "lobby_wiper_alt",
        meaning: "Secondary account created to speedrun lower divisions.",
        tags: ["lobby wiper", "ranked", "speedrun"],
      },
      {
        username: "casual_sweat_lord",
        meaning: "Sweating through unranked casual playlists.",
        tags: ["sweat", "casual", "gamer"],
      },
      {
        username: "ghost_reloader",
        meaning: "Reloading weapon after firing just one single bullet.",
        tags: ["reloader", "fps habit", "relatable"],
      },
      {
        username: "tactical_decoy",
        meaning: "Baiting enemies so teammates can secure the objective.",
        tags: ["tactical", "decoy", "teamwork"],
      },
      {
        username: "silent_flanker",
        meaning: "Creeping up behind the enemy sniper line.",
        tags: ["flanker", "stealth", "tactical"],
      },
      {
        username: "zero_deaths_alt",
        meaning: "Protecting a flawless K/D ratio at all costs.",
        tags: ["zero deaths", "kd", "sweat"],
      },
      {
        username: "pixel_smurfer",
        meaning: "Retro aesthetic enthusiast running secondary accounts.",
        tags: ["pixel", "smurf", "retro"],
      },
      {
        username: "respawn_phantom",
        meaning: "Landing immediately on top of the squad that killed you.",
        tags: ["respawn", "revenge", "gamer"],
      },
      {
        username: "crosshair_master",
        meaning: "Pre-aiming head levels at every hallway corner.",
        tags: ["crosshair", "aim", "esports"],
      },
      {
        username: "unranked_demon",
        meaning: "Zero tier badge, but terrifying mechanical speed.",
        tags: ["unranked", "demon", "skills"],
      },
      {
        username: "secret_aimbot_lol",
        meaning: "Joking about hacks because aim is too crisp.",
        tags: ["aimbot", "crisp", "humor"],
      },
      {
        username: "covert_frag_king",
        meaning: "Securing key match frags from unknown angles.",
        tags: ["frag", "king", "fps"],
      },
      {
        username: "undercover_carry",
        meaning: "Pretending to struggle until the final round.",
        tags: ["carry", "undercover", "clutch"],
      },
      {
        username: "smurf_mode_activated",
        meaning: "Switching to aggressive high-speed gameplay.",
        tags: ["smurf mode", "speed", "tactics"],
      },
      {
        username: "stealth_drop_point",
        meaning: "Dropping into secluded areas for peaceful early looting.",
        tags: ["drop point", "battle royale", "chill"],
      },
      {
        username: "solo_queue_warrior",
        meaning: "Enduring the trials of matchmaking without a squad.",
        tags: ["solo queue", "warrior", "patience"],
      },
      {
        username: "pixel_assassin_x",
        meaning: "Clean gamer username for montage edits.",
        tags: ["pixel assassin", "clips", "edits"],
      },
      {
        username: "alt_account_warfare",
        meaning: "Waging psychological warfare with a burner profile.",
        tags: ["alt account", "warfare", "fun"],
      },
      {
        username: "quiet_sniper_log",
        meaning: "Curating long-range headshot clips on Instagram.",
        tags: ["quiet sniper", "log", "montage"],
      },
      {
        username: "blindspot_flanker",
        meaning: "Always catching players looking the wrong direction.",
        tags: ["blindspot", "flanker", "fps"],
      },
      {
        username: "second_life_gamer",
        meaning: "Exploring new characters and playstyles on a fresh ID.",
        tags: ["second life", "fresh", "rpg"],
      },
      {
        username: "ghost_in_the_lobby",
        meaning: "Unnoticed until the victory screen flashes.",
        tags: ["ghost", "lobby", "win"],
      },
      {
        username: "aim_trainer_graduate",
        meaning: "500 hours on Kovaaks finally paying off.",
        tags: ["aim trainer", "dedication", "esports"],
      },
      {
        username: "subzero_reflexes",
        meaning: "Reacting to visual cues in sub-150 milliseconds.",
        tags: ["subzero", "reflexes", "fast"],
      },
      {
        username: "phantom_killstreak",
        meaning: "Racking up scorestreaks without being tagged.",
        tags: ["killstreak", "phantom", "cod"],
      },
      {
        username: "silent_operator_alt",
        meaning: "Clean military tactical styling for secondary profiles.",
        tags: ["silent operator", "military", "tactical"],
      },
      {
        username: "unregistered_hypercam",
        meaning: "Honoring 2007 era YouTube game tutorials.",
        tags: ["hypercam", "nostalgia", "funny"],
      },
      {
        username: "smurf_god_official",
        meaning: "Playful ironic royal title for a secondary account.",
        tags: ["smurf", "god", "gamer"],
      },
      {
        username: "casual.smurf.pro",
        meaning: "Relaxing in casual lobbies after winning championships.",
        tags: ["smurf", "casual", "gamer"],
      },
      {
        username: "noob.disguise.99",
        meaning: "Looking lost right before hitting an ace headshot.",
        tags: ["noob", "disguise", "clutch"],
      },
      {
        username: "ping.999.demon",
        meaning: "Winning firefights despite terrible server latency.",
        tags: ["ping", "latency", "demon"],
      },
      {
        username: "silent.flanker.x",
        meaning: "Creeping up behind sniper positions without sound.",
        tags: ["flanker", "silent", "tactical"],
      },
      {
        username: "pixel.burner.alt",
        meaning: "Secondary account purely for gameplay montage edits.",
        tags: ["pixel", "burner", "clips"],
      },
      {
        username: "stealth.respawn.pro",
        meaning: "Dropping back into action right behind enemy lines.",
        tags: ["stealth", "respawn", "fps"],
      },
      {
        username: "zero.recoil.sensi",
        meaning: "Spray pattern so tight it looks like a laser.",
        tags: ["recoil", "spray", "aim"],
      },
      {
        username: "loot.goblin.sub",
        meaning: "Secondary account hoarding legendary attachments.",
        tags: ["loot", "goblin", "hoarder"],
      },
      {
        username: "spawn.camper.god",
        meaning: "Locking down map exits with surgical precision.",
        tags: ["spawn camper", "tactical", "fps"],
      },
      {
        username: "undercover.carry.x",
        meaning: "Pretending to struggle until the final tiebreaker round.",
        tags: ["carry", "clutch", "tournament"],
      },
      {
        username: "tactical.potato.pro",
        meaning: "Humorous tactical handle for casual squad nights.",
        tags: ["potato", "tactical", "fun"],
      },
      {
        username: "lag.switch.legend",
        meaning: "Teleporting through combat encounters like a ninja.",
        tags: ["lag switch", "ninja", "humor"],
      },
      {
        username: "sub.account.master",
        meaning: "Secondary account that accidentally outranked main.",
        tags: ["sub account", "master", "ranked"],
      },
      {
        username: "ranked.sleeper.99",
        meaning: "Low tier badge, terrifying competitive mechanical speed.",
        tags: ["sleeper", "ranked", "mechanics"],
      },
      {
        username: "fps.phantom.god",
        meaning: "Phantom fragger appearing on killcams without warning.",
        tags: ["fps", "phantom", "frags"],
      },
      {
        username: "crosshair.god.alt",
        meaning: "Secondary profile with perfect crosshair placement.",
        tags: ["crosshair", "aim", "esports"],
      },
      {
        username: "aim.trainer.pro.x",
        meaning: "Kovaaks training paying off in competitive matches.",
        tags: ["aim trainer", "kovaaks", "aim"],
      },
      {
        username: "solo.queue.survivor",
        meaning: "Enduring ranked matchmaking with zero squad support.",
        tags: ["solo queue", "survivor", "ranked"],
      },
      {
        username: "quickscope.demon.in",
        meaning: "Instant bolt-action sniper headshots.",
        tags: ["quickscope", "sniper", "demon"],
      },
      {
        username: "bullet.whisperer.alt",
        meaning: "Landing wallbangs from predictions and game sense.",
        tags: ["wallbang", "game sense", "sniper"],
      },
      {
        username: "unranked.to.immortal",
        meaning: "Speedrunning a fresh account to top ranks.",
        tags: ["speedrun", "immortal", "ranked"],
      },
      {
        username: "smurf.syndicate.in",
        meaning: "Underground alliance of competitive secondary IDs.",
        tags: ["syndicate", "smurf", "clan"],
      },
      {
        username: "tactical.decoy.pro",
        meaning: "Baiting enemy utility so teammates can plant the bomb.",
        tags: ["decoy", "tactics", "teamwork"],
      },
      {
        username: "ghost.reloader.99",
        meaning: "Compulsively reloading after every single shot.",
        tags: ["reloader", "fps", "habit"],
      },
      {
        username: "respawn.phantom.x",
        meaning: "Returning with a vengeance on revenge missions.",
        tags: ["respawn", "revenge", "gamer"],
      },
      {
        username: "subzero.reflex.aim",
        meaning: "Reaction time measured in sub-120 milliseconds.",
        tags: ["subzero", "reflexes", "fast"],
      },
      {
        username: "smurf.account.official",
        meaning: "Direct and unashamed smurf gamer handle.",
        tags: ["smurf", "official", "gamer"],
      },
    ],
  },
  {
    id: "secret-rant",
    label: "Late Night Rants & Confessions",
    emoji: "🌙",
    description:
      "Unfiltered thoughts, 3am confessions, private vent handles, and safe emotional spaces protected from real-life acquaintances.",
    usernames: [
      {
        username: "3am.thoughts.vault",
        meaning: "Safe container for the chaotic honesty of late night.",
        tags: ["3am thoughts", "vault", "rant"],
      },
      {
        username: "unfiltered_vent_space",
        meaning: "Zero editing, pure emotional release.",
        tags: ["unfiltered", "vent", "confession"],
      },
      {
        username: "heavy.heart.echoes",
        meaning: "Letting emotional burdens reverberate safely.",
        tags: ["heavy heart", "echoes", "healing"],
      },
      {
        username: "silent.screams.page",
        meaning: "Giving visual voice to internal struggles.",
        tags: ["silent", "screams", "catharsis"],
      },
      {
        username: "midnight.epiphany",
        meaning: "Sudden clarity that only strikes while looking at stars.",
        tags: ["midnight", "epiphany", "deep"],
      },
      {
        username: "overthinking.vault",
        meaning: "Locking away spiral loops so they stop hurting.",
        tags: ["overthinking", "vault", "mind"],
      },
      {
        username: "whispers.in.the.dark",
        meaning: "Secrets you would never speak under daylight.",
        tags: ["whispers", "dark", "secret"],
      },
      {
        username: "confessions_at_dusk",
        meaning: "Sharing vulnerable truths as daylight fades.",
        tags: ["confessions", "dusk", "vulnerability"],
      },
      {
        username: "torn.diary.pages",
        meaning: "Thoughts too honest to keep bound in a book.",
        tags: ["torn pages", "diary", "raw"],
      },
      {
        username: "burning_letters_x",
        meaning: "Messages written for people who will never read them.",
        tags: ["burning letters", "unsaid", "heartbreak"],
      },
      {
        username: "solitude_notes_daily",
        meaning: "Observing human life from a safe emotional distance.",
        tags: ["solitude", "notes", "introvert"],
      },
      {
        username: "unsaid_feelings_box",
        meaning: "A private archive for emotions swallowed in silence.",
        tags: ["unsaid feelings", "box", "private"],
      },
      {
        username: "nightowl_rant_club",
        meaning: "For those whose brains only activate past midnight.",
        tags: ["night owl", "rant", "late night"],
      },
      {
        username: "lost_in_echoes_3am",
        meaning: "Wandering nostalgic memories when the house is still.",
        tags: ["lost", "echoes", "nostalgia"],
      },
      {
        username: "moonlit_confession",
        meaning: "Speaking truths to the moon without judgment.",
        tags: ["moonlit", "confession", "poetry"],
      },
      {
        username: "raw.emotions.hub",
        meaning: "A community corner for real, uncurated feelings.",
        tags: ["raw emotions", "hub", "support"],
      },
      {
        username: "shadow_diaries_3am",
        meaning: "Written under nightlamps with headphones on.",
        tags: ["shadow diaries", "music", "cozy"],
      },
      {
        username: "quiet.spiral.thoughts",
        meaning: "Capturing mental spirals before gently unknotting them.",
        tags: ["spiral", "thoughts", "mindful"],
      },
      {
        username: "candid_spill_page",
        meaning: "Spilling tea, grievances, and personal poetry.",
        tags: ["candid spill", "tea", "expressive"],
      },
      {
        username: "notes_to_nobody_x",
        meaning: "Letters addressed to no recipient in particular.",
        tags: ["notes", "nobody", "solitude"],
      },
      {
        username: "tearstained_pages_log",
        meaning: "Validating crying as an honest act of release.",
        tags: ["tears", "pages", "release"],
      },
      {
        username: "afterhours_confessional",
        meaning: "A private chapel for late night disclosures.",
        tags: ["afterhours", "confessional", "safe"],
      },
      {
        username: "silent_grief_diaries",
        meaning: "Honoring grief that cannot be posted on main feeds.",
        tags: ["grief", "diaries", "quiet"],
      },
      {
        username: "unfiltered_rage_vault",
        meaning: "Safe, private outlet for frustration and venting.",
        tags: ["rage", "vent", "catharsis"],
      },
      {
        username: "midnight_melancholia",
        meaning: "Sweet sadness that tastes like black coffee.",
        tags: ["midnight", "melancholy", "poetic"],
      },
      {
        username: "thoughts_i_swallowed",
        meaning: "Words you bit your tongue to avoid causing drama.",
        tags: ["swallowed words", "peace", "honest"],
      },
      {
        username: "echoes_of_yesterday",
        meaning: "Reflecting on versions of yourself that no longer exist.",
        tags: ["yesterday", "growth", "reflection"],
      },
      {
        username: "safe_space_to_rant",
        meaning: "Zero judgment, purely authentic self-expression.",
        tags: ["safe space", "rant", "community"],
      },
      {
        username: "the_unspoken_archive",
        meaning: "Catalog of things left unsaid to past loves.",
        tags: ["unspoken", "archive", "love"],
      },
      {
        username: "lonely_frequency_3am",
        meaning: "Broadcasting quiet empathy to other insomniacs.",
        tags: ["frequency", "insomnia", "empathy"],
      },
      {
        username: "quiet_dissolution",
        meaning: "Letting anger dissolve peacefully like sugar in tea.",
        tags: ["quiet", "dissolution", "peace"],
      },
      {
        username: "midnight_musings_box",
        meaning: "Notebook filled with fleeting deep philosophies.",
        tags: ["musings", "midnight", "ideas"],
      },
      {
        username: "paper_hearts_torn",
        meaning: "A fragile heart piecing itself back together.",
        tags: ["paper heart", "healing", "vulnerable"],
      },
      {
        username: "honest_spill_diaries",
        meaning: "Refusing to pretend that everything is okay.",
        tags: ["honest", "spill", "real"],
      },
      {
        username: "unopened_letters_vault",
        meaning: "Preserving letters you will never have the courage to send.",
        tags: ["unopened", "letters", "courage"],
      },
      {
        username: "3am_therapy_session",
        meaning: "Talking to yourself in the notes app until tears dry.",
        tags: ["3am", "therapy", "healing"],
      },
      {
        username: "shattered_facade",
        meaning: "Dropping the happy mask to reveal human truth.",
        tags: ["facade", "truth", "authenticity"],
      },
      {
        username: "nightmare_catcher_log",
        meaning: "Documenting strange dreams and nocturnal worries.",
        tags: ["nightmare", "catcher", "dreams"],
      },
      {
        username: "bittersweet_whispers",
        meaning: "Appreciating the beauty hidden within sad memories.",
        tags: ["bittersweet", "whispers", "memory"],
      },
      {
        username: "confession_box_secret",
        meaning: "Private diary kept under lock and biometric key.",
        tags: ["confession", "secret", "private"],
      },
      {
        username: "hollow_screams_echo",
        meaning: "Soundless frustration dissipating into cyberspace.",
        tags: ["hollow", "screams", "vent"],
      },
      {
        username: "solitary_thoughts_lab",
        meaning: "Dissecting why we feel the things we feel.",
        tags: ["solitary", "thoughts", "psychology"],
      },
      {
        username: "the_venting_closet",
        meaning: "Crying inside a closet so roommates don't worry.",
        tags: ["venting", "closet", "relatable"],
      },
      {
        username: "3am_rain_acoustics",
        meaning: "Listening to rainfall while drafting heartfelt thoughts.",
        tags: ["rain", "acoustics", "calm"],
      },
      {
        username: "raw_and_broken_notes",
        meaning: "Celebrating repair and honest emotional scars.",
        tags: ["raw", "broken", "kintsugi"],
      },
      {
        username: "shadows_of_my_mind",
        meaning: "Exploring the darker, more introspective corners of self.",
        tags: ["shadows", "mind", "introspective"],
      },
      {
        username: "quiet_rebellion_page",
        meaning: "Refusing societal pressure to perform toxic positivity.",
        tags: ["rebellion", "positivity", "real"],
      },
      {
        username: "tears_into_poetry",
        meaning: "Transforming difficult heartbreaks into lyrical art.",
        tags: ["tears", "poetry", "art"],
      },
      {
        username: "overloaded_brain_sys",
        meaning: "System reboot needed after too much stress.",
        tags: ["overloaded", "brain", "stress"],
      },
      {
        username: "night_drive_reflections",
        meaning: "Looking out the passenger window on empty highways.",
        tags: ["night drive", "reflections", "ambient"],
      },
      {
        username: "silent_struggles_safe",
        meaning: "A gentle reminder that struggling does not equal failing.",
        tags: ["struggles", "safe", "kindness"],
      },
      {
        username: "unfiltered_human_archive",
        meaning: "Being messy, being real, being genuinely alive.",
        tags: ["human", "unfiltered", "life"],
      },
      {
        username: "3am_echo_chamber",
        meaning: "Echoing your deepest inner dialogue into the void.",
        tags: ["3am", "echo chamber", "deep"],
      },
      {
        username: "candid_confessions_hub",
        meaning: "Sharing true stories without sugarcoating.",
        tags: ["candid", "confessions", "storytelling"],
      },
      {
        username: "last_light_musings",
        meaning: "Final thoughts recorded before sleep takes over.",
        tags: ["last light", "sleep", "peace"],
      },
      {
        username: "3am.thoughts.vault.x",
        meaning: "Safe container for late night emotional honesty.",
        tags: ["3am thoughts", "vault", "rant"],
      },
      {
        username: "unfiltered.vent.space.in",
        meaning: "Zero editing, raw confessions, safe release.",
        tags: ["unfiltered", "vent", "confession"],
      },
      {
        username: "heavy.heart.echoes.co",
        meaning: "Letting burdens resonate safely without judgment.",
        tags: ["heavy heart", "echoes", "healing"],
      },
      {
        username: "silent.screams.diaries",
        meaning: "Giving visual form to internal emotional battles.",
        tags: ["silent", "screams", "catharsis"],
      },
      {
        username: "midnight.epiphany.vault",
        meaning: "Clarity that only arrives while looking at stars.",
        tags: ["midnight", "epiphany", "clarity"],
      },
      {
        username: "overthinking.loops.log",
        meaning: "Locking away spiral loops so they stop hurting.",
        tags: ["overthinking", "loops", "mind"],
      },
      {
        username: "whispers.in.the.dark.x",
        meaning: "Secrets that would never be uttered in daylight.",
        tags: ["whispers", "dark", "secret"],
      },
      {
        username: "confessions.at.dusk.co",
        meaning: "Speaking vulnerable truths as daylight fades.",
        tags: ["confessions", "dusk", "vulnerability"],
      },
      {
        username: "torn.diary.pages.log",
        meaning: "Thoughts too honest to keep bound in a book.",
        tags: ["torn pages", "diary", "raw"],
      },
      {
        username: "burning.letters.vault",
        meaning: "Unsent letters written to people who broke your trust.",
        tags: ["burning letters", "unsent", "heartbreak"],
      },
      {
        username: "solitude.notes.archive",
        meaning: "Watching the world pass by from safe emotional distance.",
        tags: ["solitude", "notes", "distance"],
      },
      {
        username: "unsaid.feelings.box.in",
        meaning: "Archive for emotions swallowed to keep the peace.",
        tags: ["unsaid", "box", "peace"],
      },
      {
        username: "nightowl.rant.space",
        meaning: "For those whose minds only activate past midnight.",
        tags: ["night owl", "rant", "late night"],
      },
      {
        username: "lost.in.echoes.3am.x",
        meaning: "Wandering nostalgic hallways when the house is still.",
        tags: ["lost", "echoes", "nostalgia"],
      },
      {
        username: "moonlit.confession.hub",
        meaning: "Speaking truths to the moon without judgment.",
        tags: ["moonlit", "confession", "poetry"],
      },
      {
        username: "raw.emotions.vault.co",
        meaning: "A quiet space for real, uncurated feelings.",
        tags: ["raw emotions", "vault", "real"],
      },
      {
        username: "shadow.diaries.3am.x",
        meaning: "Notes typed in bed with headphones on.",
        tags: ["shadow diaries", "headphones", "music"],
      },
      {
        username: "quiet.spiral.thoughts.in",
        meaning: "Capturing mental spirals before gently untangling.",
        tags: ["spiral", "thoughts", "gentle"],
      },
      {
        username: "candid.spill.archive",
        meaning: "Spilling honest feelings and raw poetry.",
        tags: ["candid spill", "poetry", "expressive"],
      },
      {
        username: "notes.to.nobody.vault",
        meaning: "Letters addressed to nobody in particular.",
        tags: ["notes", "nobody", "solitude"],
      },
      {
        username: "tearstained.pages.archive",
        meaning: "Validating tears as a healthy act of release.",
        tags: ["tears", "release", "healing"],
      },
      {
        username: "afterhours.confessional.x",
        meaning: "A private shelter for late night emotional disclosures.",
        tags: ["afterhours", "confessional", "safe"],
      },
      {
        username: "silent.grief.diaries.co",
        meaning: "Honoring quiet sorrow away from public feeds.",
        tags: ["grief", "diaries", "quiet"],
      },
      {
        username: "unfiltered.rage.safe",
        meaning: "Safe outlet for releasing frustration and anger.",
        tags: ["rage", "vent", "catharsis"],
      },
      {
        username: "midnight.melancholia.log",
        meaning: "Gentle sadness that feels like rain on roofs.",
        tags: ["midnight", "melancholy", "rain"],
      },
      {
        username: "thoughts.i.swallowed.in",
        meaning: "Words held back to avoid unnecessary friction.",
        tags: ["swallowed", "peace", "honest"],
      },
      {
        username: "safe.space.to.rant.x",
        meaning: "100% judgment-free space for honest venting.",
        tags: ["safe space", "rant", "authentic"],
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
  title: "350+ Instagram Fake Account Names (2026) – Burner Handles",
  description:
    "Find 350+ clever Instagram fake account names & fake account names for Instagram. Copy aesthetic spam, finsta, ghost & burner handles in 1 click.",
  canonical: "https://www.biosstyle.com/usernames/instagram-fake-account-names",
  keywords: [
    "instagram fake account names",
    "fake account names for instagram",
    "fake name for instagram",
    "fake account username",
    "spam account names for instagram",
    "finsta names",
    "secret instagram usernames",
  ],
};

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "512+ Handles · Updated 2026",
    titlePrimary: "Instagram Fake Account Names",
    titleSecondary: "Aesthetic, Burner & Ghost Handles",
    subheading:
      "Stay anonymous or run a secret photo dump with 350+ creative Instagram fake account names across ghost alts, finsta vibes, and stealth stalker-proof handles.",
    stats: [
      { value: "512+", label: "Burner Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "👻",
      title: "Adopt Technical & Minimalist Prefixes",
      text: "Terms like null, void, cipher, and specter give your account an untraceable, abstract mystery without using your real name.",
    },
    {
      icon: "📸",
      title: "Aesthetic Finsta Photo Dumps",
      text: "For casual secondary dumps, pair relaxed everyday nouns with photography cues (e.g. blurry.snaps, disposable.film, coffee.scraps).",
    },
    {
      icon: "🎭",
      title: "Use Ironic & Sarcastic Humor",
      text: "Self-aware handles like definitely_not_stalking_u or certified_lurker_pro break the ice and signal that your burner is all in good fun.",
    },
    {
      icon: "🔒",
      title: "Clean Punctuation Over Numbers",
      text: "Single dots (.) or underscores (_) preserve high-end aesthetics far better than cluttered birth years or repetitive numbers.",
    },
  ],

  faqs: [
    {
      question: "What are the best instagram fake account names for privacy?",
      answer:
        "The best fake account names use abstract concepts, technical terms, or funny disclaimers that completely detach your profile from your real name, phone contacts, or mutual acquaintances. Tap any handle in our directory to copy it instantly.",
    },
    {
      question: "Why do people create fake accounts or finstas on Instagram?",
      answer:
        "Users create secondary accounts (finstas or burner profiles) to share unedited camera roll dumps, follow niche meme or hobby pages, or browse quietly without feeling social pressure to maintain a curated main aesthetic.",
    },
    {
      question: "Can people find my real identity through a fake account name?",
      answer:
        "Instagram only displays your public handle and display name. To stay completely anonymous, disable 'Similar Account Suggestions' and turn off 'Sync Contacts' in your Instagram Privacy settings.",
    },
    {
      question: "Are these fake account names for instagram free to use?",
      answer:
        "Yes! Every single handle on BiosStyle is 100% free to copy, tweak, and use for your secondary profiles, finstas, and creative alt accounts.",
    },
  ],

  relatedPages: [
    {
      href: "/usernames/unique-instagram-usernames",
      title: "Unique Instagram Usernames",
      emoji: "🌟",
      description: "Rare untranslatable words & creative handles",
    },
    {
      href: "/usernames/aesthetic-instagram-usernames",
      title: "Aesthetic Instagram Usernames",
      emoji: "✨",
      description: "Soft, poetic & moody username ideas",
    },
    {
      href: "/usernames/stylish-instagram-usernames",
      title: "Stylish Instagram Usernames",
      emoji: "🎩",
      description: "VIP fancy font & high-fashion handles",
    },
    {
      href: "/usernames/attitude-instagram-usernames",
      title: "Attitude Instagram Usernames",
      emoji: "🔥",
      description: "Savage, dominant & fearless handles",
    },
    {
      href: "/usernames/instagram-usernames-for-boys",
      title: "Instagram Names for Boys",
      emoji: "🌙",
      description: "Attitude, sigma & cool handles for boys",
    },
  ],

  seoIntro: {
    title: "350+ Instagram Fake Account Names (2026) – Burner & Finsta Handles",
    paragraphs: [
      "Creating a secondary profile gives you the freedom to share candid photo dumps, explore hobbies without social pressure, or browse quietly away from acquaintances. Choosing the best instagram fake account names ensures your secondary identity remains creative, stylish, and completely untraceable.",
      "Whether you are looking for aesthetic finsta concepts, sarcastic meme burners, or clever fake account names for instagram, our handpicked directory provides hundreds of stealth options. Copy your favorite handle in one tap and protect your privacy with ease.",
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
