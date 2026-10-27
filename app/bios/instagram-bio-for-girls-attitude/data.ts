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
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Queens don't compete. They elevate. 👸✨\nCrown stays fixed · standards stay untouchable.\nLiving rent-free in a league of my own.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "I am not bossy. I have boss energy & executive presence. 💼👑\nBuilding an empire in silence.\nResults do all the talking.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Soft heart. Iron will. Unbreakable queen. 💎\nKindness is my virtue, not my vulnerability.\nCross the line and witness the storm. ⚡",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "Not a princess awaiting rescue. I own the castle. 🏰👑\nSelf-made, self-sustained, and unapologetically royal.",
        vibe: "Savage",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
      {
        text: "She remembered who she was and the entire game shifted. 🎮👑\nPlaying by my own rules.\nUndefeated in my own arena.",
        vibe: "Royal",
        tags: ["queen-energy", "attitude", "girls attitude"],
      },
    ],
  },
  {
    id: "savage-comebacks",
    title: "Savage & Sassy Comeback Bios",
    emoji: "🔥",
    description: "Razor-sharp savage comeback bios to shut down haters effortlessly",
    bios: [
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Too real for fake company. Too rare for average minds. 🐺\nPolite to everyone, close to nobody.\nZero room for lukewarm energy. ⚡",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "Underestimate me. That'll be entertaining. 🎭\nI don't hold grudges · I hold standards.\nYour opinion was not included in my budget. 💸",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "I'm not for everyone. I'm a limited edition luxury. 💎\nTake notes or take a seat.\nEither way, you're watching. 🍿",
        vibe: "Savage",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
      {
        text: "My silence isn't submission — it's plotting. ♟️\nClassy enough to walk away, savage enough to win.\nDon't test the depths of my patience. 🌊",
        vibe: "Royal",
        tags: ["savage-comebacks", "attitude", "girls attitude"],
      },
    ],
  },
  {
    id: "unbothered-energy",
    title: "Unbothered & Zero Drama Bios",
    emoji: "💅",
    description: "Cool, detached, peaceful high-vibration girl status",
    bios: [
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Moisturized. Focused. Unbothered. Thriving. 🧴✨\nNo room for gossip when you're building a legacy.\nLiving in high-frequency peace. 🕊️",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "Energy too expensive to waste on pointless battles. 🪙\nWalking away in full glamour.\nPeace of mind is my ultimate flex. 🧘‍♀️",
        vibe: "Savage",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
      {
        text: "My block button is my favorite cosmetic filter. 🚫✨\nPreserving my aura at all costs.\nSilent moves, massive growth. 🌱",
        vibe: "Royal",
        tags: ["unbothered-energy", "attitude", "girls attitude"],
      },
    ],
  },
  {
    id: "high-value",
    title: "High-Value Woman & Mindset Bios",
    emoji: "💎",
    description: "High standards, elegance, self-worth, and dignity",
    bios: [
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "High-value woman: her price was paid in self-respect. 🏷️💎\nNot available for casual discounts.\nCommanding reverence, radiating grace. 🕊️",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "Elegance is refusal. I refuse anything less than exceptional. 🍷\nEducated mind · guarded heart · sovereign soul.\nStandards set in marble. 🏛️",
        vibe: "Savage",
        tags: ["high-value", "attitude", "girls attitude"],
      },
      {
        text: "She brings emotional intelligence and financial clarity to the table. 📊👑\nIndependent by choice, royal by nature.\nNever settling for the bare minimum. 🛑",
        vibe: "Royal",
        tags: ["high-value", "attitude", "girls attitude"],
      },
    ],
  },
  {
    id: "hindi-tevar",
    title: "Hindi Tevar & Desi Royal Sher",
    emoji: "🚩",
    description: "Royal Hindi attitude quotes and fierce tevar for girls",
    bios: [
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "पापा की परी नहीं, अपनी तकदीर की खुद रानी हूँ! 👑🔥\nतेवर खानदानी हैं, किसी की चापलूसी हमारी फितरत नहीं!\nशेरनी हूँ, अपनी दहाड़ पर जीती हूँ! 🦁",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हम वो हैं जिन्हें देखकर जलने वाले आज भी जलते हैं! 🔥\nहुस्न भी है और तेवर भी, संभाल सको तो संभालो!\nरॉयल अंदाज, देसी पहचान 🚩",
        vibe: "Savage",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
      {
        text: "हमारी बराबरी करने की औकात किसी में नहीं! ⚡\nआंखों में काजल और दिल में खुद्दारी!\nअकड़ तोड़ना हमें अच्छे से आता है! 💅",
        vibe: "Royal",
        tags: ["hindi-tevar", "attitude", "girls attitude"],
      },
    ],
  },
  {
    id: "two-line-punch",
    title: "Short 2-Line Attitude Punchlines",
    emoji: "⚡",
    description: "Concise 2-line attitude punchlines formatted with line breaks",
    bios: [
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Crown never slips. Standards never dip. 👑\nLiving sovereign in my own universe. ✨",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "Not your cup of tea? Good. I'm vintage champagne. 🍾\nExpensive taste, unreachable standards. 💎",
        vibe: "Savage",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
      {
        text: "She is fire and silk in equal measure. 🌪️\nHandle with care, or burn with regret. 🔥",
        vibe: "Royal",
        tags: ["two-line-punch", "attitude", "girls attitude"],
      },
    ],
  },
  {
    id: "baddie-aesthetic",
    title: "Baddie & Streetwear Swagger Bios",
    emoji: "🕶️",
    description: "Modern drip, trendy slang, and confident baddie vibes",
    bios: [
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Baddie with a business plan and supreme drip. 📈🕶️\nMaking money moves while looking effortlessly immaculate.\nMain character in every chapter. 🎬",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Too glam to give a damn. Too ambitious to look back. 💅🚀\nPretty face, savage bank account.\nSetting trends they will copy next season. 🛍️",
        vibe: "Savage",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
      {
        text: "Lip gloss popping, investments growing. 💄💹\nNot your average girl, not your typical story.\nLiving life in exclusive VIP mode. 💎",
        vibe: "Royal",
        tags: ["baddie-aesthetic", "attitude", "girls attitude"],
      },
    ],
  },
];

export const attitudeBioTips = [
  {
    icon: "🎯",
    title: "1. Lead with a High-Impact Hook",
    text: "Your first line establishes your authority in under two seconds. Avoid starting with mundane labels or filler greetings. Open immediately with your most magnetic attitude statement — whether that's an unapologetic declaration like 'Queens don't compete. They elevate.' or a sharp one-liner. Punch first, captivate immediately.",
  },
  {
    icon: "📏",
    title: "2. Master Character Budgeting (Under 150)",
    text: "Instagram enforces a strict 150-character limit for bio text. A world-class attitude bio never wastes characters on filler words. Aim for 80 to 135 characters, leaving breathing room so that the layout feels spacious, confident, and clutter-free rather than crammed against the edge.",
  },
  {
    icon: "↵",
    title: "3. Engineer Visual Symmetry with Line Breaks",
    text: "Single unbroken blocks of text cause cognitive fatigue and get skimmed over. Format your bio into 2 to 3 distinct lines using vertical pipes (|), centered bullet dots (·), or clean line breaks. This creates visual rhythm and makes your Instagram profile look professional, intentional, and aesthetically elevated.",
  },
  {
    icon: "✦",
    title: "4. Curate Meaningful Symbols & Emojis",
    text: "Limit yourself to 1–2 high-aesthetic emojis or Unicode symbols per line (such as ✦, 👑, 💎, 🕊️, 🥂, or 🖤). Overloading 6+ random emojis dilutes your attitude and appears immature. Placing symbols at the start or end of lines creates clean bullet markers that anchor your reader's eyes.",
  },
  {
    icon: "🪞",
    title: "5. Align with Your Authentic Persona",
    text: "The most magnetic attitude is rooted in genuine self-worth, not hollow hostility. Whether your vibe is soft-girl cute with an edge, executive boss babe, royal queen, or mysterious dark aesthetic, choose a bio that reflects who you truly are so your Stories, Reels, and DMs align seamlessly.",
  },
  {
    icon: "🔗",
    title: "6. Close with a Purposeful Call-to-Action",
    text: "Elite profiles end with intent. Close your bio with a subtle directive that guides visitors — such as '✨ Collabs: DMs open', '🔐 Exclusive drops below ↓', or a signature motto like 'Sovereign in 2026 👑'. A crisp closing statement gives your profile a polished, complete finish.",
  },
];

export const girlsFaqs = [
  {
    q: "What is the best instagram bio for girls attitude in 2026?",
    a: "The best instagram bio for girls attitude combines undeniable confidence with effortless coolness. Top-performing choices include: 'Drip check: immaculate. Attitude: non-negotiable. 💧👑 · Too glam to give a damn · Serving unbothered peace' and 'My vibe is designer. My attitude is priceless. 💎💅 · Never available for average conversations.' These bios make an immediate impression by communicating high self-worth.",
  },
  {
    q: "How do I choose an attitude bio for instagram for girl?",
    a: "When choosing an attitude bio for instagram for girl, match your personal archetype — whether queen energy, savage independent, or dark aesthetic. A great girl attitude bio for instagram sets clear boundaries and radiates queen energy without coming across as aggressive.",
  },
  {
    q: "What makes a girl attitude bio for instagram stand out?",
    a: "A girl attitude bio for instagram stands out when it pairs original wording with clean spacing and 1–2 aesthetic emojis (👑, 💎, ✦). Avoid clichés and focus on authentic self-sufficiency and high standards.",
  },
  {
    q: "Can I use stylish Unicode fonts in my instagram bio for girls attitude?",
    a: "Yes! Unicode-styled fonts in an attitude bio for instagram for girl add visual texture and VIP flair. Use our built-in Font Generator to copy cursive, small-caps, or bold attitude bios directly into Instagram.",
  },
  {
    q: "What are some good 2-line instagram bio for girls attitude ideas?",
    a: "Punchy 2-line girl attitude bio for instagram options like 'Not a princess awaiting rescue · I own the castle 🏰👑' or 'Soft heart · Iron willpower 💎' fit Instagram's 150-character limit cleanly.",
  },
];

export const relatedPages: RelatedPage[] = [
  {
    href: "/bios/swag-attitude-bio-for-instagram-for-girl",
    title: "Swag Attitude Bio for Girls",
    emoji: "💅",
    description: "500+ savage, stylish & queen energy swag bios",
  },
  {
    href: "/bios/instagram-bio-for-girls",
    title: "Instagram Bio for Girls (All Vibes)",
    emoji: "🌸",
    description: "450+ cute, aesthetic, VIP & Hindi bios for girls",
  },
  {
    href: "/bios/instagram-stylish-bio",
    title: "Instagram Stylish Bio",
    emoji: "✨",
    description: "500+ stylish bios with custom font generator",
  },
  {
    href: "/bios/instagram-bio-for-boys-attitude",
    title: "Attitude Bio for Boys",
    emoji: "⚡",
    description: "Best swag, king & savage attitude bios for boys",
  },
];

export const pageMetadata = {
  title: "Instagram Bio for Girls Attitude (2026) – 500+ Savage & Queen Bios",
  description:
    "Copy 500+ savage instagram bio for girls attitude. Unleash queen energy with bold, unbothered attitude bio for instagram for girl templates ready to paste.",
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
  "swag-girls": "mixed",
  "vip-bios": "amber",
  "cute-stylish": "cyan",
  "savage-girls": "purple",
  "independent-unbothered": "emerald",
  "classy-sophisticated": "amber",
  "dark-mysterious": "purple",
  "two-line-punchy": "pink",
  "short-one-line": "mixed",
  "hindi-attitude-shayari": "pink",
  "font-styled-aesthetic": "purple",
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
    language: cat.id === "hindi-attitude-shayari" ? "Hindi" : "English",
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
      { value: "12", label: "Curated Styles" },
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
