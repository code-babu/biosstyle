import type { CollectionPageData, ContentCategory, AccentColor } from "@/types/content";

export type AttitudeBioCategory = {
  id: string;
  title: string;
  emoji: string;
  description: string;
  bios: { text: string; vibe?: string; tags?: string[]; translation?: string }[];
};

export type RelatedPage = {
  href: string;
  title: string;
  emoji: string;
  description: string;
};

export const girlsAttitudeBioCategories: AttitudeBioCategory[] = [
  {
    id: "queen-energy",
    title: "Queen Energy & Royal Authority Bios",
    emoji: "👸",
    description: "Unapologetic queen attitude bio for Instagram for girl with royal confidence",
    bios: [
      {
        text: "Crowned in resilience, reigning in self-respect, sovereign for life. 👑\nNever waiting for approval from the crowd.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Her nobility is not for sale, her loyalty is not for rent. 💎\nLiving by royal principles only.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't look back; the view from the summit is too magnificent. 🏔️\nSovereign altitude.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Wearing her dignity like an imperial silk gown. 👸\nGraceful, grounded, and undeniably powerful.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A queen's decree: forgive the past, dominate the future, cherish peace. 📜\nSovereign law.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She commands loyalty because she honors truth in every word. 💎\nGolden integrity.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not an imitation of royalty; the living, breathing essence of it. 👑\nPure majesty.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Her court is quiet, her empire is expanding, her crown is fixed. 🏰\nUnshakable reign.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Standing in her sovereignty, walking in her light, ruling in peace. 🌟\nSupreme queen.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Crown polished by perseverance, throne secured by pure grit. 👸\nLong live the queen.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A queen's worth is never determined by a peasant's opinion. 👑\nHead held high, standards held higher.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Commanding the room without ever having to raise my voice. 👸\nTrue royal presence speaks for itself.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Crowned in confidence, draped in dignity, reigning with purpose. 💎\nMy throne was built with my own hands.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Royalty is how you carry yourself when everything around you collapses. 🏛️\nUnshakable posture, sovereign peace.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A queen knows when to speak, when to listen, and when to strike. ⚡\nStrategic moves only.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Crown heavy, spine of steel, heart of pure gold. 👑\nI bow only to my creator and my own standards.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Ruling my reality with an iron hand wrapped in silk velvet. 👸\nElegance fused with fierce authority.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I don't need a seat at their table; I am the head of my own banquet. 🏰\nSovereign female leadership.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Her empire was founded on resilience, vision, and self-belief. 💎\nWatch the queen ascend.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is an attitude, sovereignty is an everyday lifestyle. 👑\nLiving majestically on my own terms.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A queen never explains her decree to spectators. 📜\nPower moves executed in royal silence.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Wearing dignity like armor, humility like a necklace, and confidence like a crown. 👸\nImperial grace.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not born to be ordinary; sculpted for historic sovereignty. 🏛️\nWalking into rooms like an empress.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens build kingdoms out of the bricks thrown at their character. 🧱👑\nMasterpiece of perseverance.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "My crown doesn't tilt for anyone's fragile insecurity. 💎\nUnapologetically royal and proud.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Dignity before popularity, sovereignty before conformity. 👑\nA lady of supreme royal distinction.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Leading from the front line of my own life. 👸\nFearless heart, noble intentions, unstoppable force.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A queen protects her realm and enriches those who serve truth. 🏰\nLoyalty rewarded, treachery expelled.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Monarch of her own destiny, author of her own royal decrees. 📜\nNo puppet strings attached.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Living with imperial ambition and monk-like composure. 💎\nChaos kneels before my inner calm.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Walking through valleys like a conqueror, holding court like a queen. 👑\nRegal stride in every step.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "The crown was earned through fire, struggle, and silent triumph. 👸\nNobody handed me this reign.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A queen stays calm because she already knows the ending of the war. ⚡\nVictory is preordained.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "You cannot dethrone a woman whose throne is inside her own soul. 🏛️\nInternal sovereignty.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Pure nobility in speech, sovereign strength in action. 💎\nSetting the gold standard for queens.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I don't look back; empresses keep their gaze fixed on new horizons. 🌅\nForward imperial march.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Her crown sparkles brightest when she lifts other women to greatness. 👑\nTrue queen sisterhood.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A lady of supreme class and unbreakable royal character. 👸\nUntouchable by low frequencies.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "My presence shifts the entire room's atmosphere effortlessly. ⚡\nRegal energy radiating outwards.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Built from royal fabric, seasoned with trials, draped in triumph. 💎\nA monarch in modern times.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Sovereignty means having full ownership of your time, peace, and soul. 👑\nComplete independence.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A queen never begs for recognition; history carves her name naturally. 🏛️\nLegacy etched in stone.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Hold your head so high that the crown feels as light as a feather. 👸\nNatural born ruler.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Her empire expands every time they count her out of the race. 📈\nUnderestimate the queen at your peril.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Living royally means refusing to engage with low-minded disputes. 🔒\nAbove the petty fray.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Crowned by conviction, shielded by honor, blessed with wisdom. 💎\nA queen's holy trinity.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She commands loyalty because she gives respect where respect is due. 👑\nNoble authority in action.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "The crown is not a fashion accessory; it is a sacred responsibility. 👸\nLeading with deep purpose.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Sovereign woman walking with an undeniable imperial cadence. 🏛️\nHeads turn, respect follows.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "You cannot break what was forged in the royal fires of adversity. ⚡\nIndestructible empress.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A queen's decree: never compromise your nobility for quick applause. 📜\nAuthentic sovereignty.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Living in the penthouse of self-respect and royal elevation. 💎\nFar above the common ground.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Her stride is poetry, her mindset is supremacy, her crown is eternal. 👑\nVisual royal majesty.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Ruler of her thoughts, commander of her emotions, queen of her life. 👸\nSupreme self-mastery.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A lady who needs no validation because she knows her royal lineage. 🏛️\nDeeply rooted dignity.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Dressed in quiet power, crowned in supreme confidence. 💎\nHer reign is just beginning.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A queen never lowers her standards; the world must rise to meet her. 👑\nNon-negotiable height.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Built an empire where self-love is law and toxicity is treason. 🏰\nProtected sanctuary.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "The throne belongs to the woman who refused to stay down when hit. ⚡\nResilient royal warrior.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Walking into destiny with the calm posture of an ancient empress. 👸\nTimeless monarch.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Her smile is gracious, her boundaries are electric, her crown is solid gold. 💎\nRoyal perfection.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Sovereign female energy that cannot be bought, copied, or silenced. 👑\nOne of one forever.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A queen does not chase shadows; she illuminates the whole court. 🌟\nRadiant imperial light.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Holding court with grace, ruling with wisdom, loving with honor. 🏛️\nThe noble woman.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Her crown is invisible to fools, but blindingly bright to legends. 💎\nOnly kings recognize queens.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Standing tall in her sovereign power, unapologetic in her majesty. 👸\nComplete queen energy.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "A woman who crowns herself every morning before stepping into the world. 👑\nDaily royal coronation.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Her nobility is woven into her speech, her manners, and her boundaries. 📜\nBespoke female royalty.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "The empire is expanding, the crown is polished, the queen is focused. 🏛️\nHistoric reign underway.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Crowned in resilience, reigning in peace, sovereign for eternity. 💎\nUndisputed queen.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
    ],
  },
  {
    id: "savage-comebacks",
    title: "Savage & Sassy Comeback Bios",
    emoji: "🔥",
    description: "Fierce, sarcastic, and sharp clapback bios for bold girls",
    bios: [
      {
        text: "I don't hold grudges; I hold assets and let karma collect the debt. 📈\nKarma never misses.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Your negative opinion is officially out of stock in my reality. 🚫\nSold out forever.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Too bad you mistook my silence for submission; it was pure calculation. ♟️\nCalculated strike.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I am the storm that washes away all your cheap excuses. 🌊\nClean slate.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Smile like a sweetheart, negotiate like a shark. 🦈\nBusiness is closed, darling.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "You cannot break a woman who rebuilds herself every single morning. 🔨\nInvincible spirit.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I don't need to chase what is already looking for me. 🧲\nMagnetic presence.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Your gossip is free publicity; send the invoice to your own insecurity. 💸\nFree PR.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Too expensive for your low-budget conversation. 🏷️\nPremium edition.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Red lipstick applied, haters silenced, victory secured in high definition. 💋\nGame over.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "My level? You'd need an elevator and a lifetime of savings. 📈💅\nNot your average girl · not your backup plan.\nHandle with care or don't handle at all.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I am not rude. I am just unfiltered and allergic to your drama. 🚫\nYour opinion didn't make the cut for my budget this year.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "You wanted a villain? Congratulations, grab some popcorn and take notes. 🍿🎬\nPlaying the antagonist with absolute perfection.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Don't study me, honey. You won't graduate and the tuition is too high. 🎓\nToo rare for your common curriculum.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I don't hold grudges. I hold people accountable and replace them in silence. 🚪\nDoors lock from the inside.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Too bad my self-worth doesn't fluctuate with your mood swings. 💅\nRock solid at the summit.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I'm not for everyone, and that's the greatest compliment I could ask for. 💎\nStrictly invitation-only.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Your text was read, evaluated, laughed at, and left on delivered. 📵\nTime is expensive, babe.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Don't mistake my silence for weakness; thunder strikes without asking permission. ⚡\nLethal stillness.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I forgot more about class today than you will learn in a lifetime. 👠\nSavage in silk.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "You left me in the cold, so I returned as the entire blizzard. ❄️\nEnjoy the frostbite.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I didn't lose you; you lost a once-in-a-lifetime opportunity. 📊\nCheck the final scoreboard.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Too pretty to be petty, but savage enough to finish what you started. 💅\nWatch the masterclass.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "My tolerance for fake energy is currently sitting at absolute zero. 🧊\nCold and unbothered.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "You cannot compete with someone who isn't even looking in your direction. 🕶️\nToo busy ascending.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Sweet as sugar until you step out of line; then watch the temperature plummet. ❄️\nDangerous sweetness.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I'm the plot twist you weren't smart enough to prepare for. 📖\nRuining your narrative.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Don't flatter yourself, babe. You weren't a lesson, just a bad commercial. 📺\nChannel changed.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "My lip gloss is popping, my standards are soaring, your chances are zero. 💄\nZero percent chance.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I don't need luck when my comeback is engineered with precision. 🎯\nFlawless counterstrike.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Sassy, classy, and entirely out of your tax bracket. 💸\nToo rich for cheap talk.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "If my confidence offends you, feel free to wear a blindfold. 🙈\nI won't dim my spotlight.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "You burned the bridge? Great, I just bought the island and chartered a boat. 🛥️\nBigger moves.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Not everyone's cup of tea? Good, I'm top-shelf tequila with a lime twist. 🍹\nToo strong for you.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I don't chase butterflies; I build empires that make them irrelevant. 🏛️\nFocus on the throne.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Your insults bounce off like rubber; my results cut through like diamonds. 💎\nBulletproof ego.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I didn't change; I just upgraded my software and deleted your access. 💻\nAccess denied forever.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Smile like an angel, clap back like a ruthless CEO. 💼\nBusiness is strictly personal.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "You talk behind my back because you're in the perfect position to admire the view. 🍑\nStay back there.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I am the storm that was promised to those who broke their loyalty. ⛈️\nExpect no mercy.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Cut off negative energy with the precision of a surgeon's blade. 🔪\nClean surgical cut.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Don't come around asking for light when you were cheering for my darkness. 💡\nKeep the shadows.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "My standards are in the stratosphere; sorry you couldn't breathe the air. 🚀\nAltitude sickness.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I don't compete with duplicates when I'm holding the original blueprint. 📐\nOne of one.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Too focused on multiplying assets to acknowledge your desperate noise. 📈\nWinning in quiet.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Keep your two cents; I'm dealing exclusively in high-value gold. 🪙\nNo cheap change.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I gave you the benefit of the doubt and you proved you were a mistake. ❌\nError corrected.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "The girl you underestimated is now running the entire show. 🎬\nTake your front-row seat.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I don't play mind games; I play checkmate on the first move. ♟️\nGame over, honey.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Your opinion of me is none of my business and even less of my concern. 💅\nUnbothered queen.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I am the danger you whispered about when you thought I wasn't listening. ⚠️\nSurprise, darling.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Too real for fake applause, too rare for common appreciation. 💎\nPrivate luxury.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "You wanted drama? Sorry, my schedule only has room for revenue and peace. 💰\nSchedule full.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I replace people like old phone cases: quick, clean, and without regret. 📱\nNew case, fresh look.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Don't speak on my name unless you're prepared to pay for the publicity. 📢\nTrademarked energy.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Sharp eyeliner, sharper tongue, deadliest execution in the room. 💄\nLethal beauty.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I was built to outlast your petty games and your temporary crew. 🛡️\nIronclad stamina.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "You cannot dim a woman who generates her own electricity. ⚡\nSelf-powered powerhouse.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "My silence is a luxury you can no longer afford to hear. 🤫\nSilence is golden.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Too high-altitude for your low-frequency complaints. 🦅\nFlying with eagles.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I don't follow trends; I make statements that you'll copy next season. 👗\nTrendsetter forever.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Broke your own heart trying to play with a master strategist. 💔\nCheckmate delivered.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Keep barking at the moon; the moon doesn't even know you exist. 🌕\nCelestial indifference.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I am the comeback they pray never happens. 🚀\nStronger than ever.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Too bad for you, my patience expired and my ambition doubled. 📈\nDoubled down.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Don't ask for a second round when you got knocked out in the first. 🥊\nOne round victory.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "My vibe is custom-tailored; don't try to wear what doesn't fit your frame. 🧵\nCustom cut.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Smiling at your attempts because I know how this chapter ends. 📖\nSpoiler: I win.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "You tried to break me and ended up breaking your own reputation. 🔨\nSelf-inflicted wound.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I don't need revenge; watching you stumble is entertainment enough. 🍿\nPure entertainment.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Too sharp to handle, too smooth to stop. Sassy and undefeated. ⚡\nUnstoppable force.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "My comeback will be televised in high-definition glory. 📺\nTune in and weep.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "Never beg for attention when you were born to command total respect. 👑\nCommanding presence.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "I am the whole storm, not just a passing drizzle. 🌩️\nBrace for impact.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
      {
        text: "End of discussion, end of debate, victory sealed with red lipstick. 💋\nFinal mic drop.",
        vibe: "Savage",
        tags: ["savage", "attitude", "clapback"],
      },
    ],
  },
  {
    id: "unbothered-energy",
    title: "Unbothered & Zero Drama Bios",
    emoji: "⚡",
    description: "Peaceful, thriving, and drama-free attitude bios for girls",
    bios: [
      {
        text: "Thriving in the quiet lane of peace and self-discovery. 🌿\nLife is sweet when you detach.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Minding my own blessings, sipping cold tea, ignoring the world's race. 🍵\nZen living.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "So peaceful inside that outside chaos simply bounces off. 🛡️\nPeace shield.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Not available for low-vibration gossip or temporary drama. 🔕\nDo not disturb.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Living gently, sleeping soundly, loving deeply in private. 🤍\nPrivate bliss.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "My happiness is on auto-pilot; zero turbulence allowed. ✈️\nSmooth flight.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Unbothered by yesterday's delays; today is flowing smoothly. 🌊\nGentle flow.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "A calm heart is the most expensive piece of jewelry I own. 💎\nPriceless peace.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Zero arguments, zero headaches, maximum tranquility. 🧘‍♀️\nTotal zen.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Floating above the noise, anchored in pure serenity. 🕊️\nPermanently unbothered.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Unbothered. Moisturised. Thriving in my own private lane. 🌿✨\nMy peace of mind is too expensive to gamble on petty drama.\nProtecting my energy with zero apologies.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "No drama, no noise, just quiet elevation and high standards. 🧘‍♀️\nSilent moves over loud explanations every single time.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Too peaceful to argue, too busy to care about gossip. 🌸\nLiving in my own curated sanctuary.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Filtered out the nonsense, kept the blessings, moving in grace. 🕊️\nCalm is my supreme superpower.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "My happiness is an inside job, fully insured and untouchable. 🔒\nNobody holds the keys to my peace.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Sitting back, sipping iced matcha, watching the world stress over trivia. 🍵\nZen mode permanently engaged.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Not angry, not bitter, just completely detached and elevated. ☁️\nFloating above low frequencies.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "I don't participate in arguments where the prize is a headache. 💆‍♀️\nChoosing silence and sleep.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Living at a frequency where low vibrations cannot survive. 📻\nCrystal clear reception.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "My boundary wall is ten feet high and decorated with flowers. 🌸\nProtected and pretty.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Unsubscribed from your chaos, muted your drama, thriving in stillness. 🔕\nTotal digital detox.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "When you are truly secure, other people's opinions sound like background wind. 🍃\nBlowing right past.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "I have nowhere to rush and nobody to prove anything to. ⏳\nLiving at my own natural pace.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Zero energy wasted on people who only want to misunderstand. 🚪\nDoor closed softly.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Surrounded by peace, grounded in gratitude, floating in tranquility. 🌊\nTranquil soul.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "My favorite pastime: minding my own business and stacking my own wins. 💼\nFocused inward.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "So unbothered they think I'm heartless; I just have high standards. 💎\nSelective warmth.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "A quiet room, a clean space, an untroubled conscience: ultimate wealth. 🏡\nRich in stillness.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Letting things flow naturally without forcing any conversation. 🌿\nNatural stream.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "I choose what enters my mind with the same care as my diet. 🥗\nPure mental health.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Too relaxed to engage in competitions I already retired from. 🛋️\nRetired champion.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Peace is my priority, self-care is my routine, thriving is my baseline. 🛁\nSpa day for soul.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "If it costs me my peace, it is too expensive, regardless of the label. 🏷️\nNon-negotiable peace.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Walking through chaos like I have noise-canceling headphones on my soul. 🎧\nSoulful calm.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "I don't react; I observe, understand, and quietly step backward. 🚶‍♀️\nGraceful exit.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "My inner garden is blooming because I stopped watering dead weeds. 🌷\nFresh bloom.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Gentle on the outside, completely anchored within. ⚓\nUnmovable anchor.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Unbothered by what didn't work out; everything is clearing space for the best. 🌌\nTrusting timing.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Living soft, loving deep, keeping my circle microscopic. 🔬\nMicro circle, macro peace.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Silence is my favorite response to foolishness. 🤫\nGolden stillness.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "I don't hold grudges; I hold boundaries that keep toxic people out. 🧱\nSolid boundary.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Breathing in absolute tranquility, exhaling yesterday's clutter. 🌬️\nClean breathing.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Sleeping peacefully every night because my conscience is clear as glass. 🛌\nGlass clear mind.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Too grounded in my truth to be swayed by passing opinions. 🌳\nDeep roots.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Choosing sunlight, fresh fruit, quiet mornings, and unbroken focus. 🍓\nSweet mornings.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "I don't match petty energy; I neutralize it with pure calm. 🕊️\nNeutralizing calm.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Unapologetically selfish with my time, attention, and inner peace. ⏳\nSacred time.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "When they talk, I listen to the music of my own growth instead. 🎵\nGrowth symphony.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Completely at home within my own skin. No external validation needed. 🤍\nAt home inside.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Not competing, not comparing, just quietly watering my own lawn. 🌱\nGreen grass.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "A drama-free existence is the highest form of self-love. 💖\nLoving myself first.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Floating above the storm on clouds of pure contentment. ☁️\nHigh altitude calm.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "I don't chase after people; the right ones walk beside me naturally. 🚶‍♀️🚶‍♂️\nNatural alignment.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "My calm presence irritates those who survive on chaos. ⚡\nUnapologetic peace.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Protecting my smile like family jewels. 💎\nJewel of joy.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Living so peacefully that stress forgot my address completely. 📬\nAddress unknown to worry.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "No rush, no panic, no drama. Everything arrives right on schedule. 📅\nDivine schedule.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Unbothered queen sipping her tea while the world runs in circles. ☕\nTea time tranquility.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "I don't attend fights I didn't schedule. 🥊\nSchedule clear.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "My energy is too sacred to spend on temporary arguments. 🕯️\nSacred flame.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Content with simple days, slow evenings, and deep unbroken rest. 🌙\nDeep rest.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Smiling gently because I know none of this petty noise matters. 😊\nGentle smile.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "I found my peace and locked the gate behind me. 🗝️\nGate locked tight.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Living gently, laughing freely, staying entirely unbothered. 🌸\nGentle laughter.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Too busy counting blessings to count anyone's flaws. 🤲\nBlessings counter.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "A soft heart, an uncluttered mind, an unbothered spirit. 🤍\nTrinity of peace.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Watching the sunset wash away whatever didn't serve me today. 🌅\nSunset cleanse.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Detached from the outcome, deeply in love with the peace of today. 🕊️\nPresent peace.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "I let people be wrong about me; my energy is too precious to defend. 🛡️\nNo defense needed.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Living in the serene lane of life where drama is strictly banned. 🚫\nDrama free zone.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Quietly sipping water, minding my own business, watching my life expand. 💧\nExpanding life.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "My peace is fortified with self-respect and daily gratitude. 🏰\nFortified peace.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Unbothered posture, glowing skin, peaceful soul. 🌟\nGlowing within.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "The world can spin; my center remains completely still. 🌀\nStill center.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
      {
        text: "Thriving in silence, anchored in peace, unbothered forever. 💎\nPermanent unbothered.",
        vibe: "Unbothered",
        tags: ["unbothered", "peace", "girls attitude"],
      },
    ],
  },
  {
    id: "high-value",
    title: "High-Value Woman & Mindset Bios",
    emoji: "💎",
    description: "Executive presence, high standards, and ambitious female mindset bios",
    bios: [
      {
        text: "She speaks with conviction, loves with integrity, and walks with poise. 💎\nHigh-value signature.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Financial literacy, emotional intelligence, and spiritual depth. 📚\nThe high-value trinity.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A woman of substance who invests in knowledge and inner wealth. 🧠\nAppreciating mind.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Her standards are not meant to be understood by everyone. 🔒\nHigh-altitude criteria.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Independent, articulate, grounded, and unapologetically ambitious. 🏛️\nExecutive presence.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "She does not negotiate her value; she simply lets buyers walk away. 💼\nPriceless presence.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Generational wealth, generational peace, generational grace. 🏡\nBuilding for tomorrow.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Knowing your worth is the single greatest shield a woman can carry. 🛡️\nImpenetrable armor.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A lady who brings strategic value and soulful peace to the table. 🤝\nComplete partner.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Living at the intersection of high standards and deep kindness. 👑\nHigh-value royalty.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "High standards, higher morals, and an executive female mindset. 💼💎\nI don't lower my price for anyone who can't afford the value.\nInvesting in myself daily.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Emotional maturity is my ultimate flex. 🧠✨\nI communicate clearly, love deeply, and walk away cleanly.\nHigh-value woman by design.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Building an empire, curating my circle, elevating my mind. 🏛️\nNot looking for a sponsor; I am the enterprise.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Standards so high they filter out 99% of meaningless distractions. 🛡️\nPreserving energy for what counts.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A woman who knows her worth never discounts her presence. 💎\nPriceless asset.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Financial independence, spiritual grounding, intellectual curiosity. 📚\nThe modern high-value trinity.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "I don't seek attention; I command deep, lasting respect through character. 👑\nRespect over applause.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Curating my life like a blue-chip portfolio: quality assets only. 📈\nBlue-chip woman.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "She speaks with wisdom, walks with poise, and plans with precision. ♟️\nMaster strategist.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A high-value woman elevates every room she steps into. 🌟\nNatural elevation.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Manners of a lady, mind of a CEO, heart of a protector. 💼\nUnbeatable combination.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "I don't chase after opportunities; I build capability until opportunities knock. 🚪\nPrepared for greatness.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Self-sufficient, emotionally secure, and completely unshakeable. 💎\nRock solid foundation.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Investing in assets, reading books, cultivating deep stillness. 📖\nHigh caliber routine.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Her standards are not up for negotiation or compromise. 🔒\nNon-negotiable bar.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A woman of substance in a world obsessed with superficial aesthetics. 🏛️\nDeep substance.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "I don't compete with other women; I celebrate them while running my lane. 🤝\nAbundance mindset.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Soft feminine energy backed by ironclad financial independence. 🌸\nGrace and power.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "She knows when to invest, when to hold, and when to liquidate ties. 📊\nWise investor.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "My self-worth was established before I ever met you. 💎\nPre-existing value.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "High standards don't make you difficult; they make you expensive. 🏷️\nTop shelf only.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Educated mind, refined taste, generous spirit, clear boundaries. 🏛️\nRefined excellence.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "I don't tolerate inconsistency; my loyalty requires absolute reciprocity. 🤝\nReciprocal loyalty.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Building generational wealth and generational peace at the same time. 🏡\nGenerational legacy.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A high-value woman protects her time like foreign reserves. ⏳\nPrecious reserves.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Grace under pressure, dignity under attack, brilliance in execution. 💎\nBrilliant under fire.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "She doesn't entertain boys with potential; she partners with men of honor. 👑\nEqual partnership.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Clear communication, zero passive-aggressive games, pure maturity. 🗣️\nStraightforward grace.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "My presence is an asset, my counsel is valuable, my loyalty is gold. 🪙\nGold standard.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Living with intention, loving with depth, growing with discipline. 🌱\nIntentional growth.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "She turned her pain into profit and her scars into wisdom. 📈\nProfitable wisdom.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A woman who can buy her own diamonds wears them with different pride. 💎\nSelf-bought shine.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Her boundary is not an obstacle; it is an entrance examination. 📝\nPass or stay out.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Cultivating intellect, radiating warmth, commanding authority. 🧠\nTriple threat.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "I don't need validation from the crowd when my balance sheet speaks. 💼\nBalance sheet truth.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "High standards are the ultimate self-care routine. 🧖‍♀️\nElevated self-care.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A high-value woman knows her silence is often her loudest contract. 🤫\nBinding silence.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Bespoke thoughts, curated relationships, high net-worth mindset. 🏛️\nBespoke life.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "She is both the soft landing and the impenetrable fortress. 🏰\nFortress and haven.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "I don't settle for comfortable mediocrity when greatness is on the menu. 🍽️\nFeast of ambition.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Independent enough to stand alone, wise enough to build with kings. 👑\nWise monarch.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Her character is her collateral; her reputation is her credit score. 📜\nFlawless credit.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Invest in your brain before investing in your wardrobe. 🧠\nBrain first.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A lady whose worth increases with every passing year. 📈\nAppreciating asset.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Dignity is my signature fragrance; class is my permanent style. 💐\nDignified style.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "She doesn't argue her price; she lets those who can't afford walk away. 🚶‍♂️\nWalk away clean.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Master of her emotions, captain of her career, queen of her soul. ⚓\nComplete control.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "High standards protect you from low-effort encounters. 🛡️\nProtected standards.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "She brings substance, strategy, and soul to every negotiation. 💼\nExecutive woman.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Knowing who you are is the ultimate competitive advantage. 💡\nUnshakable identity.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A high-value woman never settles for crumbs when she baked the cake. 🎂\nWhole cake owner.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Her grace is effortless because it is rooted in deep self-respect. 🌸\nRooted grace.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Elevating the standard for every woman who comes after me. 🚀\nTrailblazer.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "I invest in peace, compounding knowledge, and private luxury. 💎\nCompounding life.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A woman of high caliber commands respect without lifting a finger. 👑\nEffortless stature.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Her presence adds value; her absence leaves a noticeable void. 🌟\nInvaluable presence.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Clear boundaries are the hallmark of high self-esteem. 🛑\nClear lines.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "She is rare, intentional, grounded, and unapologetically ambitious. 🏛️\nRare blueprint.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "I don't lower the bar; I watch who has the stamina to climb. 🧗\nHigh bar.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Financial freedom gives a woman the luxury of choosing with clarity. 💸\nClear choices.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "A lady who commands respect through integrity, not manipulation. 🤝\nIntegrity first.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "High value is not about arrogance; it is about absolute self-reverence. 🧘‍♀️\nSelf reverence.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "She is the CEO of her life, the investor of her time, the ruler of her peace. 🏢\nLife CEO.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Priceless mindset, bespoke execution, legendary standards. 💎\nLegendary woman.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
      {
        text: "Living as a high-value woman every single second of every day. 👑\nDaily excellence.",
        vibe: "Empowered",
        tags: ["high-value", "mindset", "classy"],
      },
    ],
  },
  {
    id: "hindi-tevar",
    title: "Hindi Tevar & Desi Royal Sher",
    emoji: "🌙",
    description: "Royal Hindi sher, desi swag, and fearless tevar attitude bios for girls",
    bios: [
      {
        text: "शान से जिए हैं और शान से ही दुनिया पर राज करेंगे। 👑\nतेवर भी रॉयल और संस्कार भी अटूट। 🚩",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मासूमियत मेरी फितरत है, पर चालाकी बर्दाश्त नहीं। ⚡\nशेरनी की चाल में कभी डर नहीं होता। 🦁",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "अपनी मर्जी की मलिका हूँ, किसी की सिफारिश की मोहताज नहीं। 💎\nखुद का मुकाम खुद ही तराशा है। ✍️",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "आंखों में गहरा कजरा और इरादों में फौलादी दम। 🔴\nदेसी छोरी का शाही जलवा हमेशा रहेगा। 🌸",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "दिल में खुद्दारी और होठों पर मीठी मुस्कान। 😊\nऔकात वालों से ही हम बात करते हैं। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "जलने वालों को जलने दो, हमारा काम तो सिर्फ आगे बढ़ना है। 🔥\nबेपरवाह जिंदगी की बेमिसाल रानी। 💃",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "जहां कद्र ना हो वहां एक पल भी ठहरना हमारी आदत नहीं। 🚪\nस्वाभिमान के साथ कोई समझौता नहीं। 🚩",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "सपनों की उड़ान ऊंची है और हौसले हिमालय जैसे अड़े हैं। 🏔️\nअपनी तकदीर खुद लिखने वाली लड़की। 📜",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "तेवर वही हैं जो कल थे, बस अब अंदाज थोड़ा और कातिल हो गया है। 💄\nनवाबी अंदाज। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "सिर उठा के चले हैं, सिर उठा के चलेंगे, यही हमारा खानदानी नियम है। 🚩\nराजपूताना आन और शान सदाबहार। 💎",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "अपनी मर्जी की मालिक हूँ, नखरे तो हमारे खानदानी हैं। 👑\nकिसी की रानी बनने का शौक नहीं, खुद की सल्तनत बनाई है।\nतेवर भी रॉयल और सोच भी रॉयल। 🚩",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मासूम चेहरा, पर इरादे चट्टान जैसे मजबूत हैं। ⚡\nजो हमारी बराबरी नहीं कर सकते, वो हमारी बुराई में वक्त बिताते हैं।\nशेरनी हूँ, किसी के सहारे नहीं चलती। 🦁",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "लाल लिपस्टिक और तीखे तेवर—हमेशा तैयार। 💄🔥\nबात तमीज से करोगे तो सिर पर बिठाएंगे,\nवरना औकात याद दिलाने में देर नहीं लगती। ⚔️",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "खामोश हूँ तो सिर्फ संस्कारों की वजह से जनाब। 🌙\nजिस दिन जवाब दे दिया, उस दिन तुम्हारी पीढ़ियां याद रखेंगी।\nखुद्दारी हमारी रगों में दौड़ती है। 💎",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मेरी सादगी ही मेरी सबसे बड़ी पहचान है। 🌸\nदिखावे की दुनिया से कोसों दूर, अपनी धुन में मस्त रहने वाली लड़की।\nनो फिल्टर, नो फेकनेस। 🕊️",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "जो मुझे समझ नहीं सकते, वो मुझ पर राय ना दें। 🚫\nमेरी जिंदगी, मेरे फैसले, मेरा ही मुकाम।\nअपनी शर्तों पर जीने का अलग ही मजा है। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "दिल बड़ा है और तेवर कड़े हैं। 🖤\nजलने वाले जलते रहें, हम अपनी मस्ती में आगे बढ़ते रहेंगे।\nबेपरवाह और बेमिसाल। ✨",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "चांद की तरह शीतल हूँ, पर वक्त आने पर आग भी बन सकती हूँ। 🌙🔥\nनखरे उतने ही जितने कोई संभाल सके।\nखुद की सबसे पसंदीदा हूँ मैं। 💖",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "सुन पगले, मेरी अदाओं पर मत जा, घायल करने का हुनर खानदानी है। 💄\nअपनी दुनिया की इकलौती शहजादी।\nताज खुद ही पहनना सीखा है। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "संस्कारों से बंधी हूँ, किसी की गुलाम नहीं। 🚩\nसिर उठा के जिए हैं और सिर उठा के ही दुनिया से विदा होंगे।\nस्वाभिमान सबसे पहले। 💎",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मेरी औकात मेरे फैसलों से है, किसी की खैरात या सिफारिश से नहीं। ⚡\nखुद का मुकाम खुद बनाया है।\nआत्मनिर्भर और अडिग। 🦁",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "चेहरे पर मुस्कान और दिल में स्वाभिमान। 😊\nबातें कम, काम ज्यादा, बातें नहीं काम से जवाब देती हूँ।\nअपनी ही सल्तनत की महारानी। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "झुमके, बिंदिया और देसी अंदाज। 🌸\nसादगी में ही असली खूबसूरती और नजाकत बसती है।\nदिल से हिंदुस्तानी लड़की। 🇮🇳",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "जो जलते हैं उन्हें और जलाना मेरी पुरानी आदत है। 🔥\nमुस्कान से दुश्मनों का दिल जलाना हमें खूब आता है।\nबेबाक और बेखौफ। 💄",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "दिल में रहम और दिमाग में पूरी समझदारी। 🧠\nकिसी के आगे हाथ फैलाना हमारे खून में नहीं।\nअपनी पहचान अपने दम पर बनाई है। 💎",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मेरी खामोशी को मेरी कमजोरी मत समझना। 🤫\nतूफान आने से पहले अक्सर सन्नाटा ही छाया रहता है।\nआत्मसम्मान ही मेरी पहचान है। ⚡",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "नजरें झुका कर नहीं, नजरें मिला कर बात करने की आदत है। 👁️\nहमारी बराबरी करने की तुम्हारी औकात नहीं।\nशाही अंदाज और बेबाक तेवर। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मासूमियत चेहरे पर, पर हौसले आसमान जितने ऊंचे। 🦅\nअपने सपनों की उड़ान खुद अपने दम पर भरती हूँ।\nआत्मनिर्भर लड़की। 🌸",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "तेवर हमारे भी कुछ कम नहीं हैं जनाब। 🚩\nजहां खड़े होते हैं, महफिल वहीं से शुरू होती है।\nबेमिसाल अदा, लाज़वाब स्टाइल। 💎",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "अपनी नजरों में अच्छी हूँ, बाकी दुनिया का ठेका नहीं ले रखा। 💅\nजैसी हूँ वैसी ही दिखती हूँ, बनावट मुझे पसंद नहीं।\nखरा सिक्का। 🪙",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "आंखों में कजरा, होठों पर लाली, देसी छोरी रूप निराली। 💄\nसादगी का नूर जो कभी फीका नहीं पड़ता।\nदेसी गर्ल का जलवा। 🌸",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "अकड़ तोड़ना हमारी बहुत पुरानी आदत है। 🔨\nइज्जत दोगे तो सिर पर बिठाएंगे, बदतमीजी की तो धज्जियां उड़ा देंगे।\nसीधा और साफ हिसाब। ⚡",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "सपने बड़े हैं और उन सपनों को पूरा करने की जिद भी बड़ी है। 🚀\nकिसी राजकुमार की तलाश नहीं, खुद ही राजा हूँ।\nसपनों की रानी। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "रात की खामोशी में अपने सपने तराशती हूँ। 🌙\nदिन के उजाले में अपनी मंजिल खुद हासिल करती हूँ।\nजिद्दी और जुनूनी। 🔥",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "सीधी सादी दिखती हूँ पर आसान बिल्कुल नहीं हूँ। 🌸\nदिल जीतना मेरा हुनर है, और घमंड तोड़ना मेरा शौक।\nबागी तेवर वाली छोरी। 🚩",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मेरी जिंदगी की कहानी मैं खुद अपने हाथों से लिखती हूँ। 📜\nकिसी के किरदार की मोहताज नहीं हूँ।\nअपनी तकदीर की लेखिका। ✍️",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "कानों में झुमके और चेहरे पर नजाकत। 👂🌸\nकिसी शायर की खूबसूरत गजल जैसी हूँ मैं।\nनजाकत और नखरे दोनों भरपूर। 💖",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "जलने वालों की कतार बहुत लंबी है, पर चाहने वाले भी कम नहीं। 🔥\nहमारी मुस्कान पर फिदा होने वालों की कमी नहीं।\nजलवा हमारा ही रहेगा। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "दिल में ईश्वर, सिर पर संस्कारों का अनमोल ताज। 🤲\nकिसी के आगे झुकना कभी मेरी मां ने सिखाया नहीं।\nगर्व से संस्कारी। 🚩",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "बातों में मिठास, नजरों में गहराई और दिल में स्वाभिमान। 🍯\nजिसे समझ आ जाऊं वो खुशनसीब है।\nअनमोल मोती। 💎",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "सितारे भी शर्मा जाएं ऐसी अनोखी चमक रखती हूँ। ⭐\nदिल में आग और आंखों में सच्चा विश्वास।\nखुद की सबसे बड़ी फैन। 🌸",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "सादगी में लिपटी हुई एक बेहद खूबसूरत कहानी हूँ मैं। 📖\nदिखावे की भीड़ से कोसों दूर, अपने में मस्त।\nनिर्मल और पावन मन। 🕊️",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "किसी के पीछे चलना मेरी फितरत में नहीं। 👣\nहम जहां खड़े होते हैं, लाइन वहीं से शुरू होती है।\nदबंग छोरी। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "प्यार से बात करोगे तो जान हाजिर कर देंगे। 💖\nअकड़ दिखाओगे तो नामोनिशान तक मिटा देंगे।\nखरा हिसाब। ⚡",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "चांद भी अधूरा लगता है मेरे नूर के बिना। 🌕\nखुद को तराश कर एक कीमती हीरा बनाया है।\nअनमोल कोहिनूर। 💎",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "लाल बिंदी, रेशमी बाल, और कातिल मुस्कान। 🔴\nदेखने वाले बस देखते ही रह जाएं।\nदेसी हुस्न और शाही तेवर। 💄",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "दुनिया की इस भीड़ से बिल्कुल अलग पहचान रखती हूँ। 🌍\nअपने दम पर आसमान छूने का जुनून है।\nपंखों वाली आत्मनिर्भर लड़की। 🦅",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "जब तक चुप हूँ तब तक शरीफ हूँ, जिस दिन बोल पड़ी उस दिन कई बेनकाब होंगे। 🤫\nखामोश लेकिन खतरनाक। ⚡",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "नवाबों जैसी शान और फकीरों जैसी सादगी रखती हूँ। 👑\nअपनी महफिल की इकलौती रौनक और शान।\nमहफिल की जान। 🌸",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "चेहरे का नूर और दिल का सच्चा सुकून। 🤍\nकिसी के आने-जाने से मेरा चैन कभी नहीं खोता।\nआत्मसंतुष्ट और बेपरवाह। 🕊️",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मैं वो नहीं जो किसी के कहने से अपना रास्ता बदल लूँ। 🛣️\nअपनी मर्जी की रानी हूँ, अपने रास्ते खुद बनाती हूँ।\nमहारानी का रुतबा। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "आंखों में नींद कम और सपने बहुत ज्यादा हैं। 👁️\nमेहनत करके अपने दम पर नाम बनाना है।\nमेहनती और जुनूनी। 🔨",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मेरी मुस्कान ही मेरा सबसे बड़ा और सबसे तेज हथियार है। 😊\nनफरत करने वाले भी इसे देखकर जल जाते हैं।\nकातिल मुस्कान। 🔥",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "कंगन की खनक और पायल की झंकार में बसी है मेरी जान। 🔔\nतेवर ऐसे कि दुश्मन भी सलाम ठोकते हैं।\nसंस्कारी पर बहुत तेज। 🚩",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "जिंदगी अपनी शर्तों पर जीती हूँ हमेशा। 📜\nसमझौते की चादर ओढ़ना हमें कभी नहीं भाया।\nआजाद परिंदा। 🕊️",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "जो मुझे खोएगा वो जिंदगी भर पछताएगा। 💔\nक्योंकि मेरे जैसी दोबारा किसी को नहीं मिलती।\nदुर्लभ मोती। 💎",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "नजाकत भी भरपूर है और वक्त आने पर बगावत भी। 🌸🔥\nदोनों का सही इस्तेमाल करना अच्छे से जानती हूँ।\nशाही मिजाज। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "दिल की बिल्कुल साफ और बातों की एकदम पक्की। 🤍\nझूठे लोगों से दूरी ही मेरी सबसे बड़ी भलाई है।\nसच्ची और पक्की। 🤝",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "अपनी तकदीर अपने हाथों से तराश कर बनाऊंगी। ✍️\nहाथों की लकीरों की मोहताज नहीं हूँ मैं।\nअपनी भाग्य विधाता। ⚡",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "नखरे हजार हैं पर दिल सिर्फ एक ही है। 💖\nजो इस दिल में आ गया वो राज करेगा हमेशा।\nदिल की मल्लिका। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "सादगी में ही मेरा सारा गुरूर और सौंदर्य बसता है। 🌸\nकिसी बनावट और दिखावे की मुझे जरूरत नहीं।\nप्राकृतिक सुंदरता। 🌿",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "जलने वालों को तो बस जलने का बहाना चाहिए। 🔥\nऔर हमें मुस्कुरा कर अपनी राह में आगे बढ़ जाना चाहिए।\nबेपरवाह जिंदगी। 💃",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "तेवर हमारे वही हैं जो कल थे और हमेशा रहेंगे। 🚩\nबस अब अंदाज थोड़ा और शाही और परिपक्व हो गया है।\nनवाबी छोरी। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "ईश्वर की सबसे प्यारी और अनमोल रचना हूँ मैं। 🤲\nअपने हर रूप और हर अंदाज से प्यार करती हूँ।\nअडिग आत्मविश्वास। 💎",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "अगर जिंदगी एक खेल है तो मैं इसकी सबसे पक्की खिलाड़ी हूँ। 🏆\nहार मानना हमारे खून में बिल्कुल नहीं है।\nअजेय छोरी। ⚡",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "आंखों में गहरा काजल, माथे पर छोटी लाल बिंदिया। 🔴\nकिसी खूबसूरत गजल के हर एक शेर जैसी हूँ मैं।\nगजल जैसी लड़की। 📜",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "जहां कद्र ना हो वहां एक पल भी रुकना नहीं। 🚪\nजहां सम्मान ना मिले वहां सिर झुकाना नहीं।\nउसूलों की सबसे पक्की। 🚩",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "बातों में बेहिसाब मिठास, नजरों में तीखी आग। 🍯🔥\nहर किसी के बस की बात नहीं मुझे संभालना।\nबेबाक अंदाज। 💄",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मैं वो खुली किताब हूँ जिसे हर कोई नहीं समझ सकता। 📖\nसिर्फ गहरे लोग ही मेरा असली अर्थ समझ सकते हैं।\nरहस्यमयी व्यक्तित्व। 🌙",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "अपने सपनों को हकीकत में बदलना मेरा अकेला जुनून है। 🚀\nखुद पर भरोसा ही मेरी सबसे बड़ी और अटूट ताकत है।\nआत्मनिर्भर छोरी। 👑",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "किसी की नकल करना मेरी फितरत में कभी नहीं रहा। 🚫\nमैं ओरिजिनल हूँ और ताउम्र ओरिजिनल ही रहूंगी।\nएक और अनोखी। 💎",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "मुस्कान ऐसी कि हर छुपा हुआ दर्द मिट जाए। 😊\nतेवर ऐसे कि पूरी दुनिया कदमों में झुक जाए।\nकातिल हसीना। 🔥",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "प्यार और खुशियां बांटना मेरा सबसे बड़ा शौक है। 🌸\nपर आत्मसम्मान बेचना मेरी आदत कभी नहीं हो सकती।\nखुद्दार लड़की। 🚩",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "अपनी जिंदगी की कहानी की खुद ही अकेली हीरोइन हूँ मैं। 🎬\nकिसी विलेन में इतनी हिम्मत नहीं कि मुझे हरा सके।\nसुपरगर्ल का तेवर। ⚡",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
      {
        text: "शान से जिए हैं, शान से रहेंगे, सिर उठा के चलेंगे। 👑\nराजपूताना आन, बान और शान से भरी लड़की।\nरॉयल तेवर सदाबहार। 🚩",
        vibe: "Desi",
        tags: ["hindi", "desi", "tevar"],
      },
    ],
  },
  {
    id: "two-line-punch",
    title: "Short 2-Line Attitude Punchlines",
    emoji: "✍️",
    description: "Clean, punchy two-line attitude quotes formatted for Instagram profiles",
    bios: [
      {
        text: "👑 Crown on head, world at feet.\n🔥 Unstoppable force, refined and sweet.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💄 Lip gloss shining, ambition soaring.\n✨ My comeback is thunderously roaring.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 Soft as a petal, tough as stone.\n🌿 Ruling my private sovereign throne.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "⚡ Too glam to notice petty spite.\n💎 Shining brightly in the darkest night.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🖤 Silent moves, undeniable power.\n👑 Blooming boldly in every hour.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "☕ Warm tea and poetic lines.\n🌙 Where peace and sovereignty aligns.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🦋 Chasing dreams on golden wings.\n💖 Loving what the morning brings.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🔥 Sassy, classy, bold and true.\n⚡ Living an era entirely new.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💎 Diamond standards, royal heart.\n🏛️ A masterpiece from the very start.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 Gentle steps on sacred ground.\n✨ True royalty without a sound.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "👑 Queen of my own sovereign world.\n🔥 Forged in fire, refined by grace.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💄 Lip gloss popping, ambition soaring.\n✨ Making my own rules in high heels.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 Soft heart with an unbreakable spine.\n🌿 Gentle as a petal, tough as roots.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "⚡ Too glam to give a damn about petty noise.\n💎 My level is strictly invitation-only.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🖤 Silent moves, thunderous results.\n👑 Ruling my life with absolute confidence.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "☕ Black coffee and warm poetry.\n🌙 Finding magic in ordinary midnight hours.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🦋 Chasing dreams in pastel colors.\n💖 Spreading kindness like glitter everywhere.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🔥 Sassy, classy, and deeply ambitious.\n⚡ You can't dim a light that burns inside.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💎 Rare vintage in a world of copies.\n🏛️ High standards, higher self-respect.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 Finding peace within my own solitude.\n✨ Living poetry in a prose-filled world.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "👑 A lady with a vision is an unstoppable force.\n💄 Building an empire with a smile.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🖤 Cold heart for fake energy, warm soul for friends.\n⚡ Filtered out the nonsense permanently.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌿 Plant lover and sunrise chaser.\n🤍 Simple living, rich thinking, peaceful heart.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🦋 Fluttering toward sunny horizons.\n💖 Happiness is handmade and home-grown.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🔥 I don't chase, I attract.\n👑 What belongs to me will never pass me by.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💎 Diamonds are formed under pressure.\n✨ Flawless, sharp, and unbreakable.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌙 Starry nights and quiet reflections.\n☕ Savoring the slow pace of self-discovery.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💄 Red lips, sharp eyeliner, fearless mind.\n🖤 Walking into rooms like I own the venue.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 Blooming beautifully on my own timeline.\n🌿 No comparison, no hurry, pure grace.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "⚡ My silence is my loudest response.\n🔥 Don't test the calm of a focused queen.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "👑 Crown heavy, posture completely unshakable.\n💎 Walking tall through every single storm.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🤍 Soft spoken, deeply attentive listener.\n🕊️ Peace of mind is my greatest luxury.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🦋 Sweet smile, mischievous twinkle in eye.\n🍭 Spreading joy wherever my feet wander.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🔥 Not here to please the crowd.\n⚡ Here to evolve into my highest version.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🏛️ Royalty in my blood, ambition in my steps.\n🍷 Class is permanent, hype expires fast.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 Pastel skies and gentle melodies.\n✨ Creating art from ordinary days.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🖤 Cold gaze for disrespect, warm hugs for sincerity.\n👑 My circle is small and completely loyal.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💄 Life isn't perfect, but my outfit is.\n🔥 Slaying every goal before the afternoon.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌿 Breathing in stillness, exhaling worry.\n🤍 Living in rhythm with my own heart.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🦋 Sunshine mixed with a little hurricane.\n💖 Sweet on the outside, fierce within.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "👑 Kings respect her, queens crown her.\n💎 Untouchable by low frequencies.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌙 Moon child dancing with starlight.\n✨ Dreaming wide awake every single day.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "⚡ Controlled temper, dangerous intelligence.\n🔥 Polite smile, ruthless execution.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 Wildflower blooming without permission.\n🌿 Unapologetically myself in all seasons.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🤍 Simplicity is the ultimate sophistication.\n☕ Quiet moments over loud crowds.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💄 Boss babe dressed in pure ambition.\n👑 Closing deals, breaking glass ceilings.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🖤 A storm wrapped neatly in silk.\n⚡ Gentle until lines are crossed.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🦋 Sprinkling fairy dust over ordinary days.\n💖 Keeping the innocent magic alive.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💎 High caliber thoughts, zero compromises.\n🏛️ A lady of honor and undeniable grace.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🔥 You know my name, not my story.\n👑 Keep guessing while I keep ascending.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 Soft pink sunsets and handwritten notes.\n✨ Romance lives in the small gestures.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "⚡ Unapologetically stubborn about my vision.\n🖤 Evolving into who I was destined to be.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🤍 Grateful heart, quiet mind, open soul.\n🕊️ Anchored in deep inner peace.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💄 Chic aesthetic, razor-sharp instincts.\n🔥 Serving looks and breaking barriers.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "👑 I don't compete; I dominate my lane.\n💎 Yesterday's me was already formidable.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌙 Midnight playlists and deep conversations.\n☕ Savoring the quiet hours of night.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🦋 Pretty smiles, happy thoughts, sunny vibes.\n🍭 Too cute to worry about little things.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🔥 Turn your wounds into wisdom and scars into stars.\n⚡ Resilient through every challenge.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🏛️ Bespoke lifestyle, handcrafted elegance.\n🍷 Only the highest standards get accepted.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 A soft heart in a tough world is courage.\n🌿 Choosing kindness every single morning.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🖤 Silent predator, elegant monarch.\n👑 Operating in peace, striking with precision.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🤍 Low drama, high peace, genuine laugh.\n🕊️ Guarding my happiness with boundaries.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💄 Glamorous outside, ironclad within.\n🔥 Never underestimate a determined woman.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "⚡ Built from grit, polished with grace.\n💎 Success looks stunning on me.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🦋 Dancing through life like a happy butterfly.\n💖 Loving freely and smiling brightly.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "👑 Standing in the storm and calling it sunshine.\n🔥 Chaos is where I feel most powerful.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌙 Dreaming under constellations, living with purpose.\n✨ Stardust flowing through my veins.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 Soft pastels, warm smiles, golden aura.\n🌿 Bringing light into every room I enter.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🤍 Uncluttered space, untroubled spirit.\n☕ Living slow and savoring life.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💄 Red lipstick and high heels ready.\n👑 Conquering the world step by step.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "⚡ My presence commands respect without words.\n🖤 Unrivaled, unbothered, undefeated.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🦋 Pocketful of sunshine, heart full of love.\n🍭 Spreading joy wherever I go.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "💎 Diamond standards, sovereign mindset.\n🏛️ Born for historic accomplishments.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "🌸 Gentle soul, untamed ambition.\n✨ Living poetry in every single step.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
      {
        text: "👑 Crown on, head high, reign begins now.\n🔥 Queen of my own sovereign world.",
        vibe: "Classic",
        tags: ["2-line", "short", "punchy"],
      },
    ],
  },
  {
    id: "baddie-aesthetic",
    title: "Baddie & Streetwear Swagger Bios",
    emoji: "🖤",
    description: "Dark glam, streetwear drip, and modern baddie attitude bios",
    bios: [
      {
        text: "Streetwear royalty, boardroom authority, lethal charisma. 👟🖤\nUndisputed baddie reign.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Black leather coat, dark tinted shades, midnight runway. 🕶️🧥\nPure noir aesthetic.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Baddie with a blueprint and a portfolio that commands respect. 📈💸\nBrains, beauty, bag.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Platform boots walking through small minds with ease. 👢🔥\nStep aside cleanly.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Aesthetic on point, mindset on millions, soul on peace. 💎🧘‍♀️\nAligned baddie.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Cold direct stare that turns drama into dust. 🧊👁️\nZero tolerance policy.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Oversized fits, oversized vision, unmatched female drip. 🎧👟\nUrban icon.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Slaying goals before they even realize I entered the arena. 🎯💄\nStealth baddie.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Too cool to care, too fly to stop, too real to fake. ❄️👑\nNatural swagger.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Final frame: baddie sovereign standing tall on her own empire. 🏆🖤\nReign supreme.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Streetwear drip, executive mindset, dangerous smile. 👟🖤\nToo busy building equity to entertain clowns.\nOut of your league and out of your sight.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Oversized leather jacket, tiny black sunglasses, heavy confidence. 🕶️🔥\nRunway energy on ordinary concrete sidewalks.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Baddie with a brain, baddie with a bag. 💸💄\nNot just looking good; commanding the room.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Black on black aesthetic with cold silver chains. ⛓️🖤\nSilent, sharp, and lethal in every frame.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Sneakerhead queen stacking kicks and stacking capital. 👟📈\nStreet culture meets billionaire ambition.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Smokey eyes, platform boots, unapologetic attitude. 👢🖤\nWalking through life like the soundtrack just dropped.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Serving looks, breaking necks, taking checks. 💅💸\nHigh aesthetics backed by iron discipline.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "A little bit of sweet, a whole lot of savage baddie. 🍭🔥\nDon't provoke what you cannot handle.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Oversized hoodie hiding multi-million plans. 🎧🖤\nStealth mode activated in style.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Glossy lips, razor-sharp jawline, cold direct gaze. 💋\nIce in the veins, fire in the stride.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Chic streetwear mixed with vintage luxury. 🧥💎\nSetting the benchmark they all copy.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Midnight drives, loud bass, neon lights reflecting on leather. 🌃🔥\nLiving in my favorite movie scene.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Baddie energy: zero tolerance for mediocre men and fake friends. 🚫💅\nCurated circle only.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Posing like an editorial model, executing like a CEO. 📸💼\nHigh fashion street royalty.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Too cold to care about outside validation. ❄️🖤\nMy reflection is my only competition.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Platform sneakers, crop tops, and untouchable swagger. 👟✨\nEffortless cool since day one.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Dark glam aesthetics with a heart of pure gold. 🖤💎\nDeeply authentic, visually lethal.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Walking into rooms like I own the deed to the property. 🏢🔥\nExecutive baddie presence.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "She wears confidence like bespoke haute couture. 👗⚡\nCustom-tailored female dominance.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Cold stare that freezes excuses in their tracks. 🧊👁️\nCome correct or don't come at all.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Streetwear royalty reigning over concrete avenues. 👑👟\nUrban icon in the making.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "High contrast, high impact, heavy presence. 🖤\nStep aside or get passed cleanly.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Nails done, hair laid, goals executed with surgical precision. 💅🎯\nPerfection in motion.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Aesthetic baddie who reads books and closes business deals. 📚💼\nBrains over superficial hype.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Leather trench coat, dark sunglasses, midnight rain. 🌧️🧥\nPure noir cinema energy.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Don't compare my drip to seasonal fast fashion. 💎\nTimeless baddie standard.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Walk like you're the main character, because you are. 🎬👑\nPlot centered on my success.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Ice on my wrist, fire in my stride, venom in my comeback. ❄️🔥\nBalanced baddie elements.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Vintage band tees, combat boots, and fearless spirit. 🎸👢\nRebel soul with a golden heart.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Sneakers fresh out the box, mindset fresh out the future. 👟🚀\nAlways three steps ahead.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Slaying the game fit by fit, deal by deal. 📈💄\nUnstoppable baddie momentum.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Clean lines, sharp silhouettes, lethal eyeliner. 🖤✏️\nPerfection in every angle.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "She is the danger disguised in oversized streetwear. ⚠️👟\nQuietly formidable.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Too fly to notice the turbulence down below. ✈️💅\nCruising at high altitude.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Black boots walking on the remnants of past doubts. 👢🧱\nCrushing obstacles effortlessly.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Glamour with an edge of pure rebellion. 🖤🔥\nNot your average sweet girl.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Street-smart, book-smart, financially untouchable. 🧠💸\nThe ultimate modern baddie.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Sunglasses down, gaze locked on the championship trophy. 🕶️🏆\nFocused and dangerous.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Drip so cold it leaves frost on the sidewalk. ❄️👟\nSub-zero swagger.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Walking through the city with a feline grace and predator instinct. 🐆🖤\nApex baddie.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Chic monochrome palette: fifty shades of black. 🖤\nMinimalist baddie aesthetic.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Oversized blazer, tiny sunglasses, boardroom ready. 🧥💼\nBaddie in high finance.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Her style is visual poetry with a rock-and-roll bassline. 🎸✨\nUnmatched rhythm.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Sneaker collection worth more than your opinions. 👟💰\nPriorities in order.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Serving high-fashion editorial looks on an everyday Tuesday. 📸💄\nEveryday runway.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Dark aura, golden intentions, ruthless execution. 🖤🌟\nLethal combination.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "She is not trying to be cool; she was born in the freezer. 🧊🕶️\nNaturally frozen swagger.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Combat boots laced tight for the climb to the top. 🧗👢\nReady for any terrain.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Confidence so loud it silences the entire block. 📢👑\nBlock commander.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Streetwear baddie with an antique book collection. 📖👟\nFascinating paradox.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Sharp jawline, clean fade, glossy finish, zero apologies. 💅🖤\nUnapologetic baddie.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Walking like the credits are about to roll to a standing ovation. 🎬👏\nIconic presence.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "You can copy the outfit, but you can't download the swagger. 💾🕶️\nHardware limitation.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Dressed in midnight tones, thinking in sunrise colors. 🌌🌅\nCreative baddie.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Platform boots, silver chains, and cold unbothered eyes. ⛓️👢\nModern street goddess.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Her presence shifts the temperature from warm to ice cold. ❄️🔥\nClimate controller.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Aesthetic on point, mindset on millions, soul on peace. 💸🧘‍♀️\nComplete baddie alignment.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Streetwear royalty walking through the concrete jungle. 🏙️👑\nUndisputed street queen.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Cold heart, fire drip, razor-sharp instincts. 🖤🔥\nTriple threat.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "You cannot break what was forged in the fire of urban grit. 🧱⚡\nResilient baddie.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Too much sauce, too much ambition, too little patience for games. 💅🍝\nFull plate.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Walking on sunshine and pavement in limited-edition kicks. 👟☀️\nSunny swagger.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "A masterclass in modern street glamour and boss execution. 🎓💄\nGraduated with honors.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Black leather, sharp cheekbones, sovereign posture. 🖤👑\nRunway baddie.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
      {
        text: "Final frame: undisputed baddie reigning over her own empire. 🏆✨\nReign supreme.",
        vibe: "Fierce",
        tags: ["baddie", "streetwear", "swagger"],
      },
    ],
  },
];

export const attitudeBioTips = [
  {
    icon: "🎯",
    title: "Start with a Hook",
    text: "Your opening line defines your profile. Lead with your most powerful attitude statement—forget generic intros; make a punchy statement first.",
  },
  {
    icon: "📏",
    title: "Keep it Under 150 Characters",
    text: "Instagram limits bios to 150 characters. A strong attitude bio doesn't need more; it needs to be concise, sharp, and memorable.",
  },
  {
    icon: "↵",
    title: "Use Clean Line Breaks",
    text: "Break your bio into 2–3 short lines. This creates visual rhythm, makes the text easier to read, and prevents clumsy line wraps on mobile.",
  },
  {
    icon: "😤",
    title: "Own Your Attitude",
    text: "Avoid copying generic clichés. Choose a bio that aligns with your real energy—whether savage, queen-energy, or unbothered—to keep it authentic.",
  },
  {
    icon: "✦",
    title: "Strategic Symbols & Emojis",
    text: "Limit yourself to 1–2 emojis per line. Distinct symbols like 👸, 💎, or ⚡ provide aesthetic texture without visual clutter.",
  },
  {
    icon: "🔗",
    title: "End with High-Value Intent",
    text: "Conclude your bio with purpose—a clear CTA, an iconic closing statement, or a sovereign identity marker that leaves a lasting impression.",
  },
];

export const girlsFaqs = [
  {
    q: "What is the best attitude bio for Instagram for girls?",
    a: "The best attitude bio for Instagram for girls balances confidence with character. Lines like 'Queens don't compete. They elevate. 👸✨' or 'Crown on, standards sky-high, apologies zero 💎' project self-worth effortlessly.",
  },
  {
    q: "How to write a savage attitude bio for an Instagram girl?",
    a: "To write a savage attitude bio: Pick your vibe (queen, savage comeback, or unbothered). Pair a sharp line with an ambitious mindset statement. Keep it under 150 characters and use 1–2 visual anchor emojis.",
  },
  {
    q: "What are some good 2-line attitude bios for girls?",
    a: "Top 2-line attitude bios pair confidence on line 1 with ambition on line 2. Example: 'Queen of my own sovereign world. / Forged in fire, refined by grace.' Both lines fit Instagram's mobile profile layout cleanly.",
  },
  {
    q: "Are Hindi attitude bios good for girls on Instagram?",
    a: "Yes! Hindi and Hinglish attitude bios like 'अपनी मर्जी की मालिक हूँ जनाब, नखरे तो हमारे खानदानी हैं' carry deep cultural authenticity and unforgettable royal swagger.",
  },
  {
    q: "How often should I update my Instagram bio?",
    a: "Updating your bio every 2–3 months keeps your profile feeling fresh, reflects your latest achievements or moods, and signals active presence to your followers.",
  },
];

export const relatedPages: RelatedPage[] = [
  {
    href: "/bios/instagram-bio-for-girls",
    title: "Instagram Bio for Girls",
    emoji: "🌸",
    description: "Cute, aesthetic, and simple bios for girls",
  },
  {
    href: "/bios/swag-attitude-bio-for-instagram-for-girl",
    title: "Swag Attitude for Girls",
    emoji: "🔥",
    description: "Baddie aesthetic, streetwear drip, and modern stylish font bios",
  },
  {
    href: "/bios/instagram-stylish-bio",
    title: "Instagram Stylish Bio",
    emoji: "✨",
    description: "500+ stylish bios with fancy font generator",
  },
  {
    href: "/bios/instagram-bio-for-boys-attitude",
    title: "Boys Attitude Bios",
    emoji: "👑",
    description: "King energy, savage comebacks, and lone wolf bios for boys",
  },
];

export const pageMetadata = {
  title: "Instagram Bio for Girls Attitude (2026) – 525+ Savage & Queen Bios",
  description:
    "525+ savage instagram bio for girls attitude. Copy queen energy status, high-value mindset lines, and fierce attitude bio for instagram for girl templates in 1 click.",
  keywords: [
    "instagram bio for girls attitude",
    "attitude bio for instagram for girl",
    "queen attitude bio for instagram for girl",
  ],
  canonical: "https://www.biosstyle.com/bios/instagram-bio-for-girls-attitude",
  lastModified: "2026-10-27",
  parentPage: {
    name: "Instagram Bio for Girls",
    url: "https://www.biosstyle.com/bios/instagram-bio-for-girls",
  },
};

const categoryAccentMap: Record<string, AccentColor> = {
  "queen-energy": "pink",
  "savage-comebacks": "purple",
  "unbothered-energy": "emerald",
  "high-value": "amber",
  "hindi-tevar": "pink",
  "two-line-punch": "cyan",
  "baddie-aesthetic": "mixed",
};

const categories: ContentCategory[] = girlsAttitudeBioCategories.map((cat) => ({
  id: cat.id,
  title: cat.title,
  emoji: cat.emoji,
  description: cat.description,
  accent: categoryAccentMap[cat.id] || "pink",
  items: cat.bios.map((bio, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: bio.text,
    category: cat.id,
    vibe: bio.vibe,
    tags: bio.tags,
    translation: bio.translation,
    language: cat.id === "hindi-tevar" ? "Hindi" : "English",
  })),
}));

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "525+ Savage & Queen Bios · Updated 2026",
    titlePrimary: "Instagram Bio for Girls Attitude",
    titleSecondary: "500+ Savage & Queen Bios (2026)",
    subheading:
      "Rule your feed with an unapologetic attitude bio for instagram for girl. Bold, savage, and independent bios engineered for confident women.",
    stats: [
      { value: "525+", label: "Attitude Bios" },
      { value: "7", label: "Curated Styles" },
      { value: "1-Click", label: "Instant Copy" },
      { value: "2026", label: "Trending Layouts" },
    ],
  },
  siloTeaser: {
    badge: "Parent Category",
    title: "Looking for Soft, Cute or Aesthetic Bios?",
    description: "Explore our master girls bio directory for aesthetic, pastel, and cute quotes.",
    items: [
      {
        title: "All Instagram Bios for Girls",
        href: "/bios/instagram-bio-for-girls",
        emoji: "🌸",
        badge: "Master Hub",
        description: "500+ cute, aesthetic, VIP, and simple bio ideas for girls.",
        ctaText: "← Back to Master Girls Bios",
      },
      {
        title: "Swag Attitude for Girls",
        href: "/bios/swag-attitude-bio-for-instagram-for-girl",
        emoji: "🔥",
        badge: "Drip & Trend",
        description: "Baddie aesthetic, streetwear drip, and modern stylish font bios.",
        ctaText: "View Swag Bios →",
      },
    ],
  },
  categories,
  tips: attitudeBioTips.map((t) => ({
    icon: t.icon,
    title: t.title,
    text: t.text,
  })),
  faqs: girlsFaqs.map((f) => ({
    question: f.q,
    answer: f.a,
  })),
  relatedPages: relatedPages.map((r) => ({
    href: r.href,
    title: r.title,
    emoji: r.emoji,
    description: r.description,
  })),
  seoIntro: {
    title: "Why an Attitude Bio for Instagram Defines Your Profile",
    paragraphs: [
      "True confidence speaks for itself, but a fierce instagram bio for girls attitude makes sure nobody forgets it. If you believe in owning your space and living unapologetically, your bio should match that energy.",
      "Explore 500+ royal and savage one-liners, including fearless queen attitude bio for instagram for girl templates designed for instant copy-paste.",
    ],
  },
  contentType: "bio",
  accentColor: "pink",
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
    name: "Swag Attitude Bio for Instagram for Girl",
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
  mainEntity: girlsFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};
