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
    id: "attitude",
    label: "Attitude Instagram Names for Boys",
    emoji: "🔥",
    description:
      "Discover 360+ best Instagram names for boys and cool Instagram usernames for boys. Copy king, sigma, dark aesthetic & stylish attitude handles in 1 click.",
    usernames: [
      {
        username: "venom.monarch",
        meaning:
          "Dangerous royalty — lethal energy with natural authority for an instagram name attitude.",
        tags: ["attitude"],
      },
      {
        username: "silent.havoc",
        meaning:
          "Quiet destruction — intimidating instagram name attitude through powerful restraint.",
        tags: ["quiet", "destructive", "intimidating"],
      },
      {
        username: "iron.recoil",
        meaning: "Hard material + kickback force — top instagram usernames for boys.",
        tags: ["hard", "resistant", "force"],
      },
      {
        username: "zero.remorse",
        meaning: "No apologies, no looking back — pure instagram name attitude in two words.",
        tags: ["no regrets", "bold", "fierce"],
      },
      {
        username: "throne.of.one",
        meaning: "Single empire — lone sovereign energy among instagram usernames for boys.",
        tags: ["king", "solo", "power"],
      },
      {
        username: "apex.predator.x",
        meaning: "Top of the food chain with modern clean suffix.",
        tags: ["power", "apex", "modern"],
      },
      {
        username: "uncrowned.king",
        meaning: "Needs no title to hold authority — iconic instagram name attitude.",
        tags: ["king", "authority", "subtle"],
      },
      {
        username: "wolf.without.pack",
        meaning: "Fierce independence — answers to no one.",
        tags: ["wolf", "independent", "lone"],
      },
      {
        username: "lethal.dynasty",
        meaning: "Building generational power quietly behind closed doors.",
        tags: ["dynasty", "power", "attitude"],
      },
      {
        username: "shadow.supremacy",
        meaning: "Ruling the dark with quiet, untouchable confidence.",
        tags: ["shadow", "supreme", "attitude"],
      },
      {
        username: "raw.sovereign",
        meaning: "Self-made king living on his own terms.",
        tags: ["sovereign", "raw", "attitude"],
      },
      {
        username: "vortex.rebel",
        meaning: "Cosmic chaos breaking through traditional boundaries.",
        tags: ["rebel", "vortex", "attitude"],
      },
      {
        username: "raw.tyrant",
        meaning: "Uncompromising power that bends rules to fit.",
        tags: ["tyrant", "power", "rule"],
      },
      {
        username: "silent.assassin.boy",
        meaning: "Quiet execution with devastating accuracy.",
        tags: ["silent", "precision", "deadly"],
      },
      {
        username: "iron.sovereign",
        meaning: "An empire built on physical and mental steel.",
        tags: ["iron", "sovereign", "empire"],
      },
      {
        username: "blackout.syndicate",
        meaning: "Nocturnal authority operating in complete stealth.",
        tags: ["blackout", "stealth", "syndicate"],
      },
      {
        username: "venom.vanguard",
        meaning: "Leading the front line with lethal confidence.",
        tags: ["venom", "vanguard", "frontline"],
      },
      {
        username: "untamed.warlord",
        meaning: "Barbaric strength coupled with strategic mind.",
        tags: ["warlord", "untamed", "strength"],
      },
      {
        username: "rebel.protocol",
        meaning: "Disobeying mediocrity on every single metric.",
        tags: ["rebel", "protocol", "disrupt"],
      },
      {
        username: "ruthless.reign",
        meaning: "Governing his kingdom without showing weakness.",
        tags: ["ruthless", "reign", "king"],
      },
      {
        username: "bad.influence.hq",
        meaning: "Charming troublemaker leading the crew.",
        tags: ["bad", "influence", "trouble"],
      },
      {
        username: "vicious.vortex",
        meaning: "A spinning storm of ambition and aggression.",
        tags: ["vicious", "vortex", "storm"],
      },
      {
        username: "dark.horse.sigma",
        meaning: "The overlooked competitor who takes the crown.",
        tags: ["darkhorse", "sigma", "champion"],
      },
      {
        username: "cold.calculated.moves",
        meaning: "Never acting on emotion; pure game theory.",
        tags: ["cold", "strategy", "gametheory"],
      },
      {
        username: "bulletproof.mindset",
        meaning: "Criticism bounces off like cheap lead.",
        tags: ["bulletproof", "mindset", "shield"],
      },
      {
        username: "renegade.king",
        meaning: "A king who overthrew his own corrupt masters.",
        tags: ["renegade", "king", "freedom"],
      },
      {
        username: "savage.commander",
        meaning: "Barking orders that guarantee victory.",
        tags: ["commander", "savage", "victory"],
      },
      {
        username: "feral.alpha",
        meaning: "Wild instincts guided by sharp intellect.",
        tags: ["feral", "alpha", "instinct"],
      },
      {
        username: "titan.wrath",
        meaning: "Ancient colossal force crushing obstacles.",
        tags: ["titan", "wrath", "crush"],
      },
      {
        username: "phantom.strike",
        meaning: "Disappearing before the enemy realizes what hit them.",
        tags: ["phantom", "strike", "stealth"],
      },
      {
        username: "zero.mercy.zone",
        meaning: "Entering territory where mistakes are fatal.",
        tags: ["zeromercy", "fatal", "strict"],
      },
      {
        username: "lethal.logic",
        meaning: "Arguments so airtight they silence whole rooms.",
        tags: ["logic", "lethal", "intellect"],
      },
      {
        username: "sovereign.beast",
        meaning: "A noble beast answering to no human master.",
        tags: ["sovereign", "beast", "untamed"],
      },
      {
        username: "guerilla.tactics",
        meaning: "Asymmetric warfare against status quo limits.",
        tags: ["guerilla", "warfare", "tactics"],
      },
      {
        username: "dreadnought.pulse",
        meaning: "Heavy naval firepower plowing through storms.",
        tags: ["dreadnought", "heavy", "naval"],
      },
      {
        username: "havoc.maker",
        meaning: "Creating chaos that shatters predictable patterns.",
        tags: ["havoc", "chaos", "disrupt"],
      },
      {
        username: "viper.strike.boy",
        meaning: "Coiled patience followed by lightning venom.",
        tags: ["viper", "strike", "venom"],
      },
      {
        username: "barbaric.brilliance",
        meaning: "Raw primal power backed by genius intellect.",
        tags: ["barbaric", "primal", "genius"],
      },
      {
        username: "ironclad.rebel",
        meaning: "Armored against every attempt to subvert him.",
        tags: ["ironclad", "armor", "rebel"],
      },
      {
        username: "nocturnal.tycoon",
        meaning: "Building empires while competitors are sleeping.",
        tags: ["nocturnal", "tycoon", "empire"],
      },
      {
        username: "savage.monolith",
        meaning: "A towering stone monument that weather cannot erode.",
        tags: ["monolith", "stone", "enduring"],
      },
      {
        username: "unforgiven.warlord",
        meaning: "Carrying scars with pride and zero regret.",
        tags: ["unforgiven", "scars", "pride"],
      },
      {
        username: "hellfire.herald",
        meaning: "Announcing the arrival of intense ambition.",
        tags: ["hellfire", "herald", "flame"],
      },
      {
        username: "grim.reaper.fit",
        meaning: "Dressed in monochrome death to excuses.",
        tags: ["grim", "reaper", "noexcuses"],
      },
      {
        username: "gladiator.mind",
        meaning: "Born for the arena; death before surrender.",
        tags: ["gladiator", "arena", "victory"],
      },
      {
        username: "stealth.supremacy",
        meaning: "Dominating the shadows without leaving footprints.",
        tags: ["stealth", "shadow", "dominate"],
      },
      {
        username: "unruly.titan",
        meaning: "Too large for any cage society constructed.",
        tags: ["titan", "cage", "free"],
      },
      {
        username: "vandal.virtuoso",
        meaning: "Defacing outdated traditions with modern mastery.",
        tags: ["vandal", "mastery", "art"],
      },
      {
        username: "crusader.wrath",
        meaning: "Righteous anger channeled into physical goals.",
        tags: ["crusader", "wrath", "focus"],
      },
      {
        username: "black.ops.operator",
        meaning: "Classified mission: private wealth and peace.",
        tags: ["blackops", "stealth", "wealth"],
      },
      {
        username: "berserker.mode",
        meaning: "Unlocking primal adrenaline to smash barriers.",
        tags: ["berserker", "adrenaline", "primal"],
      },
      {
        username: "shadow.monarch.boy",
        meaning: "Ruling the unseen shadows with absolute authority.",
        tags: ["shadow", "monarch", "authority"],
      },
      {
        username: "reign.of.terror.fit",
        meaning: "Intimidating style that commands immediate space.",
        tags: ["terror", "intimidate", "style"],
      },
      {
        username: "lone.wolf.syndicate",
        meaning: "An army of one with the focus of a pack.",
        tags: ["lonewolf", "armyofone", "focus"],
      },
      {
        username: "rebel.without.fear",
        meaning: "Terrified of nothing except dying average.",
        tags: ["fearless", "rebel", "ambition"],
      },
      {
        username: "lethal.trajectory",
        meaning: "On an unswerving path toward global dominance.",
        tags: ["trajectory", "dominance", "path"],
      },
      {
        username: "cold.blood.king",
        meaning: "Warm heart for family, ice water for rivals.",
        tags: ["coldblood", "ice", "king"],
      },
      {
        username: "iron.will.dynasty",
        meaning: "Generations of relentless work ethic embodied.",
        tags: ["ironwill", "dynasty", "legacy"],
      },
      {
        username: "unstoppable.force.x",
        meaning: "Physics dictates that nothing can halt his march.",
        tags: ["unstoppable", "force", "march"],
      },
      {
        username: "warlord.syndicate",
        meaning: "Commanding global networks with iron focus.",
        tags: ["warlord", "syndicate", "focus"],
      },
      {
        username: "savage.sentinel",
        meaning: "Guarding the perimeter with zero tolerance.",
        tags: ["savage", "sentinel", "guard"],
      },
      {
        username: "apex.operator.x",
        meaning: "Peak performance under extreme conditions.",
        tags: ["apex", "operator", "tactical"],
      },
      {
        username: "vanguard.monarch",
        meaning: "Frontline ruler who breaks defensive barriers.",
        tags: ["vanguard", "monarch", "attitude"],
      },
      {
        username: "ironclad.sovereign",
        meaning: "Armored king who yields to no competitor.",
        tags: ["ironclad", "sovereign", "strength"],
      },
      {
        username: "grim.overseer",
        meaning: "Serious, uncompromising commander of modern enterprises.",
        tags: ["grim", "overseer", "commander"],
      },
      {
        username: "apex.retribution",
        meaning: "Peak justice delivered with cold discipline.",
        tags: ["apex", "retribution", "justice"],
      },
      {
        username: "zero.compromise.x",
        meaning: "Standards set in titanium; zero negotiation.",
        tags: ["zero compromise", "standards", "bold"],
      },
      {
        username: "rebel.commander.99",
        meaning: "Leading insurgencies against mediocre thinking.",
        tags: ["rebel", "commander", "leader"],
      },
      {
        username: "shadow.warlord",
        meaning: "Quiet tactician who moves pieces from the dark.",
        tags: ["shadow", "warlord", "tactics"],
      },
      {
        username: "titan.imperator",
        meaning: "Colossal strength governing personal territory.",
        tags: ["titan", "imperator", "power"],
      },
      {
        username: "storm.harbinger",
        meaning: "Signaling major changes before rivals wake up.",
        tags: ["storm", "harbinger", "disruption"],
      },
      {
        username: "feral.discipline",
        meaning: "Wild explosive hunger tamed by razor discipline.",
        tags: ["feral", "discipline", "focus"],
      },
      {
        username: "dusk.predator",
        meaning: "Hunting ambitious goals when competitors clock out.",
        tags: ["dusk", "predator", "night grind"],
      },
      {
        username: "ruthless.clarity",
        meaning: "Cutting through emotional clutter with cold logic.",
        tags: ["ruthless", "clarity", "logic"],
      },
      {
        username: "obsidian.fury",
        meaning: "Black volcanic glass that slices with extreme precision.",
        tags: ["obsidian", "fury", "sharp"],
      },
      {
        username: "throne.architect",
        meaning: "Building personal empires from raw stone foundations.",
        tags: ["throne", "architect", "builder"],
      },
      {
        username: "venomous.verdict",
        meaning: "Final judgment passed on haters and doubters.",
        tags: ["venomous", "verdict", "final"],
      },
      {
        username: "valiant.specter",
        meaning: "Brave phantom walking unscarred through fire.",
        tags: ["valiant", "specter", "brave"],
      },
      {
        username: "cold.reign.x",
        meaning: "Unemotional leadership during high-stakes pressure.",
        tags: ["cold reign", "leadership", "pressure"],
      },
      {
        username: "silent.baron",
        meaning: "Aristocratic industrialist who needs no introduction.",
        tags: ["silent", "baron", "status"],
      },
      {
        username: "steel.avenger",
        meaning: "Forged in hardship, returning to conquer.",
        tags: ["steel", "avenger", "resilient"],
      },
      {
        username: "unbroken.vow.x",
        meaning: "Promises to yourself that are kept at all costs.",
        tags: ["unbroken", "vow", "integrity"],
      },
      {
        username: "apex.conqueror",
        meaning: "Ascending to the summit and claiming the view.",
        tags: ["apex", "conqueror", "summit"],
      },
      {
        username: "wolf.monarch",
        meaning: "Alpha ruler who protects the boundary lines.",
        tags: ["wolf", "monarch", "alpha"],
      },
      {
        username: "iron.sentinel.x",
        meaning: "Unmoving guardian of personal ethics.",
        tags: ["iron", "sentinel", "guardian"],
      },
      {
        username: "dread.commander",
        meaning: "Intimidating opponent whose track record intimidates.",
        tags: ["dread", "commander", "record"],
      },
      {
        username: "sovereign.strike",
        meaning: "Decisive intervention that ends contests instantly.",
        tags: ["sovereign", "strike", "decisive"],
      },
    ],
  },
  {
    id: "hustle-sigma",
    label: "Sigma & Hustle Mindset",
    emoji: "⚡",
    description:
      "Discover 360+ best Instagram names for boys and cool Instagram usernames for boys. Copy king, sigma, dark aesthetic & stylish attitude handles in 1 click.",
    usernames: [
      {
        username: "stealth.wealth",
        meaning: "Quiet success — the sigma philosophy in two rhyming words.",
        tags: ["hustle-sigma"],
      },
      {
        username: "calm.ambition",
        meaning: "Dangerous focus — not loud, but completely unstoppable.",
        tags: ["focus", "ambition", "calm"],
      },
      {
        username: "compound.effect",
        meaning: "Financial growth principle — intellectual hustle identity.",
        tags: ["growth", "finance", "smart"],
      },
      {
        username: "silent.equity",
        meaning: "Quiet ownership — high-value masculine instagram usernames for boys.",
        tags: ["value", "ownership", "business"],
      },
      {
        username: "lone.architect",
        meaning: "Building his own world without needing anyone's permission.",
        tags: ["builder", "independent", "creator"],
      },
      {
        username: "relentless.x",
        meaning: "Never stopping — single power word with modern suffix.",
        tags: ["perseverance", "hard", "power"],
      },
      {
        username: "monk.mode.on",
        meaning: "Complete detachment from distractions for intense goal achievement.",
        tags: ["monk", "discipline", "sigma"],
      },
      {
        username: "apex.venture",
        meaning: "Scaling the highest peaks in career, fitness, and life.",
        tags: ["venture", "apex", "hustle"],
      },
      {
        username: "iron.routine",
        meaning: "Unbreakable daily habits forged in relentless discipline.",
        tags: ["iron", "routine", "sigma"],
      },
      {
        username: "alpha.blueprint",
        meaning: "Master architectural plan for personal excellence.",
        tags: ["alpha", "blueprint", "hustle"],
      },
      {
        username: "compound.interest.boy",
        meaning: "Letting exponential math do the heavy lifting.",
        tags: ["compound", "interest", "wealth"],
      },
      {
        username: "equity.over.ego",
        meaning: "Owning the assets instead of leasing the illusion.",
        tags: ["equity", "assets", "ownership"],
      },
      {
        username: "sigma.grindset.7",
        meaning: "Up before sunrise, executing the solitary checklist.",
        tags: ["sigma", "grindset", "discipline"],
      },
      {
        username: "cashflow.conqueror",
        meaning: "Building multiple streams of passive cash.",
        tags: ["cashflow", "passive", "investing"],
      },
      {
        username: "monopoly.tactician",
        meaning: "Acquiring prime real estate while others buy toys.",
        tags: ["monopoly", "tactician", "realestate"],
      },
      {
        username: "quiet.capital",
        meaning: "Nine figures in the bank, driving a regular sedan.",
        tags: ["quiet", "capital", "stealthwealth"],
      },
      {
        username: "asymmetric.bets",
        meaning: "Low downside risk with infinite upside reward.",
        tags: ["asymmetric", "risk", "reward"],
      },
      {
        username: "deep.work.monk",
        meaning: "Four hours of uninterrupted flow beating 12-hour fakes.",
        tags: ["deepwork", "focus", "monk"],
      },
      {
        username: "asset.allocator",
        meaning: "Deploying capital with cold mathematical precision.",
        tags: ["assets", "capital", "precision"],
      },
      {
        username: "dividend.drip",
        meaning: "Waking up richer than when you went to sleep.",
        tags: ["dividend", "passive", "wealth"],
      },
      {
        username: "the.lone.capitalist",
        meaning: "Building software that sells around the clock.",
        tags: ["capitalist", "software", "leverage"],
      },
      {
        username: "zero.debt.zen",
        meaning: "Owe nothing to no man; ultimate spiritual freedom.",
        tags: ["nodebt", "freedom", "zen"],
      },
      {
        username: "scalable.hustle",
        meaning: "Decoupling time from income through media and code.",
        tags: ["scale", "leverage", "code"],
      },
      {
        username: "macro.visionary",
        meaning: "Anticipating five-year trends while others scroll.",
        tags: ["macro", "trends", "visionary"],
      },
      {
        username: "sweat.equity.king",
        meaning: "Pouring physical labor into equity that compounds.",
        tags: ["sweat", "equity", "compounding"],
      },
      {
        username: "cold.call.crusader",
        meaning: "Fearless on the phone; closing seven-figure deals.",
        tags: ["sales", "closing", "deals"],
      },
      {
        username: "venture.vanguard",
        meaning: "Funding the founders who build the next decade.",
        tags: ["venture", "startups", "investing"],
      },
      {
        username: "protocol.founder",
        meaning: "Writing decentralized rules that replace middlemen.",
        tags: ["founder", "crypto", "builder"],
      },
      {
        username: "wealth.in.silence",
        meaning: "The loudest man in the room is the weakest.",
        tags: ["silence", "stealth", "wealth"],
      },
      {
        username: "relentless.operator",
        meaning: "Turning operational friction into streamlined profit.",
        tags: ["operator", "efficiency", "profit"],
      },
      {
        username: "bull.market.mindset",
        meaning: "Hunting value in crashes and printing in runs.",
        tags: ["bull", "markets", "stocks"],
      },
      {
        username: "leverage.architect",
        meaning: "Using code, capital, labor, and media to win.",
        tags: ["leverage", "naval", "systems"],
      },
      {
        username: "arbitrage.artist",
        meaning: "Finding price discrepancies and extracting juice.",
        tags: ["arbitrage", "trading", "profit"],
      },
      {
        username: "solitary.strategist",
        meaning: "Chess grandmaster thinking five moves ahead.",
        tags: ["chess", "strategy", "moves"],
      },
      {
        username: "high.yield.habits",
        meaning: "Daily routines engineered for maximum mental ROI.",
        tags: ["habits", "roi", "discipline"],
      },
      {
        username: "bootstrapped.billion",
        meaning: "Self-funded from day one; no board to answer to.",
        tags: ["bootstrapped", "founder", "freedom"],
      },
      {
        username: "focus.over.fame",
        meaning: "Take the money and the privacy; keep the spotlight.",
        tags: ["privacy", "focus", "freedom"],
      },
      {
        username: "discipline.beats.talent",
        meaning: "Showing up every day when motivation died weeks ago.",
        tags: ["discipline", "consistency", "grind"],
      },
      {
        username: "the.stoic.builder",
        meaning: "Indifferent to praise, unmoved by temporary crashes.",
        tags: ["stoic", "builder", "endurance"],
      },
      {
        username: "alpha.portfolio",
        meaning: "Diversified across precious metals, land, and code.",
        tags: ["portfolio", "investor", "alpha"],
      },
      {
        username: "sweat.and.code",
        meaning: "Combining manual grit with digital scale.",
        tags: ["grit", "code", "scale"],
      },
      {
        username: "unshakeable.thesis",
        meaning: "Deep conviction backed by months of research.",
        tags: ["conviction", "thesis", "research"],
      },
      {
        username: "boardroom.baron",
        meaning: "Commanding mergers and acquisitions with quiet poise.",
        tags: ["boardroom", "acquisitions", "business"],
      },
      {
        username: "liquidity.lord",
        meaning: "Cash reserves ready to pounce on bloodied streets.",
        tags: ["liquidity", "cash", "opportunity"],
      },
      {
        username: "midnight.mercenary",
        meaning: "Contract coding until the startup takes flight.",
        tags: ["coding", "developer", "freelance"],
      },
      {
        username: "systematic.scale",
        meaning: "Automating workflows so humans do only high-leverage work.",
        tags: ["automation", "systems", "scale"],
      },
      {
        username: "monk.mode.grind",
        meaning: "Zero alcohol, zero distractions, 100% focus.",
        tags: ["monkmode", "focus", "sobriety"],
      },
      {
        username: "compounding.character",
        meaning: "Integrity that pays compound interest over decades.",
        tags: ["integrity", "character", "legacy"],
      },
      {
        username: "offshore.optimist",
        meaning: "Global flags strategy for asset protection.",
        tags: ["offshore", "freedom", "global"],
      },
      {
        username: "equity.hunter",
        meaning: "Trading consulting time only for equity stakes.",
        tags: ["equity", "stakes", "advisor"],
      },
      {
        username: "relentless.reps",
        meaning: "Another pitch, another pull, another line of code.",
        tags: ["reps", "grit", "action"],
      },
      {
        username: "stealth.startup",
        meaning: "Pre-revenue secrecy, building the monster tool.",
        tags: ["stealth", "builder", "product"],
      },
      {
        username: "cashflow.catalyst",
        meaning: "Turning dormant balance sheets into cash machines.",
        tags: ["catalyst", "finance", "turnaround"],
      },
      {
        username: "founder.mentality",
        meaning: "First to arrive, last to leave, taking all heat.",
        tags: ["founder", "accountability", "lead"],
      },
      {
        username: "anti.fragile.operator",
        meaning: "Gaining strength from volatility and market shocks.",
        tags: ["antifragile", "taleb", "shocks"],
      },
      {
        username: "private.equity.pulse",
        meaning: "Re-engineering old-economy businesses for 10x.",
        tags: ["privateequity", "turnaround", "cash"],
      },
      {
        username: "solitary.scaler",
        meaning: "A one-person billion-dollar unicorn architecture.",
        tags: ["solofounder", "unicorn", "scale"],
      },
      {
        username: "legacy.over.likes",
        meaning: "Building assets that support great-grandchildren.",
        tags: ["legacy", "family", "generations"],
      },
      {
        username: "stealth.scaler",
        meaning: "Multiplying cash flow without making noise.",
        tags: ["stealth", "cashflow", "scale"],
      },
      {
        username: "compounding.alpha",
        meaning: "Patience and discipline turning into millions.",
        tags: ["compounding", "patience", "wealth"],
      },
      {
        username: "zero.distraction.boy",
        meaning: "Phone on airplane mode, executing blueprint.",
        tags: ["focus", "blueprint", "grind"],
      },
      {
        username: "silent.capital.x",
        meaning: "Building generational wealth without loud broadcasting.",
        tags: ["silent capital", "wealth", "sigma"],
      },
      {
        username: "scale.operator",
        meaning: "Scaling business ventures from 0 to 8 figures.",
        tags: ["scale", "operator", "business"],
      },
      {
        username: "equity.monarch",
        meaning: "Owning the platform rather than working for wages.",
        tags: ["equity", "monarch", "investing"],
      },
      {
        username: "relentless.index",
        meaning: "Tracking nonstop compounding daily improvements.",
        tags: ["relentless", "index", "compounding"],
      },
      {
        username: "hustle.doctrine",
        meaning: "Working while they party, investing while they spend.",
        tags: ["hustle", "doctrine", "discipline"],
      },
      {
        username: "monk.mode.scale",
        meaning: "Complete isolation to finish ambitious life projects.",
        tags: ["monk mode", "focus", "deep work"],
      },
      {
        username: "leverage.king",
        meaning: "Using code, capital, and media to multiply output.",
        tags: ["leverage", "king", "productivity"],
      },
      {
        username: "apex.portfolio",
        meaning: "Diversified investments yielding sovereign freedom.",
        tags: ["apex", "portfolio", "freedom"],
      },
      {
        username: "founder.frequency",
        meaning: "Operating on the visionary frequency of inventors.",
        tags: ["founder", "frequency", "innovator"],
      },
      {
        username: "stealth.wealth.x",
        meaning: "Millionaire mindset driving a reliable modest car.",
        tags: ["stealth wealth", "humble", "rich"],
      },
      {
        username: "compound.dynasty",
        meaning: "30-year time horizon that guarantees victory.",
        tags: ["compound", "dynasty", "long term"],
      },
      {
        username: "infinite.grind.co",
        meaning: "Loving the process more than the final trophy.",
        tags: ["grind", "process", "dedication"],
      },
      {
        username: "sigma.architect.x",
        meaning: "Designing a life outside the corporate rat race.",
        tags: ["sigma", "architect", "independent"],
      },
      {
        username: "cold.disciplinarian",
        meaning: "No mood-based decisions; pure scheduled execution.",
        tags: ["discipline", "cold", "execution"],
      },
      {
        username: "market.disruptor",
        meaning: "Breaking monopolistic industries with clean software.",
        tags: ["disruptor", "tech", "market"],
      },
      {
        username: "solo.venture.x",
        meaning: "Solo entrepreneur building high-margin digital products.",
        tags: ["solo venture", "bootstrap", "tech"],
      },
      {
        username: "equity.syndicate",
        meaning: "Private investment club moving capital decisively.",
        tags: ["equity", "syndicate", "deals"],
      },
      {
        username: "hyper.focus.mode",
        meaning: "Flow state where 12 hours feel like 20 minutes.",
        tags: ["hyper focus", "flow state", "deep work"],
      },
      {
        username: "zenith.capitalist",
        meaning: "Using free markets to build real infrastructure.",
        tags: ["zenith", "capitalist", "builder"],
      },
      {
        username: "uncompromised.aim",
        meaning: "Target locked on freedom; ignoring trivial drama.",
        tags: ["uncompromised", "aim", "target"],
      },
      {
        username: "stealth.operator.co",
        meaning: "Shipping updates while competitors sleep.",
        tags: ["stealth", "operator", "shipping"],
      },
      {
        username: "alpha.ledger",
        meaning: "Balance sheet in absolute pristine positive standing.",
        tags: ["alpha", "ledger", "finance"],
      },
      {
        username: "deep.work.czar",
        meaning: "Zero notifications, uninterrupted creative output.",
        tags: ["deep work", "czar", "focus"],
      },
      {
        username: "sovereign.asset",
        meaning: "Becoming so skilled that you cannot be replaced.",
        tags: ["sovereign", "asset", "rare skills"],
      },
      {
        username: "iron.patience.x",
        meaning: "Waiting 5 years for the perfect market timing.",
        tags: ["iron patience", "timing", "strategy"],
      },
    ],
  },
  {
    id: "aesthetic",
    label: "Aesthetic & Moody Dark",
    emoji: "🌙",
    description:
      "Discover 360+ best Instagram names for boys and cool Instagram usernames for boys. Copy king, sigma, dark aesthetic & stylish attitude handles in 1 click.",
    usernames: [
      {
        username: "obsidian.drift",
        meaning: "Volcanic glass and slow movement — dark, sleek aesthetic.",
        tags: ["aesthetic"],
      },
      {
        username: "ashen.reverie",
        meaning: "Cool ash tones + daydreaming — moody and poetic.",
        tags: ["moody", "poetic", "grey"],
      },
      {
        username: "entropy.bloom",
        meaning: "Physics term for decay meets growth — intellectual tension.",
        tags: ["intellectual", "nature", "science"],
      },
      {
        username: "solace.in.smoke",
        meaning: "Peace found in impermanence — cinematic instagram usernames for boys.",
        tags: ["cinematic", "moody", "peace"],
      },
      {
        username: "nocturnal.grit",
        meaning: "Night-dwelling hustle — dark aesthetic with work ethic.",
        tags: ["night", "hustle", "grit"],
      },
      {
        username: "slate.frequency",
        meaning: "Neutral dark tone + invisible wave — minimal and cool.",
        tags: ["minimal", "cool", "neutral"],
      },
      {
        username: "phantom.echo",
        meaning: "Ghostly presence echoing through silent midnight halls.",
        tags: ["phantom", "echo", "dark"],
      },
      {
        username: "lunar.cipher",
        meaning: "Cryptic code under moonlight for mysterious creators.",
        tags: ["lunar", "cipher", "aesthetic"],
      },
      {
        username: "velvet.dusk",
        meaning: "Smooth twilight transition for moody photography feeds.",
        tags: ["velvet", "dusk", "aesthetic"],
      },
      {
        username: "zero.frequency",
        meaning: "Total silence before a massive sonic drop.",
        tags: ["zero", "frequency", "moody"],
      },
      {
        username: "nocturnal.nomad",
        meaning: "Wandering neon city avenues after 2 AM.",
        tags: ["nocturnal", "nomad", "city"],
      },
      {
        username: "analog.dusk",
        meaning: "Warm tape grain recorded during purple twilight.",
        tags: ["analog", "tape", "dusk"],
      },
      {
        username: "solitary.monolith",
        meaning: "A lone black stone pillar under starless skies.",
        tags: ["monolith", "stone", "minimal"],
      },
      {
        username: "midnight.espresso.x",
        meaning: "Black coffee steaming under rain-slicked streetlights.",
        tags: ["espresso", "coffee", "midnight"],
      },
      {
        username: "cyber.monk",
        meaning: "Zen spiritual discipline integrated into code.",
        tags: ["cyber", "zen", "monk"],
      },
      {
        username: "velvet.shadow.boy",
        meaning: "Dark textures absorbing light in empty rooms.",
        tags: ["velvet", "shadow", "dark"],
      },
      {
        username: "concrete.and.rain",
        meaning: "Brutalist architecture glistening in autumn drizzle.",
        tags: ["concrete", "rain", "brutalist"],
      },
      {
        username: "lofi.drifter",
        meaning: "Fuzzy vinyl crackles playing through vintage headphones.",
        tags: ["lofi", "vinyl", "drifter"],
      },
      {
        username: "lunar.orbit.x",
        meaning: "Cold orbital paths around the dark side of the moon.",
        tags: ["lunar", "orbit", "space"],
      },
      {
        username: "smoke.and.mirrors.boy",
        meaning: "Illusionist walking through foggy alleys.",
        tags: ["smoke", "mirrors", "mystery"],
      },
      {
        username: "astral.projection.fit",
        meaning: "Consciousness detached from physical limitations.",
        tags: ["astral", "spirit", "universe"],
      },
      {
        username: "subzero.silence",
        meaning: "Frozen tundra stillness where thoughts crystallize.",
        tags: ["subzero", "tundra", "ice"],
      },
      {
        username: "vintage.kodak.boy",
        meaning: "Grainy 35mm film documenting fleeting human moments.",
        tags: ["kodak", "film", "35mm"],
      },
      {
        username: "obsidian.relic",
        meaning: "Black volcanic glass carved into sacred tools.",
        tags: ["obsidian", "volcanic", "relic"],
      },
      {
        username: "dystopian.dusk",
        meaning: "Neon orange skies over towering industrial chimneys.",
        tags: ["dystopian", "industrial", "dusk"],
      },
      {
        username: "melancholy.miles",
        meaning: "Long highway drives listening to ambient post-rock.",
        tags: ["highway", "ambient", "postrock"],
      },
      {
        username: "tweed.and.thunder",
        meaning: "Dark academia wools weathering countryside storms.",
        tags: ["academia", "thunder", "tweed"],
      },
      {
        username: "vapor.drift",
        meaning: "Purple pastel steam dissipating into neon alleys.",
        tags: ["vapor", "neon", "retro"],
      },
      {
        username: "silent.aurora",
        meaning: "Green magnetic ribbons dancing over arctic fjords.",
        tags: ["aurora", "arctic", "nordic"],
      },
      {
        username: "paper.lantern.boy",
        meaning: "Warm candle flame floating down dark rivers.",
        tags: ["lantern", "candle", "river"],
      },
      {
        username: "cassette.culture",
        meaning: "Magnetic tape hiss carrying forgotten 80s synth.",
        tags: ["cassette", "synth", "retro"],
      },
      {
        username: "charcoal.canvas",
        meaning: "Rough black sketching capturing raw emotion.",
        tags: ["charcoal", "sketch", "art"],
      },
      {
        username: "urban.solitude.x",
        meaning: "Sitting on high rooftop fire escapes watching traffic.",
        tags: ["rooftop", "urban", "traffic"],
      },
      {
        username: "fog.and.flint",
        meaning: "Sparking a campfire in misty morning spruce woods.",
        tags: ["campfire", "spruce", "fog"],
      },
      {
        username: "crescent.wanderer",
        meaning: "Guided only by the thin sliver of silver moon.",
        tags: ["crescent", "moon", "wanderer"],
      },
      {
        username: "sepia.memoir",
        meaning: "Brown-tinted photographs preserving ancestral dignity.",
        tags: ["sepia", "ancestral", "photo"],
      },
      {
        username: "monochrome.drifter",
        meaning: "Living exclusively in shades of black, grey, white.",
        tags: ["monochrome", "grey", "minimal"],
      },
      {
        username: "echo.chamber.boy",
        meaning: "Reverberations of deep guitar distortion.",
        tags: ["echo", "guitar", "reverb"],
      },
      {
        username: "granite.and.glory",
        meaning: "Climbing bare rock cliffs with chalked fingers.",
        tags: ["granite", "rockclimbing", "cliffs"],
      },
      {
        username: "rainy.windowpane",
        meaning: "Watching droplets race down glass on grey days.",
        tags: ["rain", "window", "droplets"],
      },
      {
        username: "dusk.patrol",
        meaning: "Guarding the transition between sunset and midnight.",
        tags: ["dusk", "patrol", "guard"],
      },
      {
        username: "leather.and.parchment",
        meaning: "Old library manuscripts bound in worn leather.",
        tags: ["leather", "parchment", "library"],
      },
      {
        username: "hollow.reeds",
        meaning: "Wind whistling through frozen marshlands in winter.",
        tags: ["marsh", "winter", "reeds"],
      },
      {
        username: "polaroid.ghost",
        meaning: "Faded instant image of someone long forgotten.",
        tags: ["polaroid", "faded", "memory"],
      },
      {
        username: "misty.mountain.monk",
        meaning: "Meditating above cloud inversions on stone peaks.",
        tags: ["meditation", "peaks", "clouds"],
      },
      {
        username: "driftwood.drifter",
        meaning: "Ocean relics washed up on isolated northern rocks.",
        tags: ["driftwood", "ocean", "solitary"],
      },
      {
        username: "vintage.tachometer",
        meaning: "Orange needles revving past redline on classic dash.",
        tags: ["tachometer", "cars", "vintage"],
      },
      {
        username: "copper.kettle.boy",
        meaning: "Boiling mountain stream water over pine cones.",
        tags: ["copper", "pine", "outdoors"],
      },
      {
        username: "deep.blue.zenith",
        meaning: "The highest point of the sky right after sunset.",
        tags: ["zenith", "blue", "twilight"],
      },
      {
        username: "stormy.seas.navigator",
        meaning: "Steering through black swells with steady hands.",
        tags: ["storm", "seas", "sailor"],
      },
      {
        username: "desert.starlight",
        meaning: "Zero light pollution revealing the galactic core.",
        tags: ["desert", "milkyway", "stars"],
      },
      {
        username: "ember.and.ash",
        meaning: "The dying warmth of a midnight fire in the snow.",
        tags: ["ember", "ash", "fire"],
      },
      {
        username: "iron.lantern",
        meaning: "A heavy brass cage holding a solitary candle.",
        tags: ["lantern", "brass", "candle"],
      },
      {
        username: "shadow.boxer.boy",
        meaning: "Sparring with demons in cold basement gyms.",
        tags: ["boxing", "shadows", "gym"],
      },
      {
        username: "faded.denim.drifter",
        meaning: "Worn raw selvedge denim on cross-country rails.",
        tags: ["denim", "selvedge", "travel"],
      },
      {
        username: "whispering.pines",
        meaning: "Wind coursing through ancient Pacific Northwest firs.",
        tags: ["pines", "forest", "pnw"],
      },
      {
        username: "nocturne.notes",
        meaning: "Solo piano chords lingering in an empty recital hall.",
        tags: ["piano", "nocturne", "music"],
      },
      {
        username: "silver.mercury.x",
        meaning: "Liquid metal sliding effortlessly across cold slate.",
        tags: ["mercury", "liquid", "metal"],
      },
      {
        username: "monochrome.monk",
        meaning: "Living minimally in black and white.",
        tags: ["monochrome", "monk", "minimal"],
      },
      {
        username: "midnight.motorist",
        meaning: "Late night highway cruising in vintage cars.",
        tags: ["midnight", "highway", "vintage"],
      },
      {
        username: "subzero.drifter",
        meaning: "Navigating icy fjords under aurora skies.",
        tags: ["subzero", "fjords", "aurora"],
      },
      {
        username: "nocturnal.canvas",
        meaning: "Painting dark urban skylines under neon rain.",
        tags: ["nocturnal", "canvas", "moody"],
      },
      {
        username: "dusk.architect",
        meaning: "Designing minimalist shelters in twilight shadows.",
        tags: ["dusk", "architect", "minimal"],
      },
      {
        username: "monochrome.rebel",
        meaning: "Black and white portrait photography enthusiast.",
        tags: ["monochrome", "rebel", "photography"],
      },
      {
        username: "film.grain.poet",
        meaning: "Writing cinematic short stories on 35mm scans.",
        tags: ["film grain", "poet", "cinematic"],
      },
      {
        username: "analog.nomad.x",
        meaning: "Traveling across continents with an old Leica camera.",
        tags: ["analog", "nomad", "leica"],
      },
      {
        username: "slate.and.shadow",
        meaning: "Industrial concrete architecture and muted aesthetics.",
        tags: ["slate", "shadow", "concrete"],
      },
      {
        username: "neon.graveyard",
        meaning: "Vibrant retro neon signs glowing in abandoned alleys.",
        tags: ["neon", "graveyard", "cyberpunk"],
      },
      {
        username: "midnight.wanderer.co",
        meaning: "Strolling empty streets listening to lo-fi beats.",
        tags: ["midnight", "wanderer", "lofi"],
      },
      {
        username: "coffee.and.cassettes",
        meaning: "Black drip brew and magnetic audio tape warmth.",
        tags: ["coffee", "cassettes", "retro"],
      },
      {
        username: "subway.silhouette",
        meaning: "Mysterious traveller waiting on underground platforms.",
        tags: ["subway", "silhouette", "travel"],
      },
      {
        username: "vintage.overcoat",
        meaning: "Classic wool trench coats in rainy London weather.",
        tags: ["vintage", "overcoat", "classic"],
      },
      {
        username: "rain.and.reverb",
        meaning: "Heavy storms mixed with atmospheric guitar chords.",
        tags: ["rain", "reverb", "guitar"],
      },
      {
        username: "polaroid.outlaw",
        meaning: "Capturing authentic forbidden angles on instant film.",
        tags: ["polaroid", "outlaw", "analog"],
      },
      {
        username: "brutalist.echo",
        meaning: "Monumental raw concrete structures that echo.",
        tags: ["brutalist", "echo", "architecture"],
      },
      {
        username: "smoke.and.mirrors.x",
        meaning: "Illusionist aesthetic blurring reality and dreams.",
        tags: ["smoke", "mirrors", "illusion"],
      },
      {
        username: "industrial.haze",
        meaning: "Fog drifting past dockland steel cranes at sunrise.",
        tags: ["industrial", "haze", "fog"],
      },
      {
        username: "dark.academia.lad",
        meaning: "Leather-bound Latin books and tweed jackets.",
        tags: ["dark academia", "books", "tweed"],
      },
      {
        username: "asphalt.nomad",
        meaning: "Endless highway motorcycle road trips.",
        tags: ["asphalt", "nomad", "motorcycle"],
      },
      {
        username: "slate.horizon.x",
        meaning: "Muted grey storm clouds touching calm ocean water.",
        tags: ["slate", "horizon", "storm"],
      },
      {
        username: "vintage.apothecary",
        meaning: "Amber glass medicine bottles in antique curiosity shops.",
        tags: ["apothecary", "vintage", "antique"],
      },
      {
        username: "faded.denim.rebel",
        meaning: "Well-worn vintage selvedge denim and work boots.",
        tags: ["denim", "rebel", "vintage"],
      },
      {
        username: "nocturne.drifter",
        meaning: "Traveling only after the sun dips beneath hills.",
        tags: ["nocturne", "drifter", "night"],
      },
      {
        username: "solitary.lens.co",
        meaning: "Documenting human society from quiet park benches.",
        tags: ["solitary", "lens", "documentary"],
      },
      {
        username: "urban.monolith",
        meaning: "Standing immovable like a granite skyscraper.",
        tags: ["urban", "monolith", "skyscraper"],
      },
    ],
  },
  {
    id: "desi-attitude",
    label: "Desi & Royal Indian Boy",
    emoji: "🇮🇳",
    description:
      "Discover 360+ best Instagram names for boys and cool Instagram usernames for boys. Copy king, sigma, dark aesthetic & stylish attitude handles in 1 click.",
    usernames: [
      {
        username: "desi.monarch",
        meaning: "South Asian royalty — proud of heritage with supreme confidence.",
        tags: ["desi-attitude"],
      },
      {
        username: "pind.ka.sher",
        meaning: "Village lion — Punjabi pride and raw strength for an instagram name attitude.",
        tags: ["punjabi", "lion", "strength"],
      },
      {
        username: "arjun.voltage",
        meaning: "Epic warrior name + electric energy — modern Indian attitude.",
        tags: ["warrior", "energy", "modern"],
      },
      {
        username: "jatt.frequency",
        meaning: "Punjabi identity meets modern wave terminology.",
        tags: ["punjabi", "cool", "modern"],
      },
      {
        username: "zinda.dili",
        meaning: "Urdu/Hindi for living with a spirited heart — magnetic energy.",
        tags: ["urdu", "spirited", "heart"],
      },
      {
        username: "kabir.frequency",
        meaning: "Poetic name + modern frequency — deep and stylish.",
        tags: ["poetic", "indian", "stylish"],
      },
      {
        username: "nawab.reign",
        meaning: "Royal aristocratic aura with fearless modern swagger.",
        tags: ["nawab", "royal", "desi"],
      },
      {
        username: "sher.e.punjab",
        meaning: "Lion of Punjab — legendary courage and heritage pride.",
        tags: ["lion", "punjabi", "desi"],
      },
      {
        username: "desi.cipher",
        meaning: "Mysterious Indian creator moving with calculated precision.",
        tags: ["desi", "cipher", "attitude"],
      },
      {
        username: "yoddha.mind",
        meaning: "Warrior mindset rooted in ancient courage and honor.",
        tags: ["warrior", "mindset", "desi"],
      },
      {
        username: "sheikh.sahab.x",
        meaning: "Royal commanding presence with traditional honor.",
        tags: ["sheikh", "royal", "honor"],
      },
      {
        username: "badmash.company",
        meaning: "Loyal brotherhood ready for any confrontation.",
        tags: ["badmash", "brotherhood", "attitude"],
      },
      {
        username: "sardar.swag.boy",
        meaning: "Turban tied with pride, honor held above life.",
        tags: ["sardar", "turban", "pride"],
      },
      {
        username: "rajput.warrior.fit",
        meaning: "Descendant of kings who never bent their knee.",
        tags: ["rajput", "warrior", "history"],
      },
      {
        username: "yadav.brand.boy",
        meaning: "Ancient lineage, agricultural grit, modern swagger.",
        tags: ["yadav", "brand", "swag"],
      },
      {
        username: "nawab.of.bengal",
        meaning: "Heritage of refined poetry and immense wealth.",
        tags: ["nawab", "bengal", "wealth"],
      },
      {
        username: "desiest.don",
        meaning: "Local godfather looking after his community with love.",
        tags: ["don", "community", "desi"],
      },
      {
        username: "jaat.shaan.boy",
        meaning: "Unmatched physical stamina and fierce independence.",
        tags: ["jaat", "shaan", "desi"],
      },
      {
        username: "gurjar.royalty",
        meaning: "Historic ruling clan standing tall in every crowd.",
        tags: ["gurjar", "royalty", "clan"],
      },
      {
        username: "royal.maratha",
        meaning: "Swarajya warrior spirit inspired by Shivaji Maharaj.",
        tags: ["maratha", "shivaji", "warrior"],
      },
      {
        username: "banna.sahab",
        meaning: "Rajput prince commanding reverence without speaking.",
        tags: ["banna", "prince", "rajput"],
      },
      {
        username: "desi.vanguard",
        meaning: "Modern urban Indian taking global center stage.",
        tags: ["vanguard", "global", "desi"],
      },
      {
        username: "dost.ka.yaar",
        meaning: "The brother who shows up at 3 AM with no questions.",
        tags: ["dost", "yaar", "loyalty"],
      },
      {
        username: "hukum.hustle",
        meaning: "Royal command issued: get up and conquer.",
        tags: ["hukum", "command", "hustle"],
      },
      {
        username: "punjabi.sher",
        meaning: "The lion of Punjab roaring with generous laughter.",
        tags: ["punjabi", "sher", "lion"],
      },
      {
        username: "asli.king.in",
        meaning: "Real royalty defined by service, courage, and grit.",
        tags: ["asli", "king", "india"],
      },
      {
        username: "shahi.swag.x",
        meaning: "Aristocratic poise passed down five generations.",
        tags: ["shahi", "swag", "heritage"],
      },
      {
        username: "khandani.attitude",
        meaning: "Confidence bred from generations of integrity.",
        tags: ["khandani", "integrity", "attitude"],
      },
      {
        username: "desi.millionaire",
        meaning: "Tech wealth created in Bangalore, spent in villages.",
        tags: ["millionaire", "bangalore", "tech"],
      },
      {
        username: "desi.alpha.male",
        meaning: "Grounding presence, family protector, bold leader.",
        tags: ["alpha", "protector", "leader"],
      },
      {
        username: "kurta.pajama.swag",
        meaning: "Crisp starched white linen commanding respect at galas.",
        tags: ["kurta", "white", "swag"],
      },
      {
        username: "mooch.ki.shaan",
        meaning: "The mustache twirled with pride and unyielding honor.",
        tags: ["mooch", "honor", "pride"],
      },
      {
        username: "desi.gladiator",
        meaning: "Akhada wrestler forged in mustard oil and red clay.",
        tags: ["akhada", "wrestler", "kushti"],
      },
      {
        username: "delhi.six.badshah",
        meaning: "King of the old city alleyways and food bazaars.",
        tags: ["delhi", "badshah", "bazaar"],
      },
      {
        username: "mumbai.mafia.fit",
        meaning: "Street smart hustler turning chawls into high-rises.",
        tags: ["mumbai", "hustle", "city"],
      },
      {
        username: "bihari.babu.brand",
        meaning: "Cracking the toughest competitive exams on earth.",
        tags: ["bihari", "ias", "intellect"],
      },
      {
        username: "kisaan.ka.beta",
        meaning: "Farmer's son proud of the soil that feeds billions.",
        tags: ["kisaan", "farmer", "soil"],
      },
      {
        username: "royal.enfield.raja",
        meaning: "Thump of the Bullet roaring through mountain passes.",
        tags: ["bullet", "enfield", "raja"],
      },
      {
        username: "desi.wall.street",
        meaning: "Dalal street bull conquering equity markets.",
        tags: ["dalalstreet", "stocks", "bull"],
      },
      {
        username: "desi.cypher",
        meaning: "Underground gully rap spitting truth to power.",
        tags: ["gully", "rap", "truth"],
      },
      {
        username: "haryana.heavyweight",
        meaning: "Olympic wrestling gold medal mentality.",
        tags: ["haryana", "wrestling", "olympics"],
      },
      {
        username: "royal.bikaneri",
        meaning: "Desert fortress pride and heritage camel caravans.",
        tags: ["bikaneri", "desert", "fortress"],
      },
      {
        username: "lucknow.nawab.x",
        meaning: "Tehzeeb and manners sharp enough to disarm foes.",
        tags: ["lucknow", "tehzeeb", "manners"],
      },
      {
        username: "desi.godfather",
        meaning: "The elder whose word is stronger than written law.",
        tags: ["godfather", "elder", "word"],
      },
      {
        username: "jatt.lifestyle",
        meaning: "Tractors, fertile acres, and grand celebrations.",
        tags: ["jatt", "lifestyle", "punjab"],
      },
      {
        username: "bengali.babu.intellect",
        meaning: "Coffee house debates on world cinema and Tagore.",
        tags: ["bengali", "intellect", "tagore"],
      },
      {
        username: "south.indian.supremacy",
        meaning: "Filtering kaapi, launching satellites, staying humble.",
        tags: ["kaapi", "isro", "humble"],
      },
      {
        username: "gujju.business.brain",
        meaning: "Profit margins calculated before the chai arrives.",
        tags: ["gujarati", "business", "profit"],
      },
      {
        username: "royal.avadh",
        meaning: "Historic palatial dignity and refined feasts.",
        tags: ["avadh", "palace", "feast"],
      },
      {
        username: "desi.badmashi.hq",
        meaning: "Zero tolerance for disrespect on his home turf.",
        tags: ["badmashi", "respect", "turf"],
      },
      {
        username: "desi.maharaja",
        meaning: "Modern monarch ruling his industry with vision.",
        tags: ["maharaja", "monarch", "industry"],
      },
      {
        username: "zila.parishad.king",
        meaning: "Grassroots political authority rooted in the masses.",
        tags: ["grassroots", "politics", "power"],
      },
      {
        username: "dilli.da.munda",
        meaning: "Car with bass, personality with massive heart.",
        tags: ["dilli", "munda", "heart"],
      },
      {
        username: "desi.daredevil",
        meaning: "Performing crazy stunts with infectious grins.",
        tags: ["daredevil", "stunts", "courage"],
      },
      {
        username: "shahi.sawari",
        meaning: "Vintage Jeep cruising through royal farm lands.",
        tags: ["jeep", "sawari", "farm"],
      },
      {
        username: "desi.ironman",
        meaning: "Running marathons in blistering 45-degree heat.",
        tags: ["ironman", "marathon", "heat"],
      },
      {
        username: "desi.trailblazer",
        meaning: "First in the village to graduate abroad, returned to build.",
        tags: ["trailblazer", "village", "build"],
      },
      {
        username: "veer.jawan.spirit",
        meaning: "Sacrificing comfort for the protection of the flag.",
        tags: ["jawan", "flag", "sacrifice"],
      },
      {
        username: "royal.shaan.boy",
        meaning: "Pride in heritage, honor in every handshake.",
        tags: ["royal", "shaan", "desi"],
      },
      {
        username: "badmash.sher",
        meaning: "The brave lion guarding the family threshold.",
        tags: ["badmash", "sher", "lion"],
      },
      {
        username: "nawab.ki.shaan",
        meaning: "Aristocratic elegance and boundless generosity.",
        tags: ["nawab", "shaan", "elegance"],
      },
      {
        username: "rajputana.sher.x",
        meaning: "Warrior lion carrying ancestral Rajput battlefield courage.",
        tags: ["rajputana", "sher", "courage"],
      },
      {
        username: "desi.nawab.attitude",
        meaning: "Royal nawab demeanor backed by modern wealth.",
        tags: ["desi", "nawab", "royal"],
      },
      {
        username: "badshah_of_swag",
        meaning: "Emperor of Indian street swagger and sharp looks.",
        tags: ["badshah", "swag", "desi"],
      },
      {
        username: "hukumat.meri.hai",
        meaning: "Proclaiming sovereign rule over personal territory.",
        tags: ["hukumat", "rule", "independent"],
      },
      {
        username: "tevar.e.hindustan",
        meaning: "Patriotic Indian pride that shines internationally.",
        tags: ["tevar", "hindustan", "pride"],
      },
      {
        username: "shahi.andaaz.boy",
        meaning: "Royal gait and regal etiquette in everyday life.",
        tags: ["shahi", "andaaz", "boy"],
      },
      {
        username: "dabangg.chhora.in",
        meaning: "Fearless village boy ready to defend justice.",
        tags: ["dabangg", "chhora", "fearless"],
      },
      {
        username: "jaat.regiment.attitude",
        meaning: "Fierce community pride and battlefield heritage.",
        tags: ["jaat", "regiment", "attitude"],
      },
      {
        username: "sher.e.punjab_swag",
        meaning: "Lion of Punjab carrying royal turban majesty.",
        tags: ["sher e punjab", "swag", "royal"],
      },
      {
        username: "yadav.brand.tevar",
        meaning: "Historical warrior lineage that bows to nobody.",
        tags: ["yadav", "tevar", "brand"],
      },
      {
        username: "royal.thakur.swag",
        meaning: "Noble warrior pride rooted in ancient honor.",
        tags: ["thakur", "royal", "honor"],
      },
      {
        username: "khatarnak.munda",
        meaning: "A boy whose determination terrifies weak critics.",
        tags: ["khatarnak", "munda", "tough"],
      },
      {
        username: "desi.sigma.rule",
        meaning: "Indian lone wolf prioritizing family and empire.",
        tags: ["desi sigma", "family", "lone wolf"],
      },
      {
        username: "apna.time.layenge",
        meaning: "Building personal destiny through sheer grit.",
        tags: ["apna time", "destiny", "grit"],
      },
      {
        username: "tevar_apne_dum_pe",
        meaning: "Attitude backed by self-earned bank accounts.",
        tags: ["tevar", "apne dum pe", "self-made"],
      },
      {
        username: "shahi.khoon.tevar",
        meaning: "Royal blood in veins, zero tolerance for disrespect.",
        tags: ["shahi khoon", "tevar", "respect"],
      },
      {
        username: "bawal.munda.in",
        meaning: "Sensational young man turning heads everywhere.",
        tags: ["bawal", "munda", "charisma"],
      },
      {
        username: "aukaat.dikha.denge",
        meaning: "Quietly letting success answer boastful critics.",
        tags: ["aukaat", "success", "results"],
      },
      {
        username: "desi.don.official",
        meaning: "Playful boss title honoring cinematic heroes.",
        tags: ["desi don", "cinematic", "hero"],
      },
      {
        username: "zamindar.attitude",
        meaning: "Landowner dignity rooted in ancestral soil.",
        tags: ["zamindar", "dignity", "soil"],
      },
      {
        username: "sultan.of.delhi",
        meaning: "Ruling North Indian streets with modern charm.",
        tags: ["sultan", "delhi", "urban"],
      },
      {
        username: "rajputi.shaan.munda",
        meaning: "Living embodiment of Rajputana honor.",
        tags: ["rajputi shaan", "munda", "honor"],
      },
      {
        username: "desi.baaghi.king",
        meaning: "Rebel king fighting for his community's rights.",
        tags: ["baaghi", "king", "rebel"],
      },
      {
        username: "tevar.e.maratha",
        meaning: "Invoking the spirit of historical warrior kings.",
        tags: ["maratha", "tevar", "warrior"],
      },
      {
        username: "soorma.attitude.in",
        meaning: "A true champion who overcomes insurmountable odds.",
        tags: ["soorma", "champion", "odds"],
      },
    ],
  },
  {
    id: "gaming",
    label: "Gaming & Cyber Esports",
    emoji: "🎮",
    description:
      "Discover 360+ best Instagram names for boys and cool Instagram usernames for boys. Copy king, sigma, dark aesthetic & stylish attitude handles in 1 click.",
    usernames: [
      {
        username: "respawn.god",
        meaning: "Gaming term elevated to divine status — confident and fun.",
        tags: ["gaming"],
      },
      {
        username: "ping.zero",
        meaning: "Zero lag — peak gaming performance in two words.",
        tags: ["gaming", "speed", "clean"],
      },
      {
        username: "cyber.wraith",
        meaning: "Digital ghost — stealthy, lethal, futuristic gaming handle.",
        tags: ["cyber", "ghost", "futuristic"],
      },
      {
        username: "glitch.protocol",
        meaning: "Unexpected behavior within a system — edgy tech handle.",
        tags: ["glitch", "tech", "protocol"],
      },
      {
        username: "pixel.havoc",
        meaning: "Retro gaming term + chaos — creative and punchy.",
        tags: ["gaming", "retro", "chaos"],
      },
      {
        username: "aim.unshaken",
        meaning: "Never missing under pressure — pure competitive identity.",
        tags: ["gaming", "precision", "cool"],
      },
      {
        username: "matrix.phantom",
        meaning: "Unseen digital operative navigating the simulation.",
        tags: ["matrix", "phantom", "gaming"],
      },
      {
        username: "neon.sniper",
        meaning: "High-precision laser focus in futuristic esports arenas.",
        tags: ["neon", "sniper", "gaming"],
      },
      {
        username: "neon.frag.god",
        meaning: "Wiping whole squads before the smoke clears.",
        tags: ["frag", "neon", "fps"],
      },
      {
        username: "clutch.or.kick.x",
        meaning: "One bullet left in the mag, defusing under fire.",
        tags: ["clutch", "defuse", "csgo"],
      },
      {
        username: "headshot.only.boy",
        meaning: "Vandal one-taps clicking with surgical accuracy.",
        tags: ["headshot", "vandal", "valorant"],
      },
      {
        username: "ping.zero.warrior",
        meaning: "Fiber optic latency delivering instant reaction.",
        tags: ["ping", "latency", "esports"],
      },
      {
        username: "apex.predator.gg",
        meaning: "Highest tier competitive rank achieved solo.",
        tags: ["apex", "predator", "ranked"],
      },
      {
        username: "pixel.phantom",
        meaning: "Phasing through walls and teleporting behind lines.",
        tags: ["pixel", "phantom", "stealth"],
      },
      {
        username: "esports.overlord",
        meaning: "Managing team economy and calling championship strats.",
        tags: ["esports", "igl", "tactics"],
      },
      {
        username: "cyber.assassin.fit",
        meaning: "RGB backlights illuminating cold mechanical switches.",
        tags: ["rgb", "mechanical", "cyber"],
      },
      {
        username: "sniper.elite.boy",
        meaning: "Leading the target across 800 yards of digital wind.",
        tags: ["sniper", "elite", "longrange"],
      },
      {
        username: "no.recoil.king",
        meaning: "Pulling down spray patterns with muscle memory.",
        tags: ["recoil", "spray", "pattern"],
      },
      {
        username: "rank.one.global",
        meaning: "Sitting at the very summit of international leaderboards.",
        tags: ["rankone", "global", "leaderboard"],
      },
      {
        username: "respawn.rebel",
        meaning: "Dead for five seconds; back with vengeance.",
        tags: ["respawn", "rebel", "vengeance"],
      },
      {
        username: "macro.keyboard.god",
        meaning: "Six key inputs per second executing combos.",
        tags: ["macro", "combos", "fast"],
      },
      {
        username: "boss.fight.survivor",
        meaning: "Dodging dark souls attacks on a hitless run.",
        tags: ["darksouls", "hitless", "boss"],
      },
      {
        username: "speedrunner.60",
        meaning: "Breaking game physics to shave off milliseconds.",
        tags: ["speedrun", "physics", "fast"],
      },
      {
        username: "shadow.step.rogue",
        meaning: "Backstabbing the tank and vanishing in smoke.",
        tags: ["rogue", "backstab", "stealth"],
      },
      {
        username: "loot.goblin.king",
        meaning: "Every chest opened, legendary tier gear equipped.",
        tags: ["loot", "goblin", "legendary"],
      },
      {
        username: "kd.ratio.insane",
        meaning: "Ten kills for every death; lobby fear realized.",
        tags: ["kd", "ratio", "kills"],
      },
      {
        username: "mech.pilot.prime",
        meaning: "Controlling 50-ton steel robots in orbital drops.",
        tags: ["mech", "pilot", "robot"],
      },
      {
        username: "hyper.velocity.gg",
        meaning: "Movement tech sliding across ramps at 200 mph.",
        tags: ["movement", "slide", "fast"],
      },
      {
        username: "aimbot.accused",
        meaning: "So mechanically clean the report buttons get spammed.",
        tags: ["aimbot", "mechanics", "pure"],
      },
      {
        username: "stealth.recon.boy",
        meaning: "UAV overhead, spotting every enemy flank.",
        tags: ["recon", "uav", "flank"],
      },
      {
        username: "cyberpunk.ronin",
        meaning: "Katana reflecting neon rain in night city.",
        tags: ["cyberpunk", "katana", "ronin"],
      },
      {
        username: "battle.pass.max",
        meaning: "Tier 100 unlocked within the first weekend.",
        tags: ["battlepass", "tier100", "grind"],
      },
      {
        username: "esports.gladiator",
        meaning: "Crowds roaring in stadium booths over game five.",
        tags: ["stadium", "esports", "arena"],
      },
      {
        username: "meta.breaker.gg",
        meaning: "Inventing unconventional builds that destroy pros.",
        tags: ["meta", "build", "innovate"],
      },
      {
        username: "frame.rate.king",
        meaning: "360 Hz refresh rate tracking every pixel movement.",
        tags: ["framerate", "360hz", "pixel"],
      },
      {
        username: "tactical.nuke.in",
        meaning: "25-kill streak called in; match immediately concluded.",
        tags: ["nuke", "killstreak", "cod"],
      },
      {
        username: "glitch.in.the.matrix",
        meaning: "Finding geometry exploits and walking on skyboxes.",
        tags: ["glitch", "matrix", "exploit"],
      },
      {
        username: "unreal.engine.boy",
        meaning: "Rendering hyper-realistic environments in 8K.",
        tags: ["unreal", "graphics", "8k"],
      },
      {
        username: "zero.delay.gamer",
        meaning: "Hall-effect magnetic switches with instant actuation.",
        tags: ["halleffect", "switches", "tech"],
      },
      {
        username: "overclocked.cpu",
        meaning: "Liquid nitrogen cooling pushing clock speeds higher.",
        tags: ["overclock", "hardware", "cpu"],
      },
      {
        username: "retro.arcade.king",
        meaning: "High score saved on original 1982 cabinet.",
        tags: ["retro", "arcade", "1982"],
      },
      {
        username: "dungeon.crawler.x",
        meaning: "Delving into procedural depths for cursed artifacts.",
        tags: ["dungeon", "crawler", "rpg"],
      },
      {
        username: "stealth.bomber.gg",
        meaning: "Payload delivered before radar detects radar signature.",
        tags: ["stealth", "bomber", "payload"],
      },
      {
        username: "arena.shooter.god",
        meaning: "Quake rocket jumps and railgun flick shots.",
        tags: ["quake", "rocketjump", "railgun"],
      },
      {
        username: "sandbox.architect",
        meaning: "Building functional redstone computers in virtual dirt.",
        tags: ["redstone", "sandbox", "builder"],
      },
      {
        username: "pro.scrim.destroyer",
        meaning: "Dominating custom pro lobbies before qualifiers.",
        tags: ["scrims", "qualifiers", "pro"],
      },
      {
        username: "headset.audiophile",
        meaning: "Pinpointing footsteps through three concrete walls.",
        tags: ["audio", "footsteps", "sound"],
      },
      {
        username: "final.fantasy.soul",
        meaning: "Summoning ancient deities to conclude epic quests.",
        tags: ["finalfantasy", "rpg", "quest"],
      },
      {
        username: "rage.quit.inducer",
        meaning: "Playing mind games until opponents smash controllers.",
        tags: ["ragequit", "mindgames", "tilt"],
      },
      {
        username: "digital.warlord",
        meaning: "Commanding 500-player guilds in territorial sieges.",
        tags: ["guild", "siege", "mmo"],
      },
      {
        username: "vr.immersion.x",
        meaning: "Living in virtual space with full-body haptics.",
        tags: ["vr", "haptics", "virtual"],
      },
      {
        username: "speed.demon.racer",
        meaning: "Sim rig force-feedback clipping the apex at Nürburgring.",
        tags: ["simracing", "apex", "cars"],
      },
      {
        username: "god.tier.support",
        meaning: "Saving the carry at 1 HP and turning team fights.",
        tags: ["support", "healer", "teamwork"],
      },
      {
        username: "roguelike.runner",
        meaning: "Dying 500 times, mastering patterns, beating run.",
        tags: ["roguelike", "permadeath", "master"],
      },
      {
        username: "pixel.art.hero",
        meaning: "16-bit nostalgia animated with modern indie soul.",
        tags: ["pixelart", "16bit", "indie"],
      },
      {
        username: "lan.party.veteran",
        meaning: "CRT monitors linked with ethernet in someone's basement.",
        tags: ["lanparty", "nostalgia", "vintage"],
      },
      {
        username: "headshot.virtuoso",
        meaning: "Uncanny flick shots winning tournament finals.",
        tags: ["headshot", "virtuoso", "esports"],
      },
      {
        username: "pixel.predator.gg",
        meaning: "Tracking shadows across competitive maps.",
        tags: ["pixel", "predator", "tactics"],
      },
      {
        username: "respawn.royalty",
        meaning: "Coming back stronger after every defeat.",
        tags: ["respawn", "royalty", "comeback"],
      },
      {
        username: "aimbot.in.disguise",
        meaning: "Mechanical aim so crisp it gets falsely reported.",
        tags: ["aimbot", "crisp", "fps"],
      },
      {
        username: "clutch.god.99",
        meaning: "1v5 tournament clutch specialist who stays icy.",
        tags: ["clutch", "esports", "god"],
      },
      {
        username: "pixel.punisher.x",
        meaning: "Punishing enemy positioning across every game map.",
        tags: ["pixel", "punisher", "tactics"],
      },
      {
        username: "stealth.defuser",
        meaning: "Ninja defusing bombs right under enemy sights.",
        tags: ["stealth", "defuser", "ninja"],
      },
      {
        username: "subzero.spray",
        meaning: "Freezing recoil patterns into tight headshot groups.",
        tags: ["subzero", "spray", "recoil"],
      },
      {
        username: "ghost.fragger",
        meaning: "High frag output with zero deaths on scoreboards.",
        tags: ["ghost", "fragger", "esports"],
      },
      {
        username: "hyper.sensi.aim",
        meaning: "High sensitivity flick shots landing with perfection.",
        tags: ["flick shots", "sensitivity", "aim"],
      },
      {
        username: "respawn.avenger",
        meaning: "Immediately eliminating the squad that downed you.",
        tags: ["respawn", "avenger", "revenge"],
      },
      {
        username: "apex.predator.aim",
        meaning: "Rank 1 Apex Predator with master movement tech.",
        tags: ["apex predator", "movement", "ranked"],
      },
      {
        username: "quickscope.czar",
        meaning: "Fastest sniper bolt action cycles in competitive lobbies.",
        tags: ["quickscope", "sniper", "czar"],
      },
      {
        username: "lag.free.demon",
        meaning: "Zero latency connection enabling superhuman reactions.",
        tags: ["lag free", "demon", "reactions"],
      },
      {
        username: "crosshair.prophet",
        meaning: "Pre-aiming exactly where enemy heads will appear.",
        tags: ["crosshair", "prophet", "pre-aim"],
      },
      {
        username: "ranked.menace.x",
        meaning: "Terrifying presence causing opponents to surrender.",
        tags: ["ranked", "menace", "fear"],
      },
      {
        username: "bullet.ballet",
        meaning: "Dodging fire gracefully while returning lethal shots.",
        tags: ["bullet", "ballet", "movement"],
      },
      {
        username: "no.spread.sniper",
        meaning: "Pinpoint accuracy across extreme long-range maps.",
        tags: ["sniper", "accuracy", "long range"],
      },
      {
        username: "loot.overlord",
        meaning: "Controlling the highest tier supply drops every match.",
        tags: ["loot", "overlord", "battle royale"],
      },
      {
        username: "pixel.warlord.co",
        meaning: "Commanding tactical squads in competitive scrims.",
        tags: ["pixel", "warlord", "scrims"],
      },
      {
        username: "tactical.specter",
        meaning: "Suppressed weapons, night vision, total infiltration.",
        tags: ["tactical", "specter", "infiltrator"],
      },
      {
        username: "zero.ping.warrior",
        meaning: "Fiber optic connection paired with diamond reflexes.",
        tags: ["zero ping", "reflexes", "fast"],
      },
      {
        username: "aim.virtuoso.x",
        meaning: "Shooting mechanics elevated to musical artistry.",
        tags: ["aim", "virtuoso", "artistry"],
      },
      {
        username: "clutch.or.kick.pro",
        meaning: "Performing best when team tournament lives are on the line.",
        tags: ["clutch", "tournament", "pressure"],
      },
      {
        username: "stealth.recon.99",
        meaning: "Scouting enemy positions without being detected.",
        tags: ["stealth", "recon", "scout"],
      },
      {
        username: "fps.overseer",
        meaning: "Calling macro rotations that guarantee victory.",
        tags: ["fps", "overseer", "shotcaller"],
      },
      {
        username: "shadow.sniper.x",
        meaning: "Unseen marksman dominating high ground perches.",
        tags: ["shadow sniper", "marksman", "high ground"],
      },
      {
        username: "silent.killstreak",
        meaning: "Racking up 25 eliminations without calling attention.",
        tags: ["silent", "killstreak", "nuke"],
      },
    ],
  },
  {
    id: "short-punchy",
    label: "Short & Minimalist Suffix",
    emoji: "🎯",
    description:
      "Discover 360+ best Instagram names for boys and cool Instagram usernames for boys. Copy king, sigma, dark aesthetic & stylish attitude handles in 1 click.",
    usernames: [
      {
        username: "kai.raw",
        meaning: "Short name + raw authenticity — 7 characters, artistic edge.",
        tags: ["short-punchy"],
      },
      {
        username: "leo.volt",
        meaning: "Lion name + electrical energy — 8 characters.",
        tags: ["short", "energy", "lion"],
      },
      {
        username: "zen.x",
        meaning: "Peace + rare letter — 5 characters, extremely memorable.",
        tags: ["short", "zen", "clean"],
      },
      {
        username: "rex.co",
        meaning: "King in Latin + company — sounds like a creative brand.",
        tags: ["short", "king", "brand"],
      },
      {
        username: "dax.raw",
        meaning: "Sharp name + raw energy — 7 characters.",
        tags: ["short", "sharp", "clean"],
      },
      {
        username: "jax.xo",
        meaning: "Classic short name with modern clean signoff.",
        tags: ["short", "modern", "cool"],
      },
      {
        username: "troy.hq",
        meaning: "Heroic Greek city name paired with headquarters authority.",
        tags: ["heroic", "hq", "short"],
      },
      {
        username: "kye.st",
        meaning: "Ultra-clean three-letter handle for streetwear creators.",
        tags: ["clean", "streetwear", "short"],
      },
      {
        username: "kai.x",
        meaning: "Three letters, infinite ocean power.",
        tags: ["kai", "ocean", "short"],
      },
      {
        username: "leo.hq",
        meaning: "Lion leadership headquarters.",
        tags: ["leo", "lion", "leader"],
      },
      {
        username: "jax.st",
        meaning: "Sharp, street-smart urban handle.",
        tags: ["jax", "street", "urban"],
      },
      {
        username: "ace.raw",
        meaning: "Highest card in the deck, unfiltered.",
        tags: ["ace", "card", "raw"],
      },
      {
        username: "ash.fit",
        meaning: "Rising from charcoal with athletic vigor.",
        tags: ["ash", "fitness", "resilient"],
      },
      {
        username: "zen.boy",
        meaning: "Quiet peaceful masculine center.",
        tags: ["zen", "peace", "center"],
      },
      {
        username: "fox.st",
        meaning: "Cunning clever intellect navigating shadows.",
        tags: ["fox", "clever", "cunning"],
      },
      {
        username: "dax.ltd",
        meaning: "Dynamic modern corporate handle.",
        tags: ["dax", "modern", "ltd"],
      },
      {
        username: "max.raw",
        meaning: "Pushing capacity to maximum limits.",
        tags: ["max", "limits", "raw"],
      },
      {
        username: "sam.hq",
        meaning: "Dependable anchor of the team.",
        tags: ["sam", "dependable", "anchor"],
      },
      {
        username: "eli.co",
        meaning: "High ascended spiritual vision.",
        tags: ["eli", "vision", "ascend"],
      },
      {
        username: "ben.st",
        meaning: "Honorable son of the right hand.",
        tags: ["ben", "honor", "hand"],
      },
      {
        username: "ian.raw",
        meaning: "God is gracious in Celtic roots.",
        tags: ["ian", "celtic", "grace"],
      },
      {
        username: "zac.fit",
        meaning: "Sharp modern athletic initial.",
        tags: ["zac", "fitness", "sharp"],
      },
      {
        username: "fin.ltd",
        meaning: "Ocean navigator swimming against tides.",
        tags: ["fin", "ocean", "tides"],
      },
      {
        username: "jay.boy",
        meaning: "Vibrant blue crested bird.",
        tags: ["jay", "bird", "blue"],
      },
      {
        username: "ray.raw",
        meaning: "Laser focus piercing dark rooms.",
        tags: ["ray", "laser", "focus"],
      },
      {
        username: "ted.hq",
        meaning: "Gift of divine masculine strength.",
        tags: ["ted", "divine", "strength"],
      },
      {
        username: "van.st",
        meaning: "Pioneer traveling unpaved trails.",
        tags: ["van", "pioneer", "travel"],
      },
      {
        username: "rio.co",
        meaning: "Rushing river finding the grand ocean.",
        tags: ["rio", "river", "flow"],
      },
      {
        username: "taj.raw",
        meaning: "Crown of architectural grandeur.",
        tags: ["taj", "crown", "grandeur"],
      },
      {
        username: "neo.fit",
        meaning: "New awakened conscious warrior.",
        tags: ["neo", "matrix", "awakened"],
      },
      {
        username: "guy.ltd",
        meaning: "The classic honorable everyman.",
        tags: ["guy", "classic", "honor"],
      },
      {
        username: "ron.boy",
        meaning: "Ruler's trusted advisor and counsel.",
        tags: ["ron", "advisor", "counsel"],
      },
      {
        username: "ken.st",
        meaning: "Born of fire, sharp knowledge.",
        tags: ["ken", "fire", "knowledge"],
      },
      {
        username: "dan.raw",
        meaning: "Judged only by the highest truth.",
        tags: ["dan", "truth", "justice"],
      },
      {
        username: "rob.hq",
        meaning: "Bright fame and enduring legacy.",
        tags: ["rob", "fame", "legacy"],
      },
      {
        username: "tom.co",
        meaning: "Twin spirit balancing both worlds.",
        tags: ["tom", "twin", "balance"],
      },
      {
        username: "lee.fit",
        meaning: "Sheltered meadow with iron roots.",
        tags: ["lee", "meadow", "roots"],
      },
      {
        username: "roy.raw",
        meaning: "Royal blood flowing through common veins.",
        tags: ["roy", "royal", "blood"],
      },
      {
        username: "vic.st",
        meaning: "Victor standing atop the podium.",
        tags: ["vic", "victor", "podium"],
      },
      {
        username: "ned.ltd",
        meaning: "Guardian of ancient family wealth.",
        tags: ["ned", "guardian", "wealth"],
      },
      {
        username: "kit.boy",
        meaning: "Pure and nimble adventure seeker.",
        tags: ["kit", "adventure", "nimble"],
      },
      {
        username: "hal.raw",
        meaning: "Ruler of the private domain.",
        tags: ["hal", "ruler", "domain"],
      },
      {
        username: "gus.hq",
        meaning: "Exalted and majestic presence.",
        tags: ["gus", "majestic", "exalted"],
      },
      {
        username: "cal.fit",
        meaning: "Fierce devotion and brave heart.",
        tags: ["cal", "devotion", "brave"],
      },
      {
        username: "sid.ltd",
        meaning: "Wide pasture opening to the sea.",
        tags: ["sid", "pasture", "sea"],
      },
      {
        username: "kip.boy",
        meaning: "Energetic spring leaping over fences.",
        tags: ["kip", "energy", "spring"],
      },
      {
        username: "taz.raw",
        meaning: "Whirling storm of concentrated power.",
        tags: ["taz", "storm", "power"],
      },
      {
        username: "baz.st",
        meaning: "Royal base founded on granite stone.",
        tags: ["baz", "royal", "granite"],
      },
      {
        username: "jed.co",
        meaning: "Beloved of the divine father.",
        tags: ["jed", "beloved", "divine"],
      },
      {
        username: "gil.raw",
        meaning: "Bright pledge of lifelong loyalty.",
        tags: ["gil", "pledge", "loyalty"],
      },
      {
        username: "coy.fit",
        meaning: "Quiet modesty masking deep strength.",
        tags: ["coy", "modest", "strength"],
      },
      {
        username: "pax.hq",
        meaning: "Peace enforced through superior strength.",
        tags: ["pax", "peace", "strength"],
      },
      {
        username: "sol.st",
        meaning: "Single sun illuminating solar orbits.",
        tags: ["sol", "sun", "solar"],
      },
      {
        username: "val.ltd",
        meaning: "Valor in combat, gentleness in love.",
        tags: ["val", "valor", "combat"],
      },
      {
        username: "tor.raw",
        meaning: "High rocky crag overlooking valleys.",
        tags: ["tor", "rock", "crag"],
      },
      {
        username: "zed.raw",
        meaning: "Sharp final letter of ultimate authority.",
        tags: ["zed", "authority", "short"],
      },
      {
        username: "ron.fit",
        meaning: "Strong athletic advisor to kings.",
        tags: ["ron", "athletic", "king"],
      },
      {
        username: "van.hq",
        meaning: "Frontline vanguard headquarters.",
        tags: ["van", "vanguard", "hq"],
      },
      {
        username: "rex.raw",
        meaning: "King of beasts in stripped-down pure force.",
        tags: ["rex", "raw", "short"],
      },
      {
        username: "jax.fit",
        meaning: "Athletic warrior built for speed and combat.",
        tags: ["jax", "fit", "athletic"],
      },
      {
        username: "kai.lux",
        meaning: "Ocean emperor living with modern luxury.",
        tags: ["kai", "lux", "ocean"],
      },
      {
        username: "neo.vibe",
        meaning: "Futuristic vision setting trend culture.",
        tags: ["neo", "vibe", "future"],
      },
      {
        username: "cruz.hq",
        meaning: "Central crossroads command of high achievers.",
        tags: ["cruz", "hq", "command"],
      },
      {
        username: "vance.fit",
        meaning: "Vanguard strength pushing past physical limits.",
        tags: ["vance", "fit", "strength"],
      },
      {
        username: "gage.raw",
        meaning: "Precise gauge of standards, zero compromise.",
        tags: ["gage", "raw", "precision"],
      },
      {
        username: "troy.bold",
        meaning: "Defending personal Troy with iron courage.",
        tags: ["troy", "bold", "warrior"],
      },
      {
        username: "zane.mode",
        meaning: "Gracious king operating at highest focus mode.",
        tags: ["zane", "mode", "king"],
      },
      {
        username: "kade.edge",
        meaning: "Companion who walks along the cutting edge of tech.",
        tags: ["kade", "edge", "tech"],
      },
      {
        username: "holt.core",
        meaning: "Deep grove of cedar trees standing resolute.",
        tags: ["holt", "core", "trees"],
      },
      {
        username: "dax.iron",
        meaning: "Leader forged from molten iron and willpower.",
        tags: ["dax", "iron", "willpower"],
      },
      {
        username: "nash.peak",
        meaning: "Cliffside adventurer living at high altitudes.",
        tags: ["nash", "peak", "altitude"],
      },
      {
        username: "rhys.glow",
        meaning: "Enthusiastic passion illuminating dark paths.",
        tags: ["rhys", "glow", "passion"],
      },
      {
        username: "seth.lone",
        meaning: "Chosen lone sovereign walking his own trail.",
        tags: ["seth", "lone", "sovereign"],
      },
      {
        username: "tate.apex",
        meaning: "Cheerful leader standing at the very summit.",
        tags: ["tate", "apex", "summit"],
      },
      {
        username: "wade.drft",
        meaning: "Crossing deep waters without losing direction.",
        tags: ["wade", "drft", "waters"],
      },
      {
        username: "dean.hq",
        meaning: "Valley executive who orchestrates big deals.",
        tags: ["dean", "hq", "deals"],
      },
      {
        username: "knox.rule",
        meaning: "Fortified fortress of discipline and honor.",
        tags: ["knox", "rule", "fortress"],
      },
      {
        username: "reed.flow",
        meaning: "Bending in fierce winds without ever snapping.",
        tags: ["reed", "flow", "resilience"],
      },
      {
        username: "finn.pure",
        meaning: "Fair warrior living with honest principles.",
        tags: ["finn", "pure", "principles"],
      },
      {
        username: "clark.raw",
        meaning: "Scholar possessing explosive hidden physical strength.",
        tags: ["clark", "raw", "scholar"],
      },
      {
        username: "brent.lux",
        meaning: "High steep hill catching morning gold.",
        tags: ["brent", "lux", "morning"],
      },
      {
        username: "grant.mode",
        meaning: "Great generous spirit operating at elite levels.",
        tags: ["grant", "mode", "generous"],
      },
      {
        username: "lance.edge",
        meaning: "Sharp spearpoint leading historic charges.",
        tags: ["lance", "edge", "charge"],
      },
    ],
  },
];

export const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: "cyan" as AccentColor,
  items: cat.usernames.map((item, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageMetadata = {
  title: "360+ Instagram Names for Boys (2026) – Attitude & Sigma Handles",
  description:
    "Discover 360+ best Instagram names for boys and cool Instagram usernames for boys. Copy king, sigma, dark aesthetic & stylish attitude handles in 1 click.",
  canonical: "https://www.biosstyle.com/usernames/instagram-usernames-for-boys",
  keywords: [
    "instagram usernames for boys",
    "instagram names for boys",
    "instagram username ideas",
    "best instagram handles 2026",
  ],
};

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "511+ Handles · Updated 2026",
    titlePrimary: "Instagram Names for Boys",
    titleSecondary: "Attitude, Sigma & Cool Handles",
    subheading:
      "Command respect and lead from the front with 360+ handpicked Instagram names for boys across sigma mindset, dark aesthetic, and royal Rajputana vibes.",
    stats: [
      { value: "511+", label: "Boys Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "⚡",
      title: "Leverage High-Impact Suffixes",
      text: "Suffixes like .raw, .hq, .x, and .fit add punchy modern energy without cluttering handles with numbers.",
    },
    {
      icon: "👑",
      title: "Incorporate Cultural & Royal Heritage",
      text: "Desi handles blending royal titles (nawab, rajput, sher) celebrate pride with international swagger.",
    },
    {
      icon: "🛡️",
      title: "Adopt Sigma Minimalist Discipline",
      text: "Two-word minimalist combinations (e.g. stealth.scale, iron.commander) communicate quiet competence.",
    },
    {
      icon: "🎮",
      title: "Esports & Cyber Distinction",
      text: "Competitive gamers can pair sleek tech words with tactical roles (e.g. aim.virtuoso, ping.zero) for memorable clan tags.",
    },
  ],

  faqs: [
    {
      question: "How do I choose the best instagram usernames for boys?",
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
    title: "360+ Instagram Names for Boys (2026) – Attitude & Sigma Handles",
    paragraphs: [
      "A powerful Instagram handle acts as an immediate badge of honor, signaling strength, discipline, and uncompromising focus. Whether you are leading a team, building a brand, or showcasing athletic achievements, selecting the right instagram names for boys sets an authoritative digital tone.",
      "Explore our extensive directory of trending instagram usernames for boys, featuring high-impact sigma handles, dark aesthetic gamer tags, and royal instagram name style boy attitude presets crafted for ambitious creators and leaders.",
    ],
  },
  contentType: "username",
  accentColor: "cyan" as AccentColor,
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
