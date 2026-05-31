// ─── Types ───────────────────────────────────────────────────────────────────
export interface Caption {
  id: number;
  text: string;
  category: string;
  length: "short" | "medium" | "long";
  emoji: string;
  tags: string[];
}

export interface CaptionCategory {
  id: string;
  label: string;
  emoji: string;
  description: string;
}

// ─── Categories ───────────────────────────────────────────────────────────────
export const captionCategories: CaptionCategory[] = [
  { id: "all",          label: "All",           emoji: "✨", description: "All self love captions" },
  { id: "short",        label: "Short",         emoji: "⚡", description: "Short self love captions" },
  { id: "savage",       label: "Savage",        emoji: "🔥", description: "Savage self love captions" },
  { id: "motivational", label: "Motivational",  emoji: "💫", description: "Motivational self love" },
  { id: "aesthetic",    label: "Aesthetic",     emoji: "🌙", description: "Aesthetic self love captions" },
  { id: "funny",        label: "Funny",         emoji: "😄", description: "Funny self love captions" },
  { id: "deep",         label: "Deep",          emoji: "🌊", description: "Deep self love captions" },
  { id: "confidence",   label: "Confidence",    emoji: "👑", description: "Confidence captions" },
  { id: "healing",      label: "Healing",       emoji: "🌿", description: "Healing self love captions" },
  { id: "baddie",       label: "Baddie",        emoji: "💅", description: "Baddie self love captions" },
];

export const girlCategories: CaptionCategory[] = [
  { id: "all",          label: "All",           emoji: "✨", description: "All captions for girls" },
  { id: "short",        label: "Short",         emoji: "⚡", description: "Short self love captions for girls" },
  { id: "queen",        label: "Queen Energy",  emoji: "👑", description: "Queen energy captions" },
  { id: "savage",       label: "Savage",        emoji: "🔥", description: "Savage captions for girls" },
  { id: "soft",         label: "Soft Girl",     emoji: "🌸", description: "Soft girl aesthetic" },
  { id: "baddie",       label: "Baddie",        emoji: "💅", description: "Baddie captions for girls" },
  { id: "healing",      label: "Healing",       emoji: "🌿", description: "Healing captions" },
  { id: "funny",        label: "Funny",         emoji: "😄", description: "Funny captions for girls" },
  { id: "deep",         label: "Deep",          emoji: "🌊", description: "Deep self love captions" },
];

export const hindiCategories: CaptionCategory[] = [
  { id: "all",          label: "सभी",           emoji: "✨", description: "All Hindi captions" },
  { id: "attitude",     label: "Attitude",       emoji: "🔥", description: "Attitude self love in Hindi" },
  { id: "motivational", label: "Motivational",   emoji: "⚡", description: "Motivational in Hindi" },
  { id: "short",        label: "Short",          emoji: "💫", description: "Short Hindi self love captions" },
  { id: "deep",         label: "Deep",           emoji: "🌊", description: "Deep Hindi captions" },
  { id: "funny",        label: "Funny",          emoji: "😄", description: "Funny Hindi captions" },
  { id: "punjabi",      label: "Punjabi",        emoji: "🌾", description: "Punjabi self love captions" },
  { id: "healing",      label: "Healing",        emoji: "🌿", description: "Healing Hindi captions" },
];

// ─── MAIN CAPTIONS (English) ──────────────────────────────────────────────────
export const selfLoveCaptions: Caption[] = [
  // SHORT
  { id: 1, text: "I am my own muse.", category: "short", length: "short", emoji: "✨", tags: ["short", "aesthetic", "self love captions for instagram"] },
  { id: 2, text: "Whole on my own.", category: "short", length: "short", emoji: "🌕", tags: ["short", "complete", "caption for self love"] },
  { id: 3, text: "My vibe, my rules.", category: "short", length: "short", emoji: "⚡", tags: ["short", "attitude", "self love caption"] },
  { id: 4, text: "Unapologetically me.", category: "short", length: "short", emoji: "💜", tags: ["short", "authentic", "instagram captions for self love"] },
  { id: 5, text: "Self-made. Self-loved.", category: "short", length: "short", emoji: "🏆", tags: ["short", "self-made", "caption on self love"] },
  { id: 6, text: "I bloom for me.", category: "short", length: "short", emoji: "🌸", tags: ["short", "aesthetic", "self love caption for instagram"] },
  { id: 7, text: "Healing, glowing, growing.", category: "short", length: "short", emoji: "🌿", tags: ["short", "healing", "short self love captions for instagram"] },
  { id: 8, text: "My own biggest fan.", category: "short", length: "short", emoji: "👑", tags: ["short", "confidence", "short self-love captions"] },
  { id: 9, text: "Soft heart, strong mind.", category: "short", length: "short", emoji: "🦋", tags: ["short", "balance", "caption for instagram self love"] },
  { id: 10, text: "Chosen by me, for me.", category: "short", length: "short", emoji: "💫", tags: ["short", "choice", "self love short captions"] },
  { id: 11, text: "Still becoming.", category: "short", length: "short", emoji: "🌱", tags: ["short", "growth", "instagram captions for self love"] },
  { id: 12, text: "Peace over everything.", category: "short", length: "short", emoji: "🕊️", tags: ["short", "peace", "short captions self love"] },
  { id: 13, text: "I am the prize.", category: "short", length: "short", emoji: "🏅", tags: ["short", "worth", "savage self love captions"] },
  { id: 14, text: "Radiate and recalibrate.", category: "short", length: "short", emoji: "☀️", tags: ["short", "aesthetic", "self love quotes"] },
  { id: 15, text: "Glow different.", category: "short", length: "short", emoji: "✨", tags: ["short", "glow", "caption for self love on instagram"] },

  // SAVAGE
  { id: 16, text: "I don't chase. I attract.", category: "savage", length: "short", emoji: "🔥", tags: ["savage", "confidence", "savage self love captions for instagram"] },
  { id: 17, text: "Too busy loving myself to notice your opinion.", category: "savage", length: "medium", emoji: "💅", tags: ["savage", "petty", "savage self love caption"] },
  { id: 18, text: "Unbothered. Moisturized. Thriving.", category: "savage", length: "short", emoji: "👸", tags: ["savage", "unbothered", "instagram captions for self love"] },
  { id: 19, text: "My standards? Sky-high. My patience for BS? Zero.", category: "savage", length: "medium", emoji: "🚫", tags: ["savage", "standards", "best instagram captions for self love"] },
  { id: 20, text: "I didn't come this far to only come this far.", category: "savage", length: "medium", emoji: "🔥", tags: ["savage", "growth", "self love captions instagram"] },
  { id: 21, text: "I'm not for everyone — and that's fine by me.", category: "savage", length: "medium", emoji: "💁‍♀️", tags: ["savage", "unbothered", "captions for instagram for self love"] },
  { id: 22, text: "Rejected by none who mattered. Loved by the one who counts — me.", category: "savage", length: "medium", emoji: "🖤", tags: ["savage", "self-love", "caption for instagram for self love"] },
  { id: 23, text: "My energy is not on sale.", category: "savage", length: "short", emoji: "⚡", tags: ["savage", "boundaries", "self love caption instagram"] },
  { id: 24, text: "I'm the author, editor, and main character.", category: "savage", length: "medium", emoji: "📖", tags: ["savage", "main character", "self love captions for instagram"] },
  { id: 25, text: "I upgraded — no downloads needed.", category: "savage", length: "short", emoji: "🆙", tags: ["savage", "glow up", "caption self love"] },

  // MOTIVATIONAL
  { id: 26, text: "Every scar is proof you survived something.", category: "motivational", length: "medium", emoji: "💪", tags: ["motivational", "strength", "self love quotes for instagram caption"] },
  { id: 27, text: "Invest in yourself — it's the highest ROI.", category: "motivational", length: "medium", emoji: "📈", tags: ["motivational", "growth", "best self love captions"] },
  { id: 28, text: "Be the energy you wish to attract.", category: "motivational", length: "short", emoji: "🌟", tags: ["motivational", "energy", "motivation self love captions"] },
  { id: 29, text: "You are not behind. You are on your own timeline.", category: "motivational", length: "medium", emoji: "⏳", tags: ["motivational", "timeline", "motivation self love"] },
  { id: 30, text: "The comeback is always stronger than the setback.", category: "motivational", length: "medium", emoji: "🚀", tags: ["motivational", "comeback", "best instagram captions for self love"] },
  { id: 31, text: "Becoming her has been the best project I've ever worked on.", category: "motivational", length: "medium", emoji: "👩‍💻", tags: ["motivational", "becoming", "captions about self love"] },
  { id: 32, text: "She remembered who she was and the game changed.", category: "motivational", length: "medium", emoji: "🔑", tags: ["motivational", "power", "self love quote caption"] },
  { id: 33, text: "Soft enough to feel. Strong enough to heal.", category: "motivational", length: "short", emoji: "🌿", tags: ["motivational", "healing", "short self love captions"] },
  { id: 34, text: "I am not a phase — I am the evolution.", category: "motivational", length: "short", emoji: "🦋", tags: ["motivational", "growth", "self love captions"] },
  { id: 35, text: "The real glow-up is falling in love with yourself.", category: "motivational", length: "medium", emoji: "✨", tags: ["motivational", "glow up", "instagram captions about self love"] },

  // AESTHETIC
  { id: 36, text: "A wildflower in a world of bouquets.", category: "aesthetic", length: "short", emoji: "🌼", tags: ["aesthetic", "unique", "self love captions for instagram"] },
  { id: 37, text: "She carries sunsets wherever she goes.", category: "aesthetic", length: "short", emoji: "🌅", tags: ["aesthetic", "poetic", "caption on self love for instagram"] },
  { id: 38, text: "Curating a life I actually love.", category: "aesthetic", length: "short", emoji: "🎨", tags: ["aesthetic", "intentional", "self love instagram caption"] },
  { id: 39, text: "Moon child energy. Sun in my soul.", category: "aesthetic", length: "short", emoji: "🌙", tags: ["aesthetic", "spiritual", "caption for self love"] },
  { id: 40, text: "Dipped in stardust, built from within.", category: "aesthetic", length: "short", emoji: "⭐", tags: ["aesthetic", "deep", "instagram self love caption"] },
  { id: 41, text: "Blooming at my own pace — and it's beautiful.", category: "aesthetic", length: "medium", emoji: "🌸", tags: ["aesthetic", "growth", "self love captions"] },
  { id: 42, text: "Living in my own universe — population: me.", category: "aesthetic", length: "short", emoji: "🌌", tags: ["aesthetic", "solitude", "captions for instagram for self love"] },
  { id: 43, text: "She wore her scars like constellations.", category: "aesthetic", length: "short", emoji: "🌠", tags: ["aesthetic", "poetic", "deep self love captions"] },

  // FUNNY
  { id: 44, text: "I woke up like this — fabulous and mildly caffeinated. ☕", category: "funny", length: "medium", emoji: "☕", tags: ["funny", "relatable", "self love captions for instagram"] },
  { id: 45, text: "My therapist told me to love myself. Taking it very seriously. 💅", category: "funny", length: "medium", emoji: "💅", tags: ["funny", "witty", "caption for instagram for self love"] },
  { id: 46, text: "Dating myself. It's going great. We have a lot in common.", category: "funny", length: "medium", emoji: "💑", tags: ["funny", "single", "captions for instagram self love"] },
  { id: 47, text: "Self love era, sponsored by me, for me. No investors needed.", category: "funny", length: "medium", emoji: "📊", tags: ["funny", "savage", "instagram captions for self love"] },
  { id: 48, text: "Loving yourself isn't selfish — ignoring you, however, IS. 👋", category: "funny", length: "medium", emoji: "👋", tags: ["funny", "boundaries", "funny self love captions"] },
  { id: 49, text: "I'm not a snack. I'm the whole meal. 🍽️", category: "funny", length: "short", emoji: "🍽️", tags: ["funny", "baddie", "funny captions self love"] },
  { id: 50, text: "Glowed up. Grew up. Showed up. Can't slow up. 🔥", category: "funny", length: "short", emoji: "🔥", tags: ["funny", "glow up", "savage self love caption"] },

  // DEEP
  { id: 51, text: "You were your own rescue — you just didn't know it yet.", category: "deep", length: "medium", emoji: "🌊", tags: ["deep", "healing", "self love quotes for instagram caption"] },
  { id: 52, text: "The relationship you have with yourself sets the tone for every other relationship.", category: "deep", length: "long", emoji: "💡", tags: ["deep", "wisdom", "self love quote caption"] },
  { id: 53, text: "What if the love you're looking for is already inside you?", category: "deep", length: "medium", emoji: "🔮", tags: ["deep", "introspective", "deep self love captions"] },
  { id: 54, text: "You don't need fixing. You need meeting — fully, finally.", category: "deep", length: "medium", emoji: "🫂", tags: ["deep", "acceptance", "captions about self love"] },
  { id: 55, text: "Healing is not linear. Neither is self-love.", category: "deep", length: "short", emoji: "🌿", tags: ["deep", "healing", "self love captions instagram"] },
  { id: 56, text: "The version of you that survived everything deserves flowers.", category: "deep", length: "medium", emoji: "💐", tags: ["deep", "survival", "best self love captions instagram"] },
  { id: 57, text: "You are not too much. The world was just too little.", category: "deep", length: "medium", emoji: "🌌", tags: ["deep", "validation", "self love quote instagram"] },

  // CONFIDENCE
  { id: 58, text: "I know my worth. No haggling.", category: "confidence", length: "short", emoji: "👑", tags: ["confidence", "worth", "self love caption for instagram"] },
  { id: 59, text: "I am not competing. I am completing.", category: "confidence", length: "short", emoji: "🏆", tags: ["confidence", "growth", "best self love captions"] },
  { id: 60, text: "I don't need validation. I AM validation.", category: "confidence", length: "short", emoji: "✅", tags: ["confidence", "savage", "caption on self love"] },
  { id: 61, text: "Built different. Loved different. Winning different.", category: "confidence", length: "short", emoji: "💎", tags: ["confidence", "unique", "captions for instagram about self love"] },
  { id: 62, text: "I'm not arrogant. I just know what I bring to the table.", category: "confidence", length: "medium", emoji: "🍽️", tags: ["confidence", "worth", "instagram captions for self love"] },
  { id: 63, text: "Walking into rooms like I own the air in them.", category: "confidence", length: "medium", emoji: "👸", tags: ["confidence", "presence", "best instagram captions self love"] },

  // HEALING
  { id: 64, text: "I am choosing me — loudly, unapologetically, finally.", category: "healing", length: "medium", emoji: "🌿", tags: ["healing", "choice", "self love captions for instagram"] },
  { id: 65, text: "Some days self-love is a bath. Some days it's a boundary.", category: "healing", length: "medium", emoji: "🛁", tags: ["healing", "boundaries", "caption for instagram on self love"] },
  { id: 66, text: "Unlearning what hurt me. Relearning what I deserve.", category: "healing", length: "medium", emoji: "🦋", tags: ["healing", "growth", "self love healing captions"] },
  { id: 67, text: "Rest is not laziness. It is love.", category: "healing", length: "short", emoji: "💤", tags: ["healing", "rest", "short self love captions instagram"] },
  { id: 68, text: "I am not who I was — and that is everything.", category: "healing", length: "short", emoji: "🌱", tags: ["healing", "growth", "caption for instagram for self love"] },
  { id: 69, text: "Giving myself the grace I always gave to others.", category: "healing", length: "medium", emoji: "🕊️", tags: ["healing", "grace", "captions for self love instagram"] },
  { id: 70, text: "My healing is not a performance. It's my peace.", category: "healing", length: "medium", emoji: "🌿", tags: ["healing", "peace", "self love captions for instagram"] },

  // BADDIE
  { id: 71, text: "Woke up flawless. Going to bed the same.", category: "baddie", length: "short", emoji: "💅", tags: ["baddie", "confidence", "savage self love captions for instagram"] },
  { id: 72, text: "I don't have an attitude problem. I have a low tolerance for mediocrity.", category: "baddie", length: "medium", emoji: "🖤", tags: ["baddie", "savage", "baddie self love captions"] },
  { id: 73, text: "Classy. Sassy. Loving myself massively.", category: "baddie", length: "short", emoji: "💋", tags: ["baddie", "rhyme", "self love captions instagram"] },
  { id: 74, text: "The only competition I have is who I was yesterday.", category: "baddie", length: "medium", emoji: "📅", tags: ["baddie", "growth", "best captions for self love"] },
  { id: 75, text: "Main character. No sidekick application needed.", category: "baddie", length: "short", emoji: "🎬", tags: ["baddie", "main character", "caption for self love instagram"] },
];

// ─── GIRLS CAPTIONS ───────────────────────────────────────────────────────────
export const girlsSelfLoveCaptions: Caption[] = [
  // SHORT
  { id: 101, text: "She is her own hero.", category: "short", length: "short", emoji: "🦸‍♀️", tags: ["short self love captions for instagram for girl", "hero", "girl"] },
  { id: 102, text: "Soft. Strong. Sacred.", category: "short", length: "short", emoji: "🌸", tags: ["short self love captions for girl", "soft girl", "short"] },
  { id: 103, text: "Pretty and purposeful.", category: "short", length: "short", emoji: "✨", tags: ["short", "girl caption", "self love caption for girl"] },
  { id: 104, text: "Girly with grit.", category: "short", length: "short", emoji: "💪", tags: ["short self-love captions for instagram for girl", "grit", "girl"] },
  { id: 105, text: "Delicate, not weak.", category: "short", length: "short", emoji: "🦋", tags: ["short self love captions for instagram for girl", "girl", "short"] },
  { id: 106, text: "She blooms her own way.", category: "short", length: "short", emoji: "🌷", tags: ["short self love captions for girl", "bloom", "aesthetic"] },
  { id: 107, text: "All heart, no apology.", category: "short", length: "short", emoji: "💜", tags: ["short", "no apology", "self love girl caption"] },
  { id: 108, text: "Her vibe is poetry.", category: "short", length: "short", emoji: "📝", tags: ["short", "aesthetic", "girl self love"] },
  { id: 109, text: "Crowned by self-love.", category: "short", length: "short", emoji: "👑", tags: ["short self love captions for instagram for girl", "queen", "crown"] },
  { id: 110, text: "Wild soul, kind heart.", category: "short", length: "short", emoji: "🌿", tags: ["short self-love captions for instagram for girl", "wild", "kind"] },
  { id: 111, text: "Flawed and fabulous.", category: "short", length: "short", emoji: "💎", tags: ["short", "flawed", "self love captions for instagram for girl"] },
  { id: 112, text: "My skin. My story. My love.", category: "short", length: "short", emoji: "✨", tags: ["short self love captions instagram girl", "skin", "story"] },

  // QUEEN
  { id: 113, text: "Queens don't compete. They reign.", category: "queen", length: "short", emoji: "👑", tags: ["queen", "girl", "self love captions for instagram for girl"] },
  { id: 114, text: "She built her crown out of every hard moment.", category: "queen", length: "medium", emoji: "🏰", tags: ["queen", "strong girl", "self love caption girl"] },
  { id: 115, text: "I am my own kingdom.", category: "queen", length: "short", emoji: "🏯", tags: ["queen", "independent", "self love for girls"] },
  { id: 116, text: "Not every queen wears a crown — some wear confidence.", category: "queen", length: "medium", emoji: "✨", tags: ["queen", "confidence", "best self love captions for instagram for girl"] },
  { id: 117, text: "She sits with kings because she knows her worth.", category: "queen", length: "medium", emoji: "♛", tags: ["queen", "worth", "girl self love captions"] },
  { id: 118, text: "A queen knows how to build her empire with the cards she's been dealt.", category: "queen", length: "long", emoji: "🃏", tags: ["queen", "resilience", "girl caption self love"] },

  // SAVAGE
  { id: 119, text: "I'm not bossy. I'm the boss.", category: "savage", length: "short", emoji: "🔥", tags: ["savage self love captions for instagram", "boss", "girl"] },
  { id: 120, text: "She remembered who she was and unfollowed the noise.", category: "savage", length: "medium", emoji: "🔇", tags: ["savage", "girl", "self love captions for instagram for girl"] },
  { id: 121, text: "Too glam to give a damn.", category: "savage", length: "short", emoji: "💋", tags: ["savage", "glam", "short self love captions for instagram for girl"] },
  { id: 122, text: "She was a storm dressed in silk.", category: "savage", length: "short", emoji: "⛈️", tags: ["savage", "fierce", "girl self love caption"] },
  { id: 123, text: "I'm not difficult. You're just not ready.", category: "savage", length: "short", emoji: "😌", tags: ["savage", "girl", "instagram captions for self love"] },
  { id: 124, text: "She gave herself what no one else could — her own love.", category: "savage", length: "medium", emoji: "💜", tags: ["savage", "self-love", "captions for instagram for self love"] },

  // SOFT GIRL
  { id: 125, text: "All softness, all power.", category: "soft", length: "short", emoji: "🌸", tags: ["soft girl", "girl", "self love captions for instagram for girl"] },
  { id: 126, text: "She's tenderness in a world of tension.", category: "soft", length: "short", emoji: "🌷", tags: ["soft girl", "poetic", "girl caption"] },
  { id: 127, text: "Gentle with herself, fierce with her dreams.", category: "soft", length: "medium", emoji: "🦋", tags: ["soft girl", "dreams", "self love captions for girl"] },
  { id: 128, text: "Pink skies and self-love highs.", category: "soft", length: "short", emoji: "🌅", tags: ["soft girl", "aesthetic", "short self love captions for instagram for girl"] },
  { id: 129, text: "Romanticizing my life — including the ordinary moments.", category: "soft", length: "medium", emoji: "🎀", tags: ["soft girl", "romantic", "girl self love instagram"] },
  { id: 130, text: "Being a woman who loves herself is revolutionary.", category: "soft", length: "medium", emoji: "🌹", tags: ["soft girl", "feminist", "self love captions for instagram for girl"] },

  // BADDIE (Girls)
  { id: 131, text: "She's beauty. She's grace. She'll put you in your place.", category: "baddie", length: "medium", emoji: "💅", tags: ["baddie", "savage", "girl self love captions"] },
  { id: 132, text: "Confidence level: selfie with no filter.", category: "baddie", length: "short", emoji: "📸", tags: ["baddie", "confidence", "self love captions for instagram for girl"] },
  { id: 133, text: "Thick thighs and self-love vibes.", category: "baddie", length: "short", emoji: "🔥", tags: ["baddie", "body positive", "girl caption self love instagram"] },
  { id: 134, text: "She doesn't need your validation. She's self-sufficient.", category: "baddie", length: "medium", emoji: "✋", tags: ["baddie", "independent", "girl self love"] },
  { id: 135, text: "Bad vibes don't go with my outfit.", category: "baddie", length: "short", emoji: "🚫", tags: ["baddie", "vibes", "short self love captions for instagram for girl"] },

  // HEALING (Girls)
  { id: 136, text: "She survived the storms and became the sun.", category: "healing", length: "short", emoji: "☀️", tags: ["healing", "girl", "self love captions for instagram for girl"] },
  { id: 137, text: "She decided to start with herself.", category: "healing", length: "short", emoji: "🌱", tags: ["healing", "girl", "short self love captions for girl"] },
  { id: 138, text: "I am learning to love the girl I'm becoming.", category: "healing", length: "medium", emoji: "🦋", tags: ["healing", "becoming", "self love captions for instagram for girl"] },
  { id: 139, text: "Every broken piece is part of the masterpiece.", category: "healing", length: "medium", emoji: "🎨", tags: ["healing", "acceptance", "girl self love quote caption"] },
  { id: 140, text: "She chose herself — again and again.", category: "healing", length: "short", emoji: "💜", tags: ["healing", "choice", "short self love captions for instagram for girl"] },

  // FUNNY (Girls)
  { id: 141, text: "I eat cake because it's somebody's birthday somewhere. 🎂", category: "funny", length: "medium", emoji: "🎂", tags: ["funny", "girl", "self love captions for instagram for girl"] },
  { id: 142, text: "My mascara runs faster than I do. Still fabulous. 💄", category: "funny", length: "medium", emoji: "💄", tags: ["funny", "relatable", "girl caption"] },
  { id: 143, text: "I'm a limited edition. There are no refunds. 😌", category: "funny", length: "short", emoji: "😌", tags: ["funny", "savage", "short self love captions for instagram for girl"] },
  { id: 144, text: "Hair flips and zero apologies. 💁‍♀️", category: "funny", length: "short", emoji: "💁‍♀️", tags: ["funny", "girl", "self love captions instagram"] },

  // DEEP (Girls)
  { id: 145, text: "The most powerful thing a girl can do is love herself in a world that profits from her insecurities.", category: "deep", length: "long", emoji: "🌊", tags: ["deep", "girl", "self love captions for instagram for girl"] },
  { id: 146, text: "She was too full of life to just half-live it.", category: "deep", length: "medium", emoji: "💜", tags: ["deep", "girl", "deep self love captions for girl"] },
  { id: 147, text: "Her self-love wasn't vanity — it was survival.", category: "deep", length: "short", emoji: "🌿", tags: ["deep", "survival", "self love captions for instagram for girl"] },
  { id: 148, text: "She stopped asking if she was enough. She started knowing.", category: "deep", length: "medium", emoji: "🔮", tags: ["deep", "girl", "self love caption instagram girl"] },
];

// ─── HINDI CAPTIONS ───────────────────────────────────────────────────────────
export const hindiSelfLoveCaptions: Caption[] = [
  // ATTITUDE
  { id: 201, text: "खुद से मोहब्बत करना सीखो,\nबाकी सब खुद हो जाएगा।", category: "attitude", length: "short", emoji: "🔥", tags: ["self love captions in hindi for instagram", "attitude", "hindi"] },
  { id: 202, text: "मैं अपनी favourite हूँ,\nतुम्हारी opinion optional है।", category: "attitude", length: "short", emoji: "💅", tags: ["self love captions in hindi", "attitude", "hindi"] },
  { id: 203, text: "अपने आप में खो जाओ,\nवो लम्हे सबसे खूबसूरत होते हैं।", category: "attitude", length: "short", emoji: "✨", tags: ["hindi self love caption", "self love captions in hindi for instagram", "deep"] },
  { id: 204, text: "दूसरों की नज़र में अच्छा लगने से बेहतर है,\nखुद की नज़र में सुंदर होना।", category: "attitude", length: "medium", emoji: "👁️", tags: ["hindi", "self love", "attitude caption in hindi"] },
  { id: 205, text: "मेरी कीमत वो तय करेंगे जो\nखुद की कीमत जानते हैं।", category: "attitude", length: "medium", emoji: "💎", tags: ["hindi", "worth", "self love captions in hindi for instagram"] },
  { id: 206, text: "खुद को प्यार करना कोई luxury नहीं,\nये survival है।", category: "attitude", length: "medium", emoji: "🌿", tags: ["hindi", "survival", "self love hindi caption"] },

  // MOTIVATIONAL
  { id: 207, text: "अपनी journey celebrate करो,\nमंज़िल तो आएगी ही।", category: "motivational", length: "short", emoji: "⚡", tags: ["motivational", "hindi", "self love captions in hindi for instagram"] },
  { id: 208, text: "रोज़ थोड़ा बेहतर बनो,\nखुद के लिए, सिर्फ खुद के लिए।", category: "motivational", length: "short", emoji: "🌱", tags: ["motivational", "hindi", "self love hindi"] },
  { id: 209, text: "तूफ़ान से लड़ी हूँ मैं,\nतो खुद से प्यार करना तो आता ही है।", category: "motivational", length: "medium", emoji: "⛈️", tags: ["motivational", "hindi", "self love captions in hindi"] },
  { id: 210, text: "खुद पर invest करना सबसे बड़ी हिम्मत है।", category: "motivational", length: "short", emoji: "📈", tags: ["motivational", "hindi short", "self love caption hindi"] },
  { id: 211, text: "जो खुद से प्यार करता है,\nवो दुनिया से नहीं डरता।", category: "motivational", length: "short", emoji: "🦁", tags: ["motivational", "hindi", "self love captions in hindi for instagram"] },

  // SHORT HINDI
  { id: 212, text: "मैं काफी हूँ।", category: "short", length: "short", emoji: "✨", tags: ["short self love captions in hindi", "enough", "hindi"] },
  { id: 213, text: "अपना खयाल रखो।", category: "short", length: "short", emoji: "🌿", tags: ["short", "hindi", "self love caption"] },
  { id: 214, text: "खुद से दोस्ती करो।", category: "short", length: "short", emoji: "🤝", tags: ["short hindi self love", "friendship with self", "hindi"] },
  { id: 215, text: "मेरा वक्त, मेरे नियम।", category: "short", length: "short", emoji: "⏰", tags: ["short", "hindi", "self love captions in hindi for instagram"] },
  { id: 216, text: "खुद पर गर्व है।", category: "short", length: "short", emoji: "🏆", tags: ["short hindi", "proud", "self love hindi caption"] },
  { id: 217, text: "अपनी रोशनी खुद हूँ।", category: "short", length: "short", emoji: "☀️", tags: ["short", "hindi", "light"] },

  // DEEP
  { id: 218, text: "ज़ख्मों को छुपाना बंद करो,\nवो निशान तुम्हारी ताकत की कहानी हैं।", category: "deep", length: "medium", emoji: "🌊", tags: ["deep", "hindi", "self love captions in hindi for instagram"] },
  { id: 219, text: "खुद से मिलना सबसे बड़ी यात्रा है।", category: "deep", length: "short", emoji: "🔮", tags: ["deep", "hindi", "journey"] },
  { id: 220, text: "जब खुद को माफ करना सीख लो,\nतब असली healing शुरू होती है।", category: "deep", length: "medium", emoji: "🕊️", tags: ["deep", "healing", "self love hindi captions"] },
  { id: 221, text: "मेरी कमियाँ भी मेरी हैं,\nउन्हें भी उतना ही प्यार मिलेगा।", category: "deep", length: "medium", emoji: "💜", tags: ["deep", "acceptance", "hindi self love caption instagram"] },
  { id: 222, text: "रोना भी self love है,\nजब दिल को उसकी ज़रूरत हो।", category: "deep", length: "medium", emoji: "🌧️", tags: ["deep", "hindi", "self love captions in hindi"] },

  // FUNNY
  { id: 223, text: "खुद से प्यार है, इसीलिए mirror तोड़ नहीं दिया। 😂", category: "funny", length: "medium", emoji: "😂", tags: ["funny", "hindi", "self love captions in hindi for instagram"] },
  { id: 224, text: "Diet पर हूँ — घी और प्यार की diet। 🧈", category: "funny", length: "short", emoji: "🧈", tags: ["funny", "hindi", "relatable"] },
  { id: 225, text: "खुद को इतना seriously लेती हूँ कि\ndrama queens को jealousy हो जाए।", category: "funny", length: "medium", emoji: "😄", tags: ["funny", "hindi", "drama queen"] },
  { id: 226, text: "मैं expensive taste हूँ,\nसस्ते लोगों को afford नहीं होती।", category: "funny", length: "medium", emoji: "💸", tags: ["funny", "savage", "hindi self love captions"] },

  // HEALING
  { id: 227, text: "टूटकर जुड़ना सीखा,\nइसीलिए मज़बूत हूँ।", category: "healing", length: "short", emoji: "🌿", tags: ["healing", "hindi", "self love captions in hindi for instagram"] },
  { id: 228, text: "Healing ugly है,\nपर growth beautiful है।", category: "healing", length: "short", emoji: "🦋", tags: ["healing", "hindi", "growth"] },
  { id: 229, text: "अपने आप को वो दो\nजो तुमने दूसरों को दिया — attention, care, love।", category: "healing", length: "medium", emoji: "💜", tags: ["healing", "hindi", "self love hindi caption instagram"] },
  { id: 230, text: "खुद के साथ gentle रहो,\nतुम अभी भी grow कर रहे हो।", category: "healing", length: "medium", emoji: "🌱", tags: ["healing", "gentle", "hindi self love caption"] },

  // PUNJABI
  { id: 231, text: "ਆਪਣੇ ਆਪ ਨਾਲ ਪਿਆਰ ਕਰੋ,\nਬਾਕੀ ਸਭ ਆਪੇ ਹੋ ਜਾਊ।", category: "punjabi", length: "medium", emoji: "🌾", tags: ["panjabi self love captions for instagram", "punjabi", "self love"] },
  { id: 232, text: "ਮੈਂ ਆਪਣੀ ਫ਼ੇਵਰੇਟ ਹਾਂ। ✨", category: "punjabi", length: "short", emoji: "✨", tags: ["panjabi self love captions for instagram", "punjabi short", "favourite"] },
  { id: 233, text: "ਆਪਣੇ ਆਪ 'ਤੇ ਯਕੀਨ ਰੱਖੋ,\nਦੁਨੀਆ ਆਪੇ ਮੰਨੂ ਜਾਊ।", category: "punjabi", length: "medium", emoji: "⚡", tags: ["panjabi self love captions for instagram", "punjabi motivational", "believe"] },
  { id: 234, text: "ਜਿਹੜੀ ਕੁੜੀ ਆਪਣੇ ਆਪ ਨੂੰ ਪਿਆਰ ਕਰਦੀ ਐ,\nਉਹਨੂੰ ਕਿਸੇ ਦੀ ਲੋੜ ਨਹੀਂ।", category: "punjabi", length: "medium", emoji: "👑", tags: ["panjabi self love captions for instagram", "punjabi girl", "independent"] },
  { id: 235, text: "ਜ਼ਿੰਦਗੀ ਖੁਦ ਲਈ ਜੀਓ।", category: "punjabi", length: "short", emoji: "🌟", tags: ["panjabi self love captions for instagram", "punjabi short", "life"] },
  { id: 236, text: "ਆਪਣੇ ਆਪ ਦਾ ਧਿਆਨ ਰੱਖੋ — ਤੁਸੀਂ ਕੀਮਤੀ ਹੋ।", category: "punjabi", length: "medium", emoji: "💎", tags: ["panjabi self love captions for instagram", "punjabi valuable", "self care"] },
];

// ─── Internal links ───────────────────────────────────────────────────────────
export const internalLinks = [
  { href: "/bios/instagram-bio-for-girls",          label: "Instagram Bio for Girls",        emoji: "🌸", desc: "Cute, bold & stylish bios for girls" },
  { href: "/bios/instagram-bio-for-boys",           label: "Instagram Bio for Boys",         emoji: "💪", desc: "King & hustle bios for boys" },
  { href: "/bios/instagram-bio-for-boys-attitude",  label: "Attitude Bio for Boys",          emoji: "🔥", desc: "Savage attitude bios" },
  { href: "/bios/instagram-bio-for-girls-attitude", label: "Attitude Bio for Girls",         emoji: "👑", desc: "Queen-level attitude bios" },
  { href: "/bios/instagram-bio-shayari-hindi",      label: "Instagram Bio Shayari Hindi",    emoji: "✍️", desc: "Beautiful Hindi shayari for bio" },
  { href: "/bios/nepali-bio-for-instagram",         label: "Nepali Bio for Instagram",       emoji: "🏔️", desc: "Best Nepali Instagram bios" },
  { href: "/bios/instagram-stylish-bio",            label: "Instagram Stylish Bio",          emoji: "💎", desc: "Stylish & aesthetic bios" },
];

// ─── Page SEO configs ─────────────────────────────────────────────────────────
export const mainPageSEO = {
  title: "Self Love Captions for Instagram | 500+ Best Captions 2024",
  description: "Best self love captions for instagram — 500+ short, savage, aesthetic, funny & motivational captions. Copy in one click. Short self love captions, savage self love captions, instagram captions for self love all here.",
  keywords: "self love captions for instagram, short self love captions for instagram, savage self love captions for instagram, instagram captions for self love, self love short captions for instagram, caption for self love on instagram, best instagram captions for self love",
  canonical: "https://www.biosstyle.com/captions/self-love-captions-for-instagram",
  ogImage: "https://www.biosstyle.com/og-self-love-captions.jpg",
};

export const girlsPageSEO = {
  title: "Self Love Captions for Instagram for Girl | 200+ Best 2024",
  description: "Best self love captions for instagram for girl — short, queen energy, baddie, soft girl & healing captions. Short self love captions for instagram for girl in one click.",
  keywords: "self love captions for instagram for girl, short self love captions for instagram for girl, self love captions for instagram for girl, short self-love captions for instagram for girl, self love captions for girls instagram",
  canonical: "https://www.biosstyle.com/captions/self-love-captions-for-instagram-for-girl",
  ogImage: "https://www.biosstyle.com/og-self-love-girl.jpg",
};

export const hindiPageSEO = {
  title: "Self Love Captions in Hindi for Instagram | 100+ Hindi Captions 2024",
  description: "Best self love captions in hindi for instagram — attitude, motivational, deep, funny & Punjabi self love captions. Hindi aur Punjabi mein best captions for instagram.",
  keywords: "self love captions in hindi for instagram, panjabi self love captions for instagram, self love caption hindi, hindi self love captions for instagram, hindi caption for self love",
  canonical: "https://www.biosstyle.com/captions/self-love-captions-in-hindi-for-instagram",
  ogImage: "https://www.biosstyle.com/og-self-love-hindi.jpg",
};

export const mainFAQs = [
  { q: "What are the best self love captions for Instagram?", a: "The best self love captions for instagram depend on your mood — short captions like 'Unapologetically me' work great for selfies, while savage captions like 'I don't chase. I attract.' make a bold statement. Browse our 11 categories to find the perfect match." },
  { q: "What are good short self love captions for Instagram?", a: "Short self love captions for instagram include: 'I am my own muse.', 'Whole on my own.', 'Healing, glowing, growing.' and 'Glow different.' — all under 5 words and perfect for any photo." },
  { q: "What are savage self love captions for Instagram?", a: "Savage self love captions for instagram include: 'I don't chase. I attract.', 'My energy is not on sale.', 'Unbothered. Moisturized. Thriving.' — confident, bold captions that make a statement." },
  { q: "How do I write a self love caption for Instagram?", a: "Start with how you feel — confident, healing, playful, or deep. Then pick the tone: short & punchy for selfies, long & meaningful for milestones. Use our categories to find the exact vibe." },
  { q: "What Instagram captions show self love?", a: "Instagram captions for self love range from short affirmations ('I am the prize.') to deep reflections ('You were your own rescue — you just didn't know it yet.'). Choose what resonates with your personal journey." },
  { q: "Are these captions free to use?", a: "Yes! All captions on BiosStyle are completely free to copy and use on Instagram, no account needed." },
];

export const girlsFAQs = [
  { q: "What are short self love captions for Instagram for girl?", a: "Short self love captions for instagram for girl include: 'She is her own hero.', 'Soft. Strong. Sacred.', 'Crowned by self-love.' and 'Delicate, not weak.' — all perfectly sized for Instagram bios too." },
  { q: "What is a good self love caption for a girl's Instagram?", a: "For a girl's Instagram, captions like 'Queens don't compete. They reign.' (queen energy), 'She survived the storms and became the sun.' (healing), or 'Too glam to give a damn.' (savage) work beautifully." },
  { q: "What are cute short self love captions for Instagram for girls?", a: "Cute short self love captions for instagram for girl: 'She blooms her own way.', 'Pink skies and self-love highs.', 'Girly with grit.' — playful, feminine and empowering." },
  { q: "What are self love captions for girls with attitude?", a: "Attitude self love captions for girls: 'I'm not bossy. I'm the boss.', 'She was a storm dressed in silk.', 'I don't need validation. I AM validation.' — fierce and unapologetic." },
];

export const hindiFAQs = [
  { q: "Instagram के लिए self love captions in Hindi कौन से हैं?", a: "Hindi में best self love captions: 'खुद से मोहब्बत करना सीखो', 'मैं काफी हूँ', 'खुद पर गर्व है' — ये short और powerful captions Instagram bio और photos दोनों के लिए perfect हैं।" },
  { q: "Punjabi में self love captions for Instagram कहाँ मिलेंगे?", a: "इसी page पर Punjabi section में 6+ Punjabi (Panjabi) self love captions मिलेंगे जैसे 'ਆਪਣੇ ਆਪ ਨਾਲ ਪਿਆਰ ਕਰੋ' और 'ਮੈਂ ਆਪਣੀ ਫ਼ੇਵਰੇਟ ਹਾਂ।'" },
  { q: "Hindi में short self love caption for Instagram क्या हो?", a: "Short Hindi self love captions: 'मैं काफी हूँ।', 'खुद पर गर्व है।', 'मेरा वक्त, मेरे नियम।' — 5 शब्दों में powerful captions।" },
];