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
    id: "classy",
    label: "Classy & Luxury Parisian",
    emoji: "💼",
    description: "High-fashion Parisian, old-money, and luxury stylish Instagram usernames.",
    usernames: [
      {
        username: "polished.silk",
        meaning:
          "Smooth luxury that feels effortless and refined — stylish username for instagram.",
        tags: ["luxury", "refined", "stylish"],
      },
      {
        username: "velvet.expert",
        meaning: "Softness paired with mastery — premium stylish instagram usernames.",
        tags: ["soft", "expert", "premium"],
      },
      {
        username: "urban.vern",
        meaning: "City sophistication with a quietly stylish presence.",
        tags: ["urban", "sophisticated", "modern"],
      },
      {
        username: "minted.muse",
        meaning: "Fresh inspiration with a premium brand tone — stylish username for instagram.",
        tags: ["fresh", "inspired", "stylish"],
      },
      {
        username: "luxe.moment",
        meaning: "A single instant that feels expensive and stylish.",
        tags: ["luxury", "moment", "elegant"],
      },
      {
        username: "cashmere.mode",
        meaning: "Comfortable yet expensive style energy.",
        tags: ["comfortable", "expensive", "fashion"],
      },
      {
        username: "statuesque.x",
        meaning: "Strong, graceful, and unmistakably stylish username for instagram.",
        tags: ["graceful", "strong", "stylish"],
      },
      {
        username: "city.royal",
        meaning: "Modern city life with a regal stylish twist.",
        tags: ["royal", "modern", "city"],
      },
      {
        username: "maison.aurielle",
        meaning: "European golden fashion house persona.",
        tags: ["gold", "fashion", "luxury"],
      },
      {
        username: "silken.silhouette",
        meaning: "Smooth visual grace designed for fashion and beauty feeds.",
        tags: ["silk", "grace", "stylish"],
      },
      {
        username: "haute.reverie",
        meaning: "High fashion French daydream with timeless charm.",
        tags: ["french", "fashion", "dreamy"],
      },
      {
        username: "couture.seraph",
        meaning: "Heavenly luxury with artisanal bespoke precision.",
        tags: ["couture", "angel", "luxury"],
      },
      {
        username: "haute.heritage.x",
        meaning: "Old-money pedigree and classical aesthetic values.",
        tags: ["heritage", "oldmoney", "classy"],
      },
      {
        username: "monochrome.muse.fit",
        meaning: "Timeless black and white high-fashion elegance.",
        tags: ["monochrome", "muse", "fashion"],
      },
      {
        username: "vogue.silhouette.x",
        meaning: "Clean structural lines worthy of magazine covers.",
        tags: ["vogue", "silhouette", "chic"],
      },
      {
        username: "palais.de.luxe",
        meaning: "Palatial rose gardens blooming in historic Paris.",
        tags: ["palais", "luxe", "french"],
      },
      {
        username: "couture.chronicle.x",
        meaning: "A journal documenting timeless fashion mastery.",
        tags: ["couture", "journal", "fashion"],
      },
      {
        username: "atelier.executive",
        meaning: "Crafted with artisanal care in a sunlit atelier.",
        tags: ["atelier", "artisan", "classy"],
      },
      {
        username: "riviera.radiance.x",
        meaning: "Sunbathing on the French Riviera in oversized shades.",
        tags: ["riviera", "coastal", "luxury"],
      },
      {
        username: "sartorial.splendor",
        meaning: "Tailored perfection in bespoke tweed and silk.",
        tags: ["sartorial", "tailored", "classy"],
      },
      {
        username: "vendome.vault",
        meaning: "Jeweled luxury from the heart of Place Vendôme.",
        tags: ["vendome", "jewelry", "luxury"],
      },
      {
        username: "elysee.elegance",
        meaning: "Presidential poise and impeccable diplomatic grace.",
        tags: ["elysee", "grace", "poise"],
      },
      {
        username: "maison.celeste.x",
        meaning: "A celestial fashion house founded on pure elegance.",
        tags: ["maison", "celeste", "chic"],
      },
      {
        username: "classic.camellia.fit",
        meaning: "Coco’s favorite white blossom of pure perfection.",
        tags: ["camellia", "classic", "chanel"],
      },
      {
        username: "grand.duchess.style",
        meaning: "Aristocratic elegance with sovereign charm.",
        tags: ["duchess", "aristocracy", "classy"],
      },
      {
        username: "tweed.and.tiaras.x",
        meaning: "Savile row tailoring crowned with royal sparkle.",
        tags: ["tweed", "tiara", "royal"],
      },
      {
        username: "champagne.chiffon.x",
        meaning: "Effervescent golden joy draped in flowing silk.",
        tags: ["champagne", "chiffon", "luxury"],
      },
      {
        username: "ritz.and.roses.fit",
        meaning: "Five-star hotel luxury and fragrant morning blooms.",
        tags: ["ritz", "roses", "hotel"],
      },
      {
        username: "soiree.sovereign.x",
        meaning: "Commanding every gala and dinner party with charm.",
        tags: ["soiree", "gala", "charm"],
      },
      {
        username: "opera.garnier.fit",
        meaning: "Gilded balconies and soaring classical melodies.",
        tags: ["opera", "garnier", "culture"],
      },
      {
        username: "cashmere.colonnade.x",
        meaning: "Walking past classical marble pillars in knit luxury.",
        tags: ["cashmere", "marble", "classy"],
      },
      {
        username: "monaco.muse.x",
        meaning: "Grand prix excitement paired with yacht elegance.",
        tags: ["monaco", "yacht", "elegance"],
      },
      {
        username: "haute.horology.x",
        meaning: "Appreciating mechanical perfection in Swiss watches.",
        tags: ["watches", "precision", "luxury"],
      },
      {
        username: "baroque.bliss.fit",
        meaning: "Ornate golden frames and deep velvet upholstery.",
        tags: ["baroque", "ornate", "art"],
      },
      {
        username: "sorbonne.sophisticate.x",
        meaning: "Ivy-league intellect paired with runway styling.",
        tags: ["intellect", "sorbonne", "chic"],
      },
      {
        username: "caviar.and.couture.fit",
        meaning: "Fine dining and front-row fashion week seats.",
        tags: ["caviar", "couture", "exclusive"],
      },
      {
        username: "versailles.veil.x",
        meaning: "Gilded mirrors, fountains, and royal mystique.",
        tags: ["versailles", "royal", "gilded"],
      },
      {
        username: "chic.chignon.fit",
        meaning: "Neatly pinned hair and pearls on the collarbone.",
        tags: ["chignon", "pearls", "chic"],
      },
      {
        username: "parisian.pave.x",
        meaning: "Cobblestones glistening after light afternoon rain.",
        tags: ["parisian", "cobblestones", "rain"],
      },
      {
        username: "regal.reminiscence.fit",
        meaning: "Fond memories of chandeliers and ballgowns.",
        tags: ["regal", "ballgown", "memory"],
      },
      {
        username: "diamond.debonair.x",
        meaning: "Polished brilliance that illuminates high society.",
        tags: ["diamond", "brilliance", "classy"],
      },
      {
        username: "emerald.estate.fit",
        meaning: "Vast manicured gardens and ancestral stone manors.",
        tags: ["emerald", "estate", "manor"],
      },
      {
        username: "saint.tropez.sun.x",
        meaning: "Sun-kissed luxury along exclusive private beaches.",
        tags: ["st tropez", "beach", "sun"],
      },
      {
        username: "couture.curator.fit",
        meaning: "Collecting exquisite vintage garments and jewelry.",
        tags: ["curator", "vintage", "fashion"],
      },
      {
        username: "haute.hostess.x",
        meaning: "Welcoming society with Michelin-grade warmth.",
        tags: ["hostess", "dinner", "hospitality"],
      },
      {
        username: "tuxedo.tales.fit",
        meaning: "Evening galas and timeless black-tie silhouettes.",
        tags: ["tuxedo", "black tie", "gala"],
      },
      {
        username: "chateau.charm.x",
        meaning: "Vintage wine cellars, stone hearths, and grace.",
        tags: ["chateau", "wine", "vintage"],
      },
      {
        username: "imperial.iris.fit",
        meaning: "The royal flower of French monarchs and queens.",
        tags: ["iris", "flower", "imperial"],
      },
      {
        username: "majestic.mannequin.x",
        meaning: "Flawless runway poise in every public step.",
        tags: ["runway", "mannequin", "poise"],
      },
      {
        username: "bourbon.blossom.x",
        meaning: "Historic royal blooms from an ancient dynasty.",
        tags: ["bourbon", "royal", "history"],
      },
      {
        username: "lux.limousine.fit",
        meaning: "Gliding silently through nocturnal city avenues.",
        tags: ["luxury", "limo", "city"],
      },
      {
        username: "parisian.patina.x",
        meaning: "The dignified aging of bronze statues and stone.",
        tags: ["patina", "bronze", "paris"],
      },
      {
        username: "la.femme.moderne.x",
        meaning: "The progressive woman defined by grace and power.",
        tags: ["moderne", "woman", "grace"],
      },
      {
        username: "vendome.velvet.x",
        meaning: "Precious velvet cases holding rare emeralds.",
        tags: ["emerald", "velvet", "jewelry"],
      },
      {
        username: "haute.aurora.luxe",
        meaning: "High couture dawn illuminating Parisian penthouses.",
        tags: ["haute", "couture", "luxe"],
      },
      {
        username: "charlotte.vogue.co",
        meaning: "Metropolitan grace and timeless fashion sensibility.",
        tags: ["charlotte", "vogue", "classy"],
      },
      {
        username: "saint.germain.luxe",
        meaning: "Intellectual salon conversations in historic Paris.",
        tags: ["saint germain", "paris", "chic"],
      },
      {
        username: "cashmere.poise.x",
        meaning: "The ultimate soft luxury worn with calm dignity.",
        tags: ["cashmere", "poise", "luxury"],
      },
      {
        username: "belgravia.monarch",
        meaning: "London high-society elegance with quiet distinction.",
        tags: ["belgravia", "london", "monarch"],
      },
      {
        username: "couture.camellia.she",
        meaning: "Iconic luxury floral motif representing perfection.",
        tags: ["couture", "camellia", "fashion"],
      },
      {
        username: "monaco.riviera.chic",
        meaning: "Coastal yacht elegance and white linen breeze.",
        tags: ["monaco", "riviera", "yacht"],
      },
      {
        username: "elysee.parisian",
        meaning: "French governmental refinement and historic taste.",
        tags: ["elysee", "refinement", "taste"],
      },
      {
        username: "duchess.silhouette.x",
        meaning: "Imposing noble posture that commands rooms.",
        tags: ["duchess", "silhouette", "regal"],
      },
      {
        username: "venetian.velvet.co",
        meaning: "Gondola moonlight reflected on Italian canals.",
        tags: ["venetian", "velvet", "italy"],
      },
      {
        username: "genevieve.couture",
        meaning: "Noble lineage combined with bespoke fashion.",
        tags: ["genevieve", "couture", "noble"],
      },
      {
        username: "atelier.madame",
        meaning: "Directrice of an exclusive fashion design studio.",
        tags: ["atelier", "madame", "studio"],
      },
      {
        username: "tweed.and.tiaras.in",
        meaning: "Countryside heritage luxury meeting royal glam.",
        tags: ["tweed", "tiaras", "heritage"],
      },
      {
        username: "parisian.pearls.co",
        meaning: "Classic double strands of pearls on black blazers.",
        tags: ["parisian", "pearls", "classic"],
      },
      {
        username: "soho.atelier.chic",
        meaning: "Artistic downtown Manhattan creative elegance.",
        tags: ["soho", "atelier", "manhattan"],
      },
      {
        username: "vanderbilt.solace",
        meaning: "Grand estate luxury paired with private peace.",
        tags: ["vanderbilt", "luxury", "estate"],
      },
      {
        username: "palais.elegance",
        meaning: "Marble palace corridors echoing with grace.",
        tags: ["palais", "elegance", "marble"],
      },
      {
        username: "symphony.de.vogue",
        meaning: "Musical orchestration of modern runway looks.",
        tags: ["symphony", "vogue", "runway"],
      },
      {
        username: "haute.silhouette",
        meaning: "Sculpted high-fashion silhouette in black and white.",
        tags: ["haute", "silhouette", "noir"],
      },
      {
        username: "astor.heritage.chic",
        meaning: "Old-money cultural patronage and sophistication.",
        tags: ["astor", "heritage", "old money"],
      },
      {
        username: "cambridge.couture.co",
        meaning: "Academic university intellect paired with fashion.",
        tags: ["cambridge", "couture", "academic"],
      },
      {
        username: "chiffon.monarchy",
        meaning: "Lightweight sheer fabric moving like royal banners.",
        tags: ["chiffon", "monarchy", "royal"],
      },
      {
        username: "bourgeois.rebel",
        meaning: "Upper-class upbringing subverted with creative art.",
        tags: ["bourgeois", "rebel", "art"],
      },
      {
        username: "boulevard.belle",
        meaning: "Strolling Parisian avenues under golden streetlamps.",
        tags: ["boulevard", "belle", "paris"],
      },
      {
        username: "ophelia.royale",
        meaning: "Shakespearean romantic nobility and deep grace.",
        tags: ["ophelia", "royale", "poetic"],
      },
      {
        username: "versailles.solace",
        meaning: "Hall of Mirrors reflection of internal peace.",
        tags: ["versailles", "mirrors", "peace"],
      },
      {
        username: "couture.solitaire",
        meaning: "Single diamond ring representing self-reliance.",
        tags: ["solitaire", "couture", "diamond"],
      },
      {
        username: "mademoiselle.aura",
        meaning: "The unmistakable aura of an independent Parisian.",
        tags: ["mademoiselle", "aura", "independent"],
      },
      {
        username: "royale.couture.house",
        meaning: "Heritage fashion maison delivering excellence.",
        tags: ["royale", "couture", "house"],
      },
      {
        username: "riviera.breeze.chic",
        meaning: "Mediterranean coastal air in silk blouses.",
        tags: ["riviera", "breeze", "silk"],
      },
      {
        username: "velvet.mademoiselle",
        meaning: "Midnight velvet dresses and vintage perfume.",
        tags: ["velvet", "mademoiselle", "perfume"],
      },
      {
        username: "haute.monochrome",
        meaning: "Black and white editorial fashion perfection.",
        tags: ["haute", "monochrome", "editorial"],
      },
      {
        username: "belgravia.couture",
        meaning: "Tailored British luxury with global appeal.",
        tags: ["belgravia", "couture", "british"],
      },
      {
        username: "classy.parisian.hub",
        meaning: "The ultimate hub for high-class lifestyle.",
        tags: ["classy", "parisian", "hub"],
      },
    ],
  },
  {
    id: "vip-fonts",
    label: "VIP Fancy Font Handles",
    emoji: "👑",
    description: "Copy VIP font handles, cursive scripts, and stylish unicode name presets.",
    usernames: [
      {
        username: "𝓥𝓮𝓵𝓿𝓮𝓽_𝓚𝓲𝓷𝓰",
        meaning: "Cursive script royalty with an elegant aesthetic finish.",
        tags: ["cursive", "royal", "fancy"],
      },
      {
        username: "𝕯𝖆𝖗𝖐_𝕹𝖎𝖌𝖍𝖙",
        meaning: "Gothic bold authority designed for mysterious feeds.",
        tags: ["gothic", "bold", "dark"],
      },
      {
        username: "✧_ᴍᴏᴏɴʟɪɢʜᴛ_✧",
        meaning: "Small caps sparkle with an ethereal night aesthetic.",
        tags: ["smallcaps", "celestial", "stars"],
      },
      {
        username: "♛_ᏒᎾᎽᎪᏞ_♛",
        meaning: "Crown symbols for profiles with unapologetic king or queen vibes.",
        tags: ["crown", "symbols", "regal"],
      },
      {
        username: "『ꜱᴛʏʟɪꜱʜ』",
        meaning: "Editorial bracket typography for an edgy, curated look.",
        tags: ["brackets", "editorial", "edgy"],
      },
      {
        username: "★_ƤƦƖƝƇЄ_★",
        meaning: "Stylized glyphs for profiles with a standout royal handle.",
        tags: ["glyphs", "stars", "prince"],
      },
      {
        username: "꧁༒_ᴀʟᴘʜᴀ_༒꧂",
        meaning: "Ornate wing dividers for bold, assertive profiles.",
        tags: ["wings", "ornate", "alpha"],
      },
      {
        username: "𝒫𝓇𝒾𝓃𝒸𝑒𝓈𝓈.𝒳",
        meaning: "Flowing luxury script for soft-girl and beauty feeds.",
        tags: ["script", "princess", "beauty"],
      },
      {
        username: "⚡_𝐕𝐎𝐑𝐓𝐄𝐗_⚡",
        meaning: "Bold serif electric typography with high-impact power.",
        tags: ["electric", "serif", "bold"],
      },
      {
        username: "〖ʟᴜxᴜʀʏ〗",
        meaning: "Double bracket editorial frame for fashion influencers.",
        tags: ["brackets", "luxury", "frame"],
      },
      {
        username: "•.¸♡_𝓡𝓞𝓢𝓔_♡¸.•",
        meaning: "Vintage floral flourish with delicate romantic lettering.",
        tags: ["vintage", "romantic", "floral"],
      },
      {
        username: "☠︎_𝕻𝕳𝕬𝕹𝕿𝕺𝕸_☠︎",
        meaning: "Dark gothic symbol banner with a mysterious edge.",
        tags: ["gothic", "phantom", "mysterious"],
      },
      {
        username: "✦ ᴠɪᴘ_ꜱᴜᴘʀᴇᴍᴇ ✦",
        meaning: "Special small-caps font with sparkling diamond stars.",
        tags: ["vip", "font", "smallcaps"],
      },
      {
        username: "♛ ᏒᎾᎽᎪᏞ_ᏦᎥᏁᎶ ♛",
        meaning: "Royal Unicode character crown embellishments.",
        tags: ["royal", "crown", "unicode"],
      },
      {
        username: "⚡ 𝕯𝖆𝖗𝖐_𝕹𝖎𝖌𝖍𝖙 ⚡",
        meaning: "Gothic bold calligraphy with electric lightning bolts.",
        tags: ["gothic", "lightning", "font"],
      },
      {
        username: "『ꜱᴛʏʟɪꜱʜ_ʙᴀᴅᴅɪᴇ』",
        meaning: "Japanese aesthetic brackets framing small caps text.",
        tags: ["brackets", "japanese", "aesthetic"],
      },
      {
        username: "𝓥𝓮𝓵𝓿𝓮𝓽_𝓚𝓲𝓷𝓰",
        meaning: "Flowing cursive script simulating signature ink.",
        tags: ["cursive", "script", "signature"],
      },
      {
        username: "★_ƤƦƖƝƇЄ_★",
        meaning: "Futuristic stylized letters flanked by black stars.",
        tags: ["prince", "stars", "futuristic"],
      },
      {
        username: "✧ ᴍᴏᴏɴʟɪɢʜᴛ ✧",
        meaning: "Delicate small caps with celestial sparkles.",
        tags: ["moonlight", "sparkle", "smallcaps"],
      },
      {
        username: "𝕭𝖑𝖆𝖈𝖐_𝕻𝖍𝖆𝖓𝖙𝖔𝖒",
        meaning: "Dark medieval blackletter typography.",
        tags: ["blackletter", "medieval", "gothic"],
      },
      {
        username: "꧁༒☬_ᏦᎥᏁᎶ_☬༒꧂",
        meaning: "Elaborate Tibetan and Sanskrit ornate borders.",
        tags: ["ornate", "tibetan", "borders"],
      },
      {
        username: "『𝚅𝙸𝙿_𝙻𝚄𝚇𝙴』",
        meaning: "Monospaced typewriter font inside corner brackets.",
        tags: ["typewriter", "monospace", "vip"],
      },
      {
        username: "⚡ 𝓩𝓮𝓾𝓼_⚡",
        meaning: "Electric calligraphy for commanding profiles.",
        tags: ["zeus", "electric", "cursive"],
      },
      {
        username: "✦ ꜱᴏᴠᴇʀᴇɪɢɴ ✦",
        meaning: "Clean minimal VIP small caps styling.",
        tags: ["sovereign", "clean", "vip"],
      },
      {
        username: "♛ 𝕯𝖎𝖆𝖒𝖔𝖓𝖉 ♛",
        meaning: "Crowned Gothic lettering for high-status accounts.",
        tags: ["diamond", "gothic", "crown"],
      },
      {
        username: "✧ ꜱᴛᴀʀʟɪɢʜᴛ ✧",
        meaning: "Ethereal sparkling celestial font accents.",
        tags: ["starlight", "celestial", "sparkle"],
      },
      {
        username: "『ᴍᴀᴊᴇꜱᴛɪᴄ』",
        meaning: "Bracketed uppercase small caps lettering.",
        tags: ["majestic", "bracket", "smallcaps"],
      },
      {
        username: "𝓡𝓸𝔂𝓪𝓵_𝓕𝓵𝓪𝓲𝓻",
        meaning: "Luxury French script for editorial creators.",
        tags: ["royal", "script", "french"],
      },
      {
        username: "★_ƁƠƧƧ_★",
        meaning: "Bold stylized alphanumeric glyph characters.",
        tags: ["boss", "glyph", "bold"],
      },
      {
        username: "✦ ʟᴜxᴜʀʏ_ᴠɪᴘ ✦",
        meaning: "The definitive badge of social luxury.",
        tags: ["luxury", "vip", "stars"],
      },
      {
        username: "𝕲𝖔𝖑𝖉𝖊𝖓_𝕰𝖗𝖆",
        meaning: "Gothic lettering marking an age of prosperity.",
        tags: ["goldenera", "gothic", "wealth"],
      },
      {
        username: "『ɪᴄᴏɴɪᴄ』",
        meaning: "Framed small caps for trend-setting profiles.",
        tags: ["iconic", "framed", "smallcaps"],
      },
      {
        username: "⚡ 𝕿𝖍𝖚𝖓𝖉𝖊𝖗 ⚡",
        meaning: "Thunderbolt framing dark calligraphy.",
        tags: ["thunder", "gothic", "calligraphy"],
      },
      {
        username: "♛ 𝓔𝓶𝓹𝓮𝓻𝓸𝓻 ♛",
        meaning: "Crowned cursive elegance for modern rulers.",
        tags: ["emperor", "cursive", "crown"],
      },
      {
        username: "✧ ᴇʟᴇɢᴀɴᴄᴇ ✧",
        meaning: "Understated sparkling typography.",
        tags: ["elegance", "sparkle", "clean"],
      },
      {
        username: "『ᴜɴᴛᴏᴜᴄʜᴀʙʟᴇ』",
        meaning: "Bracketed authority that commands space.",
        tags: ["untouchable", "bracket", "authority"],
      },
      {
        username: "𝕾𝖆𝖛𝖆𝖌𝖊_𝕶𝖎𝖓𝖌",
        meaning: "Aggressive Gothic lettering for bold handles.",
        tags: ["savage", "king", "gothic"],
      },
      {
        username: "★_ԼЄƓЄƝƊ_★",
        meaning: "Stylized glyphs for legendary creator presence.",
        tags: ["legend", "glyphs", "star"],
      },
      {
        username: "✦ ᴠᴇʟᴠᴇᴛ_ᴠɪᴘ ✦",
        meaning: "Plush luxury text styling with star points.",
        tags: ["velvet", "vip", "stars"],
      },
      {
        username: "𝕸𝖆𝖋𝖎𝖆_𝕭𝖔𝖘𝖘",
        meaning: "Blackletter syndicate typography.",
        tags: ["mafia", "boss", "blackletter"],
      },
      {
        username: "『ꜱɪɢᴍᴀ_ᴍᴀʟᴇ』",
        meaning: "Bracketed sigma mindset typography.",
        tags: ["sigma", "bracket", "mindset"],
      },
      {
        username: "⚡ 𝓥𝓮𝓵𝓸𝓬𝓲𝓽𝔂 ⚡",
        meaning: "Speed script surrounded by electric lightning.",
        tags: ["velocity", "speed", "cursive"],
      },
      {
        username: "♛ 𝕻𝖗𝖎𝖓𝖈𝖊𝖘𝖘 ♛",
        meaning: "Royal crown atop dark Gothic lettering.",
        tags: ["princess", "gothic", "crown"],
      },
      {
        username: "✧ ꜱᴇʀᴇɴɪᴛʏ ✧",
        meaning: "Calm aesthetic font for peaceful feeds.",
        tags: ["serenity", "peace", "font"],
      },
      {
        username: "『ᴘᴏᴡᴇʀ_ʜᴏᴜꜱᴇ』",
        meaning: "Bracketed strength for executive handles.",
        tags: ["powerhouse", "strength", "bracket"],
      },
      {
        username: "𝕺𝖇𝖘𝖎𝖉𝖎𝖆𝖓_𝕭𝖔𝖞",
        meaning: "Volcanic stone blackletter styling.",
        tags: ["obsidian", "stone", "gothic"],
      },
      {
        username: "★_ƔƖƤ_★",
        meaning: "Minimal three-letter glyph VIP handle.",
        tags: ["vip", "minimal", "star"],
      },
      {
        username: "✦ ɢᴏʟᴅᴇɴ_ᴍᴜꜱᴇ ✦",
        meaning: "Sparkling golden muse small caps lettering.",
        tags: ["golden", "muse", "stars"],
      },
      {
        username: "𝕽𝖚𝖙𝖍𝖑𝖊𝖘𝖘_𝕶𝖎𝖓𝖌",
        meaning: "Unyielding Gothic authority lettering.",
        tags: ["ruthless", "king", "gothic"],
      },
      {
        username: "『ᴠɪꜱɪᴏɴᴀʀʏ』",
        meaning: "Bracketed foresight typography for founders.",
        tags: ["visionary", "founder", "bracket"],
      },
      {
        username: "⚡ 𝕱𝖎𝖗𝖊_⚡",
        meaning: "Blazing calligraphy flanked by sparks.",
        tags: ["fire", "sparks", "calligraphy"],
      },
      {
        username: "♛ 𝓠𝓾𝓮𝓮𝓷_𝓑𝓮𝓮 ♛",
        meaning: "Crowned cursive royalty for leading ladies.",
        tags: ["queenbee", "cursive", "crown"],
      },
      {
        username: "✧ ꜱᴜᴘʀᴇᴍᴀᴄʏ ✧",
        meaning: "Top-tier celestial authority font.",
        tags: ["supremacy", "celestial", "stars"],
      },
      {
        username: "『ɪᴍᴘᴇʀɪᴀʟ』",
        meaning: "Empire-grade bracketed typography.",
        tags: ["imperial", "empire", "bracket"],
      },
      {
        username: "𝓥𝓮𝓵𝓿𝓮𝓽_𝓠𝓾𝓮𝓮𝓷_𝓧",
        meaning: "Cursive royal script handle for regal creators.",
        tags: ["cursive", "script", "vip"],
      },
      {
        username: "⚡_𝕯𝖆𝖗𝖐_𝕷𝖔𝖗𝖉_𝕏_⚡",
        meaning: "Gothic bold lettering with lightning strikes.",
        tags: ["gothic", "bold", "lightning"],
      },
      {
        username: "✧_ꜱᴛʏʟɪꜱʜ_ꜱᴏᴜʟ_✧",
        meaning: "Small caps lettering flanked by celestial stars.",
        tags: ["small caps", "celestial", "stars"],
      },
      {
        username: "♛_ᏒᎾᎽᎪᏞ_ᏦᎥᏁᎶ_♛",
        meaning: "Sovereign royal symbols crowning an emperor.",
        tags: ["royal symbols", "king", "vip"],
      },
      {
        username: "𝓡𝓸𝔂𝓪𝓵_𝓝𝓪𝔀𝓪𝓫_𝓧",
        meaning: "Cursive script celebrating aristocratic charm.",
        tags: ["nawab", "script", "royal"],
      },
      {
        username: "⚡_𝕭𝖑𝖆𝖈𝖐_𝕾𝖙𝖔𝖗𝖒_⚡",
        meaning: "Gothic font embodying fierce thunderstorm energy.",
        tags: ["gothic", "black storm", "power"],
      },
      {
        username: "✧_ᴍᴏᴏɴʟɪᴛ_ɢʟᴏᴡ_✧",
        meaning: "Small caps font emitting soft moonlit radiance.",
        tags: ["moonlit", "glow", "aesthetic"],
      },
      {
        username: "♛_𝑸𝑼𝑬𝑬𝑵_𝑨𝑼𝑹𝑨_♛",
        meaning: "Serif bold italics crowned with imperial symbols.",
        tags: ["queen", "aura", "serif"],
      },
      {
        username: "『ᴠɪᴘ_ᴇxᴇᴄᴜᴛɪᴠᴇ』",
        meaning: "Minimal bracket font for corporate bosses.",
        tags: ["vip", "executive", "boss"],
      },
      {
        username: "★_𝓚𝓘𝓝𝓖_𝓥𝓘𝓑𝓔_★",
        meaning: "Cursive calligraphy flanked by solid stars.",
        tags: ["king", "calligraphy", "vibe"],
      },
      {
        username: "𝓓𝓮𝓼𝓲_𝓠𝓾𝓮𝓮𝓷_𝓧",
        meaning: "Indian queen title rendered in smooth cursive.",
        tags: ["desi queen", "cursive", "india"],
      },
      {
        username: "⚡_𝕾𝖎𝖌𝖒𝖆_𝕭𝖔𝖘𝖘_⚡",
        meaning: "Gothic bold font representing lone wolf leaders.",
        tags: ["sigma", "gothic", "boss"],
      },
      {
        username: "✧_ꜱᴜᴋᴏᴏɴ_ᴇ_ᴅɪʟ_✧",
        meaning: "Urdu poetic peace rendered in small caps.",
        tags: ["sukoon", "dil", "peace"],
      },
      {
        username: "♛_𝑴𝑨𝑯𝑨𝑹𝑨𝑵𝑰_♛",
        meaning: "Empress title highlighted by royal crowns.",
        tags: ["maharani", "crown", "royal"],
      },
      {
        username: "『ᴄʜɪᴄ_ᴍᴏᴅᴇʟ』",
        meaning: "Runway model title in minimalist brackets.",
        tags: ["chic", "model", "runway"],
      },
      {
        username: "★_𝓕𝓐𝓢𝓗𝓘𝓞𝓝_𝓘𝓒𝓞𝓝_★",
        meaning: "Fashion icon title in elegant script.",
        tags: ["fashion icon", "script", "vip"],
      },
      {
        username: "𝓝𝓪𝔀𝓪𝓫𝔃𝓪𝓭𝓲_𝓝𝓸𝓸𝓻",
        meaning: "Aristocratic daughter radiating divine light.",
        tags: ["nawabzadi", "noor", "cursive"],
      },
      {
        username: "⚡_𝕴𝖗𝖔𝖓_𝕮𝖑𝖆𝖉_⚡",
        meaning: "Gothic lettering embodying unbreakable armor.",
        tags: ["iron clad", "gothic", "armor"],
      },
      {
        username: "✧_ᴀᴇꜱᴛʜᴇᴛɪᴄ_ᴠɪʙᴇ_✧",
        meaning: "Classic small caps handle for visual creators.",
        tags: ["aesthetic", "small caps", "creator"],
      },
      {
        username: "♛_𝑲𝑰𝑵𝑮_𝑶𝑭_𝑺𝑾𝑨𝑮_♛",
        meaning: "Swag emperor title in italic serif.",
        tags: ["swag", "king", "serif"],
      },
      {
        username: "『ꜱᴀᴠᴀɢᴇ_ʙᴀʙᴇ』",
        meaning: "Savage girl handle in modern clean brackets.",
        tags: ["savage", "babe", "brackets"],
      },
      {
        username: "★_𝓛𝓤𝓧𝓤𝓡𝓨_𝓛𝓘𝓕𝓔_★",
        meaning: "Luxury lifestyle title in golden cursive.",
        tags: ["luxury life", "cursive", "gold"],
      },
      {
        username: "𝓡𝓪𝓳𝓴𝓾𝓶𝓪𝓻𝓲_𝓣𝓮𝓿𝓪𝓻",
        meaning: "Royal princess swagger in calligraphic script.",
        tags: ["rajkumari", "tevar", "script"],
      },
      {
        username: "⚡_𝕻𝖍𝖆𝖓𝖙𝖔𝖒_𝕏_⚡",
        meaning: "Gothic phantom handle with high contrast.",
        tags: ["phantom", "gothic", "mystery"],
      },
      {
        username: "✧_ꜱᴏꜰᴛ_ɢɪʀʟ_✧",
        meaning: "Pastel soft girl handle in cute small caps.",
        tags: ["soft girl", "small caps", "pastel"],
      },
      {
        username: "♛_𝑺𝑶𝑽𝑬𝑹𝑬𝑰𝑮𝑵_♛",
        meaning: "Sovereign autonomy crowned with royal crowns.",
        tags: ["sovereign", "crown", "autonomy"],
      },
      {
        username: "『ꜱᴛʏʟɪꜱʜ_ᴋɪɴɢ』",
        meaning: "Stylish gentleman title in bracket layout.",
        tags: ["stylish", "king", "gentleman"],
      },
      {
        username: "★_𝓥𝓘𝓟_𝓐𝓤𝓡𝓐_★",
        meaning: "Exclusive high-status aura in cursive.",
        tags: ["vip", "aura", "exclusive"],
      },
      {
        username: "𝓓𝓪𝖇𝖆𝖓𝖌𝖌_𝓚𝓾𝓭𝓲",
        meaning: "Fearless Punjabi girl in calligraphic script.",
        tags: ["dabangg", "kudi", "cursive"],
      },
      {
        username: "⚡_𝕬𝖑𝖕𝖍𝖆_𝖂𝖔𝖑𝖋_⚡",
        meaning: "Alpha wolf in heavy blackletter gothic.",
        tags: ["alpha wolf", "blackletter", "gothic"],
      },
      {
        username: "✧_ɢᴏʟᴅᴇɴ_ʜᴏᴜʀ_✧",
        meaning: "Sunset golden hour rendered in clean small caps.",
        tags: ["golden hour", "small caps", "sunset"],
      },
      {
        username: "♛_𝑩𝑶𝑺𝑺_𝑳𝑨𝑫𝒀_♛",
        meaning: "Female founder title crowned with twin crowns.",
        tags: ["boss lady", "crown", "founder"],
      },
    ],
  },
  {
    id: "urban",
    label: "Urban Streetwear & City Vibe",
    emoji: "🏙️",
    description: "Metropolitan street aesthetics, neon nights, and urban swagger handles.",
    usernames: [
      {
        username: "metro.saint",
        meaning: "Streetwise cool with an elevated, clean vibe.",
        tags: ["street", "modern", "cool"],
      },
      {
        username: "neon.district",
        meaning: "Night city lights with a cinematic streetwear aesthetic.",
        tags: ["neon", "city", "cinematic"],
      },
      {
        username: "block.poet",
        meaning: "Urban reality expressed with artistic depth.",
        tags: ["urban", "artistic", "real"],
      },
      {
        username: "downtown.drift",
        meaning: "Effortless movement through city streets.",
        tags: ["city", "movement", "effortless"],
      },
      {
        username: "concrete.luxe",
        meaning: "Raw street edge combined with high-end taste.",
        tags: ["street", "raw", "luxury"],
      },
      {
        username: "asphalt.aura",
        meaning: "Dark, confident street presence.",
        tags: ["dark", "confident", "street"],
      },
      {
        username: "soho.stride",
        meaning: "Fashion-district swagger that turns heads.",
        tags: ["fashion", "swagger", "city"],
      },
      {
        username: "harbor.hustle",
        meaning: "Waterfront grit paired with ambitious energy.",
        tags: ["ambitious", "waterfront", "grit"],
      },
      {
        username: "streetwear.syndicate",
        meaning: "The underground collective of drops and hype.",
        tags: ["streetwear", "hype", "urban"],
      },
      {
        username: "concrete.couture.x",
        meaning: "Brutalist architecture translated into garments.",
        tags: ["concrete", "couture", "brutalist"],
      },
      {
        username: "pavement.poet.fit",
        meaning: "Reading sidewalk cracks like stanzas of verse.",
        tags: ["pavement", "poet", "sidewalk"],
      },
      {
        username: "subway.surfer.boy",
        meaning: "Catching downtown express trains at 1 AM.",
        tags: ["subway", "express", "city"],
      },
      {
        username: "asphalt.aesthetic",
        meaning: "Black top roads glistening after summer thunderstorms.",
        tags: ["asphalt", "rain", "roads"],
      },
      {
        username: "hoodie.and.hype",
        meaning: "Oversized heavy fleece, drawstrings, no logos.",
        tags: ["hoodie", "fleece", "hype"],
      },
      {
        username: "sneakerhead.society",
        meaning: "Deadstock pairs preserved in temperature-controlled rooms.",
        tags: ["sneakers", "kicks", "deadstock"],
      },
      {
        username: "graffiti.ghost.fit",
        meaning: "Leaving spray paint signatures under overpasses.",
        tags: ["graffiti", "spraypaint", "urban"],
      },
      {
        username: "skate.and.destroy.x",
        meaning: "Urethane wheels grinding down concrete ledges.",
        tags: ["skate", "wheels", "concrete"],
      },
      {
        username: "neon.district.boy",
        meaning: "Navigating the labyrinth of glowing shop signs.",
        tags: ["neon", "district", "city"],
      },
      {
        username: "downtown.drifter.x",
        meaning: "Crossing metropolitan avenues with hands in pockets.",
        tags: ["downtown", "city", "drifter"],
      },
      {
        username: "rooftop.rebel.fit",
        meaning: "Watching commuter traffic from water tower perches.",
        tags: ["rooftop", "traffic", "view"],
      },
      {
        username: "alleyway.atelier",
        meaning: "Screen printing band tees in industrial lofts.",
        tags: ["screenprint", "loft", "urban"],
      },
      {
        username: "industrial.iron.fit",
        meaning: "Exposed brick, steel girders, and cargo elevators.",
        tags: ["industrial", "steel", "loft"],
      },
      {
        username: "night.market.nomad",
        meaning: "Eating spicy skewers under hanging incandescent bulbs.",
        tags: ["nightmarket", "food", "urban"],
      },
      {
        username: "metropolis.muse",
        meaning: "The heartbeat of eight million souls moving together.",
        tags: ["metropolis", "city", "pulse"],
      },
      {
        username: "cinderblock.chic",
        meaning: "Raw utilitarian materials turned into high art.",
        tags: ["cinderblock", "minimal", "art"],
      },
      {
        username: "cargo.pant.club",
        meaning: "Pockets for passport, camera, keys, and notebooks.",
        tags: ["cargopants", "tactical", "streetwear"],
      },
      {
        username: "gravel.and.grit.boy",
        meaning: "Built from the dust of forgotten industrial parks.",
        tags: ["gravel", "grit", "industrial"],
      },
      {
        username: "pavement.patrol",
        meaning: "Walking thirty thousand steps exploring backstreets.",
        tags: ["pavement", "steps", "explore"],
      },
      {
        username: "fire.escape.philosophy",
        meaning: "Deep conversations on cast-iron balconies.",
        tags: ["fireescape", "philosophy", "night"],
      },
      {
        username: "urban.outlaw.fit",
        meaning: "Navigating city bylaws with clever loopholes.",
        tags: ["outlaw", "city", "clever"],
      },
      {
        username: "subway.station.soul",
        meaning: "Busking melodies echoing down tiled corridors.",
        tags: ["subway", "busking", "music"],
      },
      {
        username: "concrete.jungle.king",
        meaning: "Thriving in towering canyons of glass and steel.",
        tags: ["jungle", "concrete", "skyscrapers"],
      },
      {
        username: "vintage.bomber.boy",
        meaning: "MA-1 olive jackets with orange lining exposed.",
        tags: ["bomber", "military", "streetwear"],
      },
      {
        username: "foggy.harbor.fit",
        meaning: "Cargo ships unloading containers into nocturnal mists.",
        tags: ["harbor", "containers", "fog"],
      },
      {
        username: "spray.can.serenade",
        meaning: "The rattle of the ball bearing before the hiss.",
        tags: ["spraycan", "rattle", "art"],
      },
      {
        username: "downtown.dynasty",
        meaning: "Real estate holdings spanning historic city blocks.",
        tags: ["downtown", "dynasty", "property"],
      },
      {
        username: "sidewalk.sonnet",
        meaning: "Fleeting encounters on crosswalks in rush hour.",
        tags: ["sidewalk", "crosswalk", "city"],
      },
      {
        username: "metro.monochrome",
        meaning: "Black beanies, black coats, black leather boots.",
        tags: ["monochrome", "beanie", "streetwear"],
      },
      {
        username: "industrial.ambience",
        meaning: "The low drone of ventilation fans on rooftops.",
        tags: ["industrial", "soundscape", "ambient"],
      },
      {
        username: "alley.cat.swagger",
        meaning: "Nine lives navigating late-night city corners.",
        tags: ["alleycat", "swagger", "night"],
      },
      {
        username: "concrete.canyon.boy",
        meaning: "Looking up at grid lines dividing the grey sky.",
        tags: ["canyon", "grid", "city"],
      },
      {
        username: "trainyard.twilight",
        meaning: "Diesel locomotives resting on rusty sidetracks.",
        tags: ["trainyard", "diesel", "twilight"],
      },
      {
        username: "warehouse.wave",
        meaning: "Raves hosted in abandoned textile manufacturing floors.",
        tags: ["warehouse", "rave", "techno"],
      },
      {
        username: "street.level.sage",
        meaning: "Wisdom learned from corner bodegas and barbershops.",
        tags: ["bodega", "barbershop", "streetwisdom"],
      },
      {
        username: "city.hall.cynic",
        meaning: "Holding power accountable from public benches.",
        tags: ["cityhall", "watchdog", "public"],
      },
      {
        username: "skatepark.serenity",
        meaning: "The clack of tail drops on coping at sunrise.",
        tags: ["skatepark", "sunrise", "calm"],
      },
      {
        username: "neon.rain.reflections",
        meaning: "Wet asphalt turning headlights into impressionist art.",
        tags: ["neon", "reflections", "rain"],
      },
      {
        username: "urban.zenith.boy",
        meaning: "Standing atop the radio mast touching low clouds.",
        tags: ["zenith", "mast", "clouds"],
      },
      {
        username: "pavement.pioneer",
        meaning: "Documenting vanishing historic storefronts.",
        tags: ["storefronts", "documentary", "history"],
      },
      {
        username: "crosswalk.crusader",
        meaning: "First to cross when the green light illuminates.",
        tags: ["crosswalk", "speed", "city"],
      },
      {
        username: "streetwear.monarch",
        meaning: "Ruler of contemporary Japanese and western streetwear.",
        tags: ["streetwear", "monarch", "fashion"],
      },
      {
        username: "tokyo.drift.aesthetic",
        meaning: "Shibuya crossing reflections under rain and neon.",
        tags: ["tokyo", "drift", "shibuya"],
      },
      {
        username: "soho.hypebeast",
        meaning: "Collector of rare limited sneaker drops in NYC.",
        tags: ["soho", "hypebeast", "sneakers"],
      },
      {
        username: "concrete.runway.x",
        meaning: "Treating metropolitan sidewalks as personal runways.",
        tags: ["concrete", "runway", "sidewalk"],
      },
      {
        username: "subway.drip.co",
        meaning: "Underground transit style captured on candid video.",
        tags: ["subway", "drip", "transit"],
      },
      {
        username: "harajuku.rebel",
        meaning: "Experimental colorful fashion defying boring norms.",
        tags: ["harajuku", "rebel", "tokyo"],
      },
      {
        username: "asphalt.couture",
        meaning: "Skate culture infused with luxury designer aesthetics.",
        tags: ["asphalt", "couture", "skate"],
      },
      {
        username: "graffiti.atelier",
        meaning: "Turning spray paint murals into high-end art gallery pieces.",
        tags: ["graffiti", "atelier", "mural"],
      },
      {
        username: "metro.velocity.x",
        meaning: "Speeding through commuter crowds in techwear.",
        tags: ["metro", "velocity", "techwear"],
      },
      {
        username: "cargo.and.chains",
        meaning: "Oversized tactical cargo pants and heavy silver chains.",
        tags: ["cargo", "chains", "tactical"],
      },
      {
        username: "berlin.techno.chic",
        meaning: "All-black minimalist techno club aesthetic.",
        tags: ["berlin", "techno", "minimal"],
      },
      {
        username: "brooklyn.loft.vibe",
        meaning: "Exposed brick, vinyl collections, and rooftop views.",
        tags: ["brooklyn", "loft", "industrial"],
      },
      {
        username: "overdrive.street",
        meaning: "Living life in maximum gear on city avenues.",
        tags: ["overdrive", "street", "energy"],
      },
      {
        username: "hoodie.monarchy",
        meaning: "Heavyweight 500gsm oversized hoodies worn like crowns.",
        tags: ["hoodie", "oversized", "comfy"],
      },
      {
        username: "nightcrawler.urban",
        meaning: "Exploring rooftop vantage points after midnight.",
        tags: ["nightcrawler", "urban", "rooftop"],
      },
      {
        username: "acid.wash.denim",
        meaning: "90s vintage bleached jackets and worn sneakers.",
        tags: ["acid wash", "denim", "vintage"],
      },
      {
        username: "cyber.street.drifter",
        meaning: "Futuristic visor glasses and reflective jackets.",
        tags: ["cyber", "techwear", "future"],
      },
      {
        username: "hype.vault.official",
        meaning: "Vault holding rare collector streetwear garments.",
        tags: ["hype", "vault", "collector"],
      },
      {
        username: "manhattan.stride",
        meaning: "Walking 5th Avenue with purpose and power.",
        tags: ["manhattan", "stride", "city"],
      },
      {
        username: "neon.graffiti.co",
        meaning: "Glowing ultraviolet murals under blacklight lamps.",
        tags: ["neon", "graffiti", "blacklight"],
      },
      {
        username: "urban.alchemist.in",
        meaning: "Turning city noise into creative musical inspiration.",
        tags: ["urban", "alchemist", "inspiration"],
      },
      {
        username: "sneakerhead.monk",
        meaning: "Disciplined curator of pristine historic sneakers.",
        tags: ["sneakerhead", "curator", "shoes"],
      },
      {
        username: "london.fog.drip",
        meaning: "Raincoats and Chelsea boots cutting through Thames fog.",
        tags: ["london", "fog", "chelsea boots"],
      },
      {
        username: "skatepark.sonnet",
        meaning: "Kickflips and ollies landing like musical beats.",
        tags: ["skatepark", "skate", "rhythm"],
      },
      {
        username: "industrial.drip.x",
        meaning: "Heavy hardware, steel buckles, and monochrome fits.",
        tags: ["industrial", "buckles", "hardware"],
      },
      {
        username: "metro.outlaw.co",
        meaning: "Subverting corporate fashion with raw street originality.",
        tags: ["metro", "outlaw", "original"],
      },
      {
        username: "cityscape.nomad",
        meaning: "Renting high-rise lofts across global capitals.",
        tags: ["cityscape", "nomad", "travel"],
      },
      {
        username: "shibuya.glow.x",
        meaning: "Electric billboard reflections shining in puddles.",
        tags: ["shibuya", "glow", "tokyo"],
      },
      {
        username: "techwear.operator",
        meaning: "Waterproof, functional, sleek all-weather apparel.",
        tags: ["techwear", "operator", "functional"],
      },
      {
        username: "street.chronicles.in",
        meaning: "Documenting authentic culture of metropolitan youth.",
        tags: ["street", "chronicles", "youth"],
      },
      {
        username: "asphalt.reverie",
        meaning: "Daydreaming on the fire escape above traffic.",
        tags: ["asphalt", "reverie", "fire escape"],
      },
      {
        username: "midnight.transit.co",
        meaning: "Empty night buses and reflective streetlights.",
        tags: ["transit", "midnight", "lights"],
      },
      {
        username: "urban.silhouette.x",
        meaning: "Sleek profile against lit architectural towers.",
        tags: ["urban", "silhouette", "architecture"],
      },
    ],
  },
  {
    id: "editorial",
    label: "Editorial & High Fashion Vogue",
    emoji: "📸",
    description: "High-fashion runway, atelier, and magazine editorial usernames.",
    usernames: [
      {
        username: "vogue.tempo",
        meaning: "High-fashion rhythm with editorial authority.",
        tags: ["fashion", "editorial", "rhythm"],
      },
      {
        username: "atelier.mode",
        meaning: "Couture workshop energy with artisan prestige.",
        tags: ["couture", "artisan", "prestige"],
      },
      {
        username: "runway.relic",
        meaning: "Classic fashion moments that never lose relevance.",
        tags: ["fashion", "classic", "timeless"],
      },
      {
        username: "gilded.press",
        meaning: "Opulent print-magazine aesthetic with polished confidence.",
        tags: ["magazine", "opulent", "polished"],
      },
      {
        username: "capsule.wardrobe",
        meaning: "Carefully curated fashion minimalism.",
        tags: ["minimalist", "fashion", "curated"],
      },
      {
        username: "silk.column",
        meaning: "Clean architectural fashion silhouette.",
        tags: ["architectural", "clean", "silhouette"],
      },
      {
        username: "monochrome.vibe",
        meaning: "Black and white editorial sophistication.",
        tags: ["blackandwhite", "sophisticated", "clean"],
      },
      {
        username: "haute.minimal",
        meaning: "High-fashion restraint that speaks volumes.",
        tags: ["minimal", "fashion", "restraint"],
      },
      {
        username: "vogue.visionary",
        meaning: "Forecasting color palettes three seasons in advance.",
        tags: ["vogue", "fashion", "forecast"],
      },
      {
        username: "monochrome.editorial",
        meaning: "Black and white portrait photography without makeup.",
        tags: ["monochrome", "portrait", "raw"],
      },
      {
        username: "runway.relic.fit",
        meaning: "Archival 1990s garments preserved in muslin bags.",
        tags: ["archival", "runway", "vintage"],
      },
      {
        username: "haute.header",
        meaning: "Typography set in bold Didot across white space.",
        tags: ["didot", "typography", "layout"],
      },
      {
        username: "couture.curation.x",
        meaning: "Exquisite vintage garments collected from auctions.",
        tags: ["couture", "auction", "curation"],
      },
      {
        username: "fashion.week.frontrow",
        meaning: "Invitation card in hand, sitting directly opposite cameras.",
        tags: ["frontrow", "fashionweek", "vip"],
      },
      {
        username: "atelier.archives",
        meaning: "Patterns hand-drafted on brown butcher paper.",
        tags: ["atelier", "patterns", "craft"],
      },
      {
        username: "mannequin.muse.fit",
        meaning: "Sculptural garments pinned to linen dress forms.",
        tags: ["mannequin", "sculpture", "dressform"],
      },
      {
        username: "lookbook.luminary",
        meaning: "Styling collections that sell out before launch.",
        tags: ["lookbook", "styling", "launch"],
      },
      {
        username: "supermodel.strut",
        meaning: "The iconic crossover step commanding long catwalks.",
        tags: ["supermodel", "catwalk", "strut"],
      },
      {
        username: "moodboard.maestro",
        meaning: "Swatches of raw silk, polaroids, and pantone chips.",
        tags: ["moodboard", "pantone", "swatches"],
      },
      {
        username: "haute.handloom",
        meaning: "Centuries of weaving heritage honored on modern runways.",
        tags: ["handloom", "heritage", "runway"],
      },
      {
        username: "silhouette.studio",
        meaning: "Shadow play revealing architectural cuts of jackets.",
        tags: ["silhouette", "jacket", "architecture"],
      },
      {
        username: "draped.in.dior",
        meaning: "Bar suit tailored with wasp waist and pleats.",
        tags: ["dior", "tailored", "suit"],
      },
      {
        username: "chanel.chronicle",
        meaning: "Quilted lambskin, tweed jackets, and camellia pins.",
        tags: ["chanel", "tweed", "quilted"],
      },
      {
        username: "prada.perspective",
        meaning: "Ugly chic intellectual subversion of luxury standards.",
        tags: ["prada", "subversion", "intellect"],
      },
      {
        username: "balenciaga.brutalist",
        meaning: "Extreme oversized volumes and theatrical dystopia.",
        tags: ["balenciaga", "oversized", "dystopian"],
      },
      {
        username: "saint.laurent.strut",
        meaning: "Le smoking tuxedo jackets worn with sheer shirts.",
        tags: ["ysl", "smoking", "tuxedo"],
      },
      {
        username: "givenchy.grace.x",
        meaning: "Audrey Hepburn sophistication on breakfast streets.",
        tags: ["givenchy", "audrey", "classic"],
      },
      {
        username: "celine.minimalism",
        meaning: "Phoebe Philo clean lines and comfortable tailoring.",
        tags: ["celine", "minimalism", "philo"],
      },
      {
        username: "maison.margiela.tabi",
        meaning: "Split-toe leather boots challenging footwear norms.",
        tags: ["margiela", "tabi", "avantgarde"],
      },
      {
        username: "comme.des.garcons.x",
        meaning: "Rei Kawakubo deconstructed asymmetric concepts.",
        tags: ["comme", "rei", "avantgarde"],
      },
      {
        username: "issey.miyake.pleats",
        meaning: "Permanent microscopic pleating moving like water.",
        tags: ["miyake", "pleats", "textiles"],
      },
      {
        username: "alexander.mcqueen.soul",
        meaning: "Gothic savage beauty in bone and tartan fabric.",
        tags: ["mcqueen", "savage", "beauty"],
      },
      {
        username: "editorial.eye.fit",
        meaning: "Noticing a loose thread from twenty feet away.",
        tags: ["editorial", "perfection", "eye"],
      },
      {
        username: "backstage.chaos.chic",
        meaning: "Hair dryers roaring, steamers hissing before the bell.",
        tags: ["backstage", "hair", "fashion"],
      },
      {
        username: "catwalk.chronicles",
        meaning: "Documenting thirty looks marching down gravel paths.",
        tags: ["catwalk", "chronicles", "collection"],
      },
      {
        username: "couture.craftsmanship",
        meaning: "Eight hundred hours of hand embroidery on velvet.",
        tags: ["embroidery", "handcrafted", "hours"],
      },
      {
        username: "bespoke.buttonhole",
        meaning: "Hand-stitched Milanese buttonholes on suit lapels.",
        tags: ["bespoke", "milanese", "tailoring"],
      },
      {
        username: "fabric.finder",
        meaning: "Scouring Italian mills for rare double-faced cashmere.",
        tags: ["mills", "cashmere", "italy"],
      },
      {
        username: "runway.revolution",
        meaning: "Casting diverse unconventional beauties on runways.",
        tags: ["revolution", "diversity", "beauty"],
      },
      {
        username: "high.fashion.herald",
        meaning: "Writing critical reviews that shape designer careers.",
        tags: ["critic", "review", "journalism"],
      },
      {
        username: "styling.sovereign",
        meaning: "Pulling garments from fifteen showrooms for one shoot.",
        tags: ["stylist", "showroom", "editorial"],
      },
      {
        username: "polaroid.preview.fit",
        meaning: "Test shots taped to white studio boards.",
        tags: ["testshots", "polaroid", "studio"],
      },
      {
        username: "sartorial.sculptor",
        meaning: "Cutting wool coats that hang like marble drapery.",
        tags: ["sartorial", "wool", "sculptor"],
      },
      {
        username: "fashion.film.maker",
        meaning: "Cinematic shorts capturing movement of silk in wind.",
        tags: ["fashionfilm", "cinema", "silk"],
      },
      {
        username: "editorial.elegance.x",
        meaning: "Understated poise that commands glossy pages.",
        tags: ["editorial", "poise", "magazine"],
      },
      {
        username: "couture.catalyst",
        meaning: "The muse that inspires a whole season's theme.",
        tags: ["muse", "catalyst", "theme"],
      },
      {
        username: "runway.radiance.fit",
        meaning: "Reflecting giant halogen lights down the runway.",
        tags: ["halogen", "radiance", "catwalk"],
      },
      {
        username: "mannequin.mode",
        meaning: "Frozen perfection in Fifth Avenue department windows.",
        tags: ["fifthavenue", "windows", "mannequin"],
      },
      {
        username: "haute.harmony.x",
        meaning: "When shoes, bag, coat, and hair align seamlessly.",
        tags: ["harmony", "styling", "seamless"],
      },
      {
        username: "editorial.empire",
        meaning: "A digital magazine commanding millions of subscribers.",
        tags: ["magazine", "subscribers", "media"],
      },
      {
        username: "vogue.monochrome",
        meaning: "Black and white editorial spreads in high fashion print.",
        tags: ["vogue", "monochrome", "editorial"],
      },
      {
        username: "harpers.silhouette",
        meaning: "Classic magazine cover framing and lighting.",
        tags: ["harpers", "silhouette", "cover"],
      },
      {
        username: "dazed.and.couture",
        meaning: "Alternative avant-garde British editorial fashion.",
        tags: ["dazed", "couture", "avant-garde"],
      },
      {
        username: "elle.solace.co",
        meaning: "Gentle feminine portraits shot on medium format film.",
        tags: ["elle", "solace", "medium format"],
      },
      {
        username: "runway.report.x",
        meaning: "Front row Paris and Milan fashion week updates.",
        tags: ["runway", "fashion week", "milan"],
      },
      {
        username: "editorial.gaze",
        meaning: "Piercing direct eye contact that sells magazine covers.",
        tags: ["editorial", "gaze", "model"],
      },
      {
        username: "numéro.archive",
        meaning: "High art photography breaking conventional beauty rules.",
        tags: ["numero", "archive", "art"],
      },
      {
        username: "high.fashion.folio",
        meaning: "Professional portfolio curated for modeling scouts.",
        tags: ["folio", "modeling", "portfolio"],
      },
      {
        username: "couture.chronicle.in",
        meaning: "Journal documenting handmade haute couture garments.",
        tags: ["couture", "chronicle", "handmade"],
      },
      {
        username: "vogue.parisian.girl",
        meaning: "Classic French model aesthetic and minimal style.",
        tags: ["vogue", "parisian", "model"],
      },
      {
        username: "editorial.stance",
        meaning: "Striking sculptural poses that accentuate fabrics.",
        tags: ["stance", "sculptural", "posing"],
      },
      {
        username: "glamour.unveiled",
        meaning: "Unveiling the artistry behind high fashion styling.",
        tags: ["glamour", "unveiled", "styling"],
      },
      {
        username: "monochrome.fashion.lab",
        meaning: "Testing high contrast shadow play on studio backdrops.",
        tags: ["monochrome", "studio", "backdrops"],
      },
      {
        username: "avant.garde.muse",
        meaning: "Inspiring fashion designers to push boundary limits.",
        tags: ["avant garde", "muse", "designer"],
      },
      {
        username: "haute.portraiture",
        meaning: "Formal studio portraits treated like museum oil paintings.",
        tags: ["portraiture", "haute", "museum"],
      },
      {
        username: "fashion.week.confidential",
        meaning: "Behind the scenes access to chaotic backstage rooms.",
        tags: ["fashion week", "backstage", "bts"],
      },
      {
        username: "editorial.chic.x",
        meaning: "Effortless styling that looks clipped from magazines.",
        tags: ["editorial", "chic", "styling"],
      },
      {
        username: "runway.reverie.co",
        meaning: "Daydreams inspired by grand couture final walks.",
        tags: ["runway", "couture", "walk"],
      },
      {
        username: "vogue.heritage",
        meaning: "Celebrating 100 years of iconic cover art.",
        tags: ["vogue", "heritage", "iconic"],
      },
      {
        username: "studio.lighting.czar",
        meaning: "Master of Profoto softboxes and rim lighting.",
        tags: ["lighting", "studio", "profoto"],
      },
      {
        username: "couture.curator.x",
        meaning: "Selecting the finest archival gowns for red carpets.",
        tags: ["curator", "couture", "red carpet"],
      },
      {
        username: "covergirl.aesthetic",
        meaning: "Flawless skin and magnetic presence.",
        tags: ["covergirl", "skin", "magnetic"],
      },
      {
        username: "editorial.canvas.in",
        meaning: "Treating human models like living canvases.",
        tags: ["canvas", "editorial", "art"],
      },
      {
        username: "parisian.editorial.co",
        meaning: "Shot on location in historic Haussmann apartments.",
        tags: ["parisian", "haussmann", "editorial"],
      },
      {
        username: "runway.monarch.she",
        meaning: "Supermodel commanding the catwalk with authority.",
        tags: ["runway", "supermodel", "catwalk"],
      },
      {
        username: "dazed.aesthetic.x",
        meaning: "Grungy underground youth fashion storytelling.",
        tags: ["dazed", "grungy", "storytelling"],
      },
      {
        username: "haute.couture.log",
        meaning: "Hundreds of hours of hand embroidery recorded.",
        tags: ["haute couture", "embroidery", "handcraft"],
      },
      {
        username: "editorial.shadows",
        meaning: "Dramatic chiaroscuro shadow cuts on faces.",
        tags: ["chiaroscuro", "shadows", "editorial"],
      },
      {
        username: "vogue.monolith",
        meaning: "Immovable pillar of high fashion taste.",
        tags: ["vogue", "taste", "pillar"],
      },
      {
        username: "catwalk.chronicle",
        meaning: "Documenting the best season collections.",
        tags: ["catwalk", "collection", "season"],
      },
      {
        username: "high.fashion.rebel",
        meaning: "Wearing sneakers with ballgowns and owning it.",
        tags: ["rebel", "ballgown", "sneakers"],
      },
      {
        username: "atelier.editorial",
        meaning: "Fashion design atelier viewed through editorial lenses.",
        tags: ["atelier", "editorial", "lens"],
      },
      {
        username: "haute.vogue.in",
        meaning: "The ultimate intersection of high couture and magazines.",
        tags: ["haute vogue", "couture", "magazine"],
      },
      {
        username: "editorial.perfection",
        meaning: "Zero flaws in composition, color, and styling.",
        tags: ["editorial", "perfection", "composition"],
      },
    ],
  },
  {
    id: "artsy",
    label: "Artsy & Creative Atelier",
    emoji: "🎨",
    description: "Fine art gallery, painterly palettes, and designer studio handles.",
    usernames: [
      {
        username: "canvas.drift",
        meaning: "Painterly lifestyle with a fluid creative rhythm.",
        tags: ["creative", "painter", "fluid"],
      },
      {
        username: "palette.muse",
        meaning: "Living in color with an eye for harmonious design.",
        tags: ["design", "color", "artistic"],
      },
      {
        username: "studio.solace",
        meaning: "Creative sanctuary where ideas take physical form.",
        tags: ["studio", "ideas", "sanctuary"],
      },
      {
        username: "sculpted.shade",
        meaning: "Form and light balanced with fine-art precision.",
        tags: ["fineart", "light", "precision"],
      },
      {
        username: "tint.and.tone",
        meaning: "Color-theory sophistication for visual creators.",
        tags: ["color", "design", "creative"],
      },
      {
        username: "charcoal.form",
        meaning: "Rough, expressive drawing energy with striking depth.",
        tags: ["drawing", "expressive", "depth"],
      },
      {
        username: "gallery.quiet",
        meaning: "Contemplative fine-art gallery atmosphere.",
        tags: ["gallery", "contemplative", "quiet"],
      },
      {
        username: "linework.luxe",
        meaning: "Delicate illustration precision paired with high style.",
        tags: ["illustration", "delicate", "style"],
      },
      {
        username: "atelier.artist.boy",
        meaning: "Oil paint under fingernails, turpentine in the air.",
        tags: ["atelier", "oilpaint", "artist"],
      },
      {
        username: "ceramic.crush",
        meaning: "Throwing clay on spinning wheels in morning light.",
        tags: ["ceramic", "pottery", "clay"],
      },
      {
        username: "linocut.luminary",
        meaning: "Carving linoleum blocks with gouges and rolling ink.",
        tags: ["linocut", "printmaking", "ink"],
      },
      {
        username: "watercolor.whisper",
        meaning: "Pigment flowing across wet cold-press arches paper.",
        tags: ["watercolor", "pigment", "arches"],
      },
      {
        username: "sculpture.soul.fit",
        meaning: "Chiseling Carrara marble until forms emerge.",
        tags: ["sculpture", "carrara", "marble"],
      },
      {
        username: "collage.curator",
        meaning: "Assembling magazine scraps into surreal dreamscapes.",
        tags: ["collage", "surreal", "paper"],
      },
      {
        username: "gouache.glaze",
        meaning: "Opaque matte color blocking in sketchbooks.",
        tags: ["gouache", "sketchbook", "matte"],
      },
      {
        username: "charcoal.chamber",
        meaning: "Dusty black drawing rooms capturing light and shadow.",
        tags: ["charcoal", "shadow", "sketch"],
      },
      {
        username: "pastel.palette.co",
        meaning: "Soft chalk pastels blending smoothly on textured paper.",
        tags: ["pastel", "chalk", "blend"],
      },
      {
        username: "easel.and.ember",
        meaning: "Painting late into the night beside wood stoves.",
        tags: ["easel", "stove", "painting"],
      },
      {
        username: "printmaker.pioneer",
        meaning: "Operating manual etching presses with heavy rollers.",
        tags: ["etching", "printmaking", "press"],
      },
      {
        username: "resin.reverie",
        meaning: "Pouring clear liquid glass over dried ocean flora.",
        tags: ["resin", "botanical", "ocean"],
      },
      {
        username: "sketchbook.sage",
        meaning: "Twenty moleskines filled with daily observations.",
        tags: ["moleskine", "sketchbook", "daily"],
      },
      {
        username: "acrylic.alchemy",
        meaning: "Pouring vibrant acrylic mediums over birch panels.",
        tags: ["acrylic", "birch", "alchemy"],
      },
      {
        username: "encaustic.echo",
        meaning: "Hot beeswax and damar resin fused with iron.",
        tags: ["encaustic", "beeswax", "iron"],
      },
      {
        username: "stained.glass.spirit",
        meaning: "Cutting colored glass and soldering lead lines.",
        tags: ["stainedglass", "glass", "light"],
      },
      {
        username: "terracotta.tales",
        meaning: "Earthy red clay baked in ancient wood-fired kilns.",
        tags: ["terracotta", "kiln", "earth"],
      },
      {
        username: "cyanotype.cyan",
        meaning: "Sun printing botanical silhouettes on Prussian blue paper.",
        tags: ["cyanotype", "sunprint", "blue"],
      },
      {
        username: "found.object.fairy",
        meaning: "Sculpting treasures out of rusted beach metal.",
        tags: ["foundart", "beachmetal", "sculpture"],
      },
      {
        username: "gallery.gazer",
        meaning: "Standing for forty minutes in front of one canvas.",
        tags: ["gallery", "museum", "focus"],
      },
      {
        username: "woodblock.wonder",
        meaning: "Japanese ukiyo-e printing with cherry wood blocks.",
        tags: ["woodblock", "ukiyoe", "japan"],
      },
      {
        username: "gesso.and.gold",
        meaning: "Preparing canvas surfaces with gold leaf accents.",
        tags: ["gesso", "goldleaf", "canvas"],
      },
      {
        username: "palette.knife.poetry",
        meaning: "Thick impasto strokes sculpting oil paint peaks.",
        tags: ["impasto", "knife", "texture"],
      },
      {
        username: "fresco.fable",
        meaning: "Painting wet plaster before the wall sets dry.",
        tags: ["fresco", "plaster", "renaissance"],
      },
      {
        username: "calligraphy.crest",
        meaning: "Chiseled nibs dipping into dark Sumi ink bottles.",
        tags: ["calligraphy", "sumi", "ink"],
      },
      {
        username: "abstract.aura.x",
        meaning: "Communicating raw emotions without recognizable shapes.",
        tags: ["abstract", "emotion", "art"],
      },
      {
        username: "weaving.weaver",
        meaning: "Throwing the shuttle across handloom warp threads.",
        tags: ["weaving", "loom", "textiles"],
      },
      {
        username: "mosaic.maestro",
        meaning: "Piecing together tiny ceramic tesserae into icons.",
        tags: ["mosaic", "tesserae", "icons"],
      },
      {
        username: "darkroom.developer",
        meaning: "Watching photographic images emerge in red safelight.",
        tags: ["darkroom", "safelight", "photo"],
      },
      {
        username: "artisan.apron.fit",
        meaning: "Denim apron stained with five years of pigment.",
        tags: ["apron", "denim", "pigment"],
      },
      {
        username: "installation.infinity",
        meaning: "Transforming entire warehouse rooms into experiences.",
        tags: ["installation", "immersive", "experience"],
      },
      {
        username: "pigment.purist",
        meaning: "Grinding lapis lazuli into genuine ultramarine blue.",
        tags: ["pigment", "lapislazuli", "ultramarine"],
      },
      {
        username: "stencil.serenade",
        meaning: "Multi-layer hand-cut stencils spray-painted cleanly.",
        tags: ["stencil", "spraypaint", "streetart"],
      },
      {
        username: "chavant.clay.sculptor",
        meaning: "Modeling maquettes for movie monster prototypes.",
        tags: ["clay", "maquette", "monsters"],
      },
      {
        username: "draftsman.dusk",
        meaning: "Technical pencils, drafting tables, and blueprints.",
        tags: ["drafting", "pencil", "blueprint"],
      },
      {
        username: "botanical.brush",
        meaning: "Scientifically accurate watercolor studies of fungi.",
        tags: ["botanical", "fungi", "watercolor"],
      },
      {
        username: "plein.air.painter",
        meaning: "Carrying an easel up mountains to capture true light.",
        tags: ["pleinair", "mountain", "light"],
      },
      {
        username: "pottery.pulse",
        meaning: "Centered on the wheel; clay rising between fingers.",
        tags: ["pottery", "wheel", "clay"],
      },
      {
        username: "quill.and.quarry",
        meaning: "Feather quills scratching across handmade cotton paper.",
        tags: ["quill", "cottonpaper", "handwriting"],
      },
      {
        username: "surrealist.soul",
        meaning: "Melting clocks and floating green apples in blue sky.",
        tags: ["surrealism", "dali", "magritte"],
      },
      {
        username: "tapestry.time",
        meaning: "Weaving ten square meters over two quiet winters.",
        tags: ["tapestry", "winter", "craft"],
      },
      {
        username: "varnish.veil",
        meaning: "The final protective gloss sealing centuries of work.",
        tags: ["varnish", "gloss", "seal"],
      },
      {
        username: "palette.and.poetry",
        meaning: "Mixing oil colors while reciting lyrical stanzas.",
        tags: ["palette", "poetry", "art"],
      },
      {
        username: "gouache.and.gold",
        meaning: "Opaque matte watercolor layered with real 24k gold leaf.",
        tags: ["gouache", "gold leaf", "painting"],
      },
      {
        username: "linocut.chronicles",
        meaning: "Carving blocks of linoleum into graphic relief prints.",
        tags: ["linocut", "relief", "printmaking"],
      },
      {
        username: "atelier.reverie.x",
        meaning: "Sunlit artist studio smelling of turpentine and linseed.",
        tags: ["atelier", "turpentine", "studio"],
      },
      {
        username: "charcoal.smudge.art",
        meaning: "Dramatic expressive figure drawings on newsprint.",
        tags: ["charcoal", "figure drawing", "smudge"],
      },
      {
        username: "terracotta.sculptor",
        meaning: "Shaping warm red earthen clay into human busts.",
        tags: ["terracotta", "clay", "sculptor"],
      },
      {
        username: "cyanotype.botanist",
        meaning: "Sun-printing delicate fern leaves on blueprint paper.",
        tags: ["cyanotype", "botanical", "sun print"],
      },
      {
        username: "impasto.mastery",
        meaning: "Thick buttery palette knife strokes creating texture.",
        tags: ["impasto", "palette knife", "texture"],
      },
      {
        username: "risograph.press.co",
        meaning: "Vibrant fluorescent soy-based Japanese stencil printing.",
        tags: ["risograph", "print", "fluorescent"],
      },
      {
        username: "canvas.and.caffeine",
        meaning: "Late night oil painting marathons fueled by espresso.",
        tags: ["canvas", "caffeine", "oil paint"],
      },
      {
        username: "mosaic.fragments.x",
        meaning: "Piecing shattered glass tiles into sacred art.",
        tags: ["mosaic", "glass", "sacred"],
      },
      {
        username: "ceramic.wheel.zen",
        meaning: "Centering raw clay on spinning pottery wheels.",
        tags: ["ceramic", "pottery", "zen"],
      },
      {
        username: "etching.needle.art",
        meaning: "Scratches on copper plates yielding rich intaglio prints.",
        tags: ["etching", "copper", "printmaking"],
      },
      {
        username: "watermark.paper.co",
        meaning: "Handmade cotton rag paper with deckled edges.",
        tags: ["handmade paper", "deckled", "cotton"],
      },
      {
        username: "acrylic.expression",
        meaning: "Bold, fast-drying abstract splashes on raw canvas.",
        tags: ["acrylic", "abstract", "expression"],
      },
      {
        username: "gesso.and.glaze",
        meaning: "Priming wooden panels before applying luminous glazes.",
        tags: ["gesso", "glaze", "panels"],
      },
      {
        username: "artisan.pottery.log",
        meaning: "Documenting wood-fired kiln firings and glaze runs.",
        tags: ["pottery", "kiln", "artisan"],
      },
      {
        username: "darkroom.alchemist",
        meaning: "Watching silver gelatin prints bloom in chemical trays.",
        tags: ["darkroom", "silver gelatin", "alchemy"],
      },
      {
        username: "botanical.illustrator",
        meaning: "Scientific accuracy paired with breathtaking delicate watercolor.",
        tags: ["botanical", "watercolor", "scientific"],
      },
      {
        username: "indigo.dye.studio",
        meaning: "Fermenting natural plant dye vats for shibori fabrics.",
        tags: ["indigo", "shibori", "dye"],
      },
      {
        username: "monotype.reverie",
        meaning: "Single unique print transfer that can never be repeated.",
        tags: ["monotype", "printmaking", "unique"],
      },
      {
        username: "pigment.and.patience",
        meaning: "Grinding lapis lazuli into genuine ultramarine paint.",
        tags: ["pigment", "lapis lazuli", "patience"],
      },
      {
        username: "sketchbook.confessions",
        meaning: "Unfiltered private drawings kept safe from audiences.",
        tags: ["sketchbook", "confessions", "drawings"],
      },
      {
        username: "encaustic.wax.art",
        meaning: "Ancient Egyptian hot beeswax and resin painting technique.",
        tags: ["encaustic", "beeswax", "ancient"],
      },
      {
        username: "fresco.restorer",
        meaning: "Preserving fading Renaissance wall paintings on plaster.",
        tags: ["fresco", "renaissance", "restoration"],
      },
      {
        username: "lithography.stone.co",
        meaning: "Drawing with greasy crayons on Bavarian limestone.",
        tags: ["lithography", "limestone", "print"],
      },
      {
        username: "drypoint.etcher",
        meaning: "Velvety dark burr lines incised directly into zinc.",
        tags: ["drypoint", "zinc", "burr"],
      },
      {
        username: "raw.linen.gallery",
        meaning: "Unprimed natural linen canvas exhibiting modern art.",
        tags: ["linen", "gallery", "modern"],
      },
      {
        username: "calligraphy.ink.well",
        meaning: "Grinding solid Chinese sumi ink sticks on inkstones.",
        tags: ["calligraphy", "sumi ink", "inkstone"],
      },
      {
        username: "sculpture.atelier.in",
        meaning: "Chiseling white Carrara marble under north skylights.",
        tags: ["sculpture", "carrara marble", "studio"],
      },
      {
        username: "artsy.soul.diaries",
        meaning: "The everyday journal of living an artistic life.",
        tags: ["artsy", "soul", "diaries"],
      },
      {
        username: "creative.medium.co",
        meaning: "Working across clay, oil paint, sound, and text.",
        tags: ["creative", "multidisciplinary", "medium"],
      },
      {
        username: "masterpiece.in.making",
        meaning: "Patiently building a magnum opus over decades.",
        tags: ["masterpiece", "patience", "magnum opus"],
      },
    ],
  },
  {
    id: "short",
    label: "Short & Minimalist Handles",
    emoji: "✨",
    description: "Punchy 3 to 5 letter stylish username for instagram ideas.",
    usernames: [
      {
        username: "mode.x",
        meaning: "Fashion and style distilled to its sharpest four letters.",
        tags: ["fashion", "sharp", "minimal"],
      },
      {
        username: "luxe.co",
        meaning: "Universal shorthand for premium taste.",
        tags: ["premium", "universal", "clean"],
      },
      {
        username: "vern.st",
        meaning: "Short, punchy European style name.",
        tags: ["european", "punchy", "modern"],
      },
      {
        username: "chic.io",
        meaning: "Effortless French cool with a modern suffix.",
        tags: ["french", "cool", "tech"],
      },
      {
        username: "vale.x",
        meaning: "Sophisticated landscape name with sleek style.",
        tags: ["sophisticated", "sleek", "landscape"],
      },
      {
        username: "noir.co",
        meaning: "French dark elegance in four punchy letters.",
        tags: ["french", "dark", "elegant"],
      },
      {
        username: "beau.st",
        meaning: "Handsome charm that needs no long explanations.",
        tags: ["charm", "french", "handsome"],
      },
      {
        username: "rive.io",
        meaning: "Riverbank cool with continental flair.",
        tags: ["continental", "river", "clean"],
      },
      {
        username: "lux.x",
        meaning: "Light, luxury, and prestige in three letters.",
        tags: ["lux", "luxury", "short"],
      },
      {
        username: "vie.co",
        meaning: "Life lived with Parisian romantic flair.",
        tags: ["vie", "life", "french"],
      },
      {
        username: "art.hq",
        meaning: "Headquarters of artistic vision.",
        tags: ["art", "studio", "hq"],
      },
      {
        username: "mode.st",
        meaning: "Fashion mode active around the clock.",
        tags: ["mode", "fashion", "style"],
      },
      {
        username: "chic.co",
        meaning: "Elegance that never tries too hard.",
        tags: ["chic", "clean", "minimal"],
      },
      {
        username: "noir.x",
        meaning: "Black cinematic mystery in four letters.",
        tags: ["noir", "black", "film"],
      },
      {
        username: "pur.raw",
        meaning: "Pure unadulterated aesthetic focus.",
        tags: ["pure", "raw", "clean"],
      },
      {
        username: "vibe.hq",
        meaning: "Center of immaculate sensory frequencies.",
        tags: ["vibe", "hq", "frequency"],
      },
      {
        username: "icon.st",
        meaning: "An enduring image that defines an era.",
        tags: ["icon", "era", "legend"],
      },
      {
        username: "muse.co",
        meaning: "The source of artistic inspiration.",
        tags: ["muse", "art", "inspiration"],
      },
      {
        username: "line.st",
        meaning: "Clean vector lines defining the silhouette.",
        tags: ["line", "vector", "design"],
      },
      {
        username: "form.co",
        meaning: "Sculptural form celebrated in architecture.",
        tags: ["form", "sculpture", "design"],
      },
      {
        username: "silk.st",
        meaning: "Smooth mulberry silk sliding over skin.",
        tags: ["silk", "smooth", "luxe"],
      },
      {
        username: "aura.co",
        meaning: "The invisible electromagnetic energy field.",
        tags: ["aura", "energy", "field"],
      },
      {
        username: "glow.st",
        meaning: "A warm inner light visible to all.",
        tags: ["glow", "light", "inner"],
      },
      {
        username: "luxe.co",
        meaning: "Exquisite quality without cheap shortcuts.",
        tags: ["luxe", "quality", "clean"],
      },
      {
        username: "fame.st",
        meaning: "Recognition earned through master craftsmanship.",
        tags: ["fame", "craft", "work"],
      },
      {
        username: "peak.st",
        meaning: "Standing atop the highest aesthetic summit.",
        tags: ["peak", "summit", "high"],
      },
      {
        username: "tone.co",
        meaning: "Subtle tonal gradients in neutral palettes.",
        tags: ["tone", "palette", "neutral"],
      },
      {
        username: "wave.st",
        meaning: "Riding the cultural crest across continents.",
        tags: ["wave", "crest", "culture"],
      },
      {
        username: "flow.co",
        meaning: "Effortless psychological immersion in work.",
        tags: ["flow", "immersion", "focus"],
      },
      {
        username: "rare.st",
        meaning: "One of one; impossible to replicate.",
        tags: ["rare", "unique", "oneofone"],
      },
      {
        username: "gold.co",
        meaning: "The standard against which metals are weighed.",
        tags: ["gold", "standard", "wealth"],
      },
      {
        username: "pure.co",
        meaning: "Free from toxic clutter and vanity.",
        tags: ["pure", "clean", "clarity"],
      },
      {
        username: "star.st",
        meaning: "A point of celestial light in dark space.",
        tags: ["star", "celestial", "point"],
      },
      {
        username: "gem.st",
        meaning: "Carved and polished under earth pressure.",
        tags: ["gem", "polished", "pressure"],
      },
      {
        username: "zinc.co",
        meaning: "Protective metal coating that resists decay.",
        tags: ["zinc", "metal", "decay"],
      },
      {
        username: "onyx.st",
        meaning: "Deep black banded chalcedony gemstone.",
        tags: ["onyx", "black", "gem"],
      },
      {
        username: "opal.co",
        meaning: "Flashing rainbow fires within milky stone.",
        tags: ["opal", "stone", "rainbow"],
      },
      {
        username: "ruby.st",
        meaning: "Deep red corundum of royal courts.",
        tags: ["ruby", "royal", "red"],
      },
      {
        username: "jade.co",
        meaning: "Green gemstone carved with ancient dragons.",
        tags: ["jade", "carving", "ancient"],
      },
      {
        username: "sage.st",
        meaning: "Wise elder living peacefully in clean woods.",
        tags: ["sage", "wise", "woods"],
      },
      {
        username: "dawn.co",
        meaning: "The fresh clean horizon of a new day.",
        tags: ["dawn", "morning", "fresh"],
      },
      {
        username: "dusk.st",
        meaning: "The romantic purple transition into night.",
        tags: ["dusk", "twilight", "purple"],
      },
      {
        username: "moon.co",
        meaning: "Governing ocean tides and dreamers.",
        tags: ["moon", "tides", "dreams"],
      },
      {
        username: "mars.st",
        meaning: "Red planet of fierce ambition and drive.",
        tags: ["mars", "drive", "ambition"],
      },
      {
        username: "neon.co",
        meaning: "Electric noble gas glowing in tube glass.",
        tags: ["neon", "electric", "glow"],
      },
      {
        username: "zero.st",
        meaning: "The origin point where all starts anew.",
        tags: ["zero", "origin", "reset"],
      },
      {
        username: "void.co",
        meaning: "Negative space where creativity breathes.",
        tags: ["void", "space", "breathe"],
      },
      {
        username: "core.st",
        meaning: "The central engine driving the whole ship.",
        tags: ["core", "engine", "center"],
      },
      {
        username: "node.co",
        meaning: "A crucial connection in the world web.",
        tags: ["node", "connect", "web"],
      },
      {
        username: "root.st",
        meaning: "Anchored in bedrock; immune to winds.",
        tags: ["root", "bedrock", "anchor"],
      },
      {
        username: "vogue.lux",
        meaning: "Runway fashion distilled into three letters.",
        tags: ["vogue", "lux", "short"],
      },
      {
        username: "chic.raw",
        meaning: "Effortless French styling in natural form.",
        tags: ["chic", "raw", "clean"],
      },
      {
        username: "moda.fit",
        meaning: "Italian fashion paired with athletic elegance.",
        tags: ["moda", "fit", "italian"],
      },
      {
        username: "luxe.zed",
        meaning: "The ultimate final boundary of luxury lifestyle.",
        tags: ["luxe", "zed", "boundary"],
      },
      {
        username: "silk.hq",
        meaning: "Headquarters for all things smooth and high status.",
        tags: ["silk", "hq", "status"],
      },
      {
        username: "vibe.lux",
        meaning: "Luxury energy that transforms room atmospheres.",
        tags: ["vibe", "lux", "energy"],
      },
      {
        username: "mode.raw",
        meaning: "Unedited high-fashion model off duty aesthetic.",
        tags: ["mode", "raw", "model"],
      },
      {
        username: "drip.zen",
        meaning: "Effortless styling achieved without overthinking.",
        tags: ["drip", "zen", "effortless"],
      },
      {
        username: "pure.vogue",
        meaning: "Uncontaminated high fashion perspective.",
        tags: ["pure", "vogue", "fashion"],
      },
      {
        username: "luxe.core",
        meaning: "The dense golden center of luxury taste.",
        tags: ["luxe", "core", "taste"],
      },
      {
        username: "chic.mode",
        meaning: "Operating constantly in stylish fashion mode.",
        tags: ["chic", "mode", "style"],
      },
      {
        username: "silk.void",
        meaning: "Smooth black silk disappearing into darkness.",
        tags: ["silk", "void", "black"],
      },
      {
        username: "moda.raw",
        meaning: "Raw unretouched Italian magazine beauty.",
        tags: ["moda", "raw", "beauty"],
      },
      {
        username: "vogue.zen",
        meaning: "High fashion aesthetic paired with calm meditation.",
        tags: ["vogue", "zen", "meditation"],
      },
      {
        username: "luxe.flow",
        meaning: "Luxury that moves smoothly like running water.",
        tags: ["luxe", "flow", "smooth"],
      },
      {
        username: "chic.axis",
        meaning: "The central axis around which stylish friends turn.",
        tags: ["chic", "axis", "pivot"],
      },
      {
        username: "drip.luxe",
        meaning: "High tier jewelry and designer apparel.",
        tags: ["drip", "luxe", "jewelry"],
      },
      {
        username: "silk.edge",
        meaning: "Smooth fabric with a dangerous razor sharp cut.",
        tags: ["silk", "edge", "sharp"],
      },
      {
        username: "mode.zen",
        meaning: "Peaceful calm state of mind in stylish apparel.",
        tags: ["mode", "zen", "calm"],
      },
      {
        username: "pure.chic",
        meaning: "Elegance that requires zero complicated accessories.",
        tags: ["pure", "chic", "clean"],
      },
      {
        username: "luxe.apex",
        meaning: "The very summit of high-end living.",
        tags: ["luxe", "apex", "summit"],
      },
      {
        username: "vogue.raw",
        meaning: "Unvarnished runway beauty caught backstage.",
        tags: ["vogue", "raw", "backstage"],
      },
      {
        username: "chic.glow",
        meaning: "Radiant complexion that needs no foundation.",
        tags: ["chic", "glow", "skin"],
      },
      {
        username: "silk.mode",
        meaning: "Treating every life interaction with smooth finesse.",
        tags: ["silk", "mode", "finesse"],
      },
      {
        username: "moda.luxe",
        meaning: "Italian luxury tailor precision.",
        tags: ["moda", "luxe", "tailor"],
      },
      {
        username: "drip.pure",
        meaning: "Pristine styling free from tacky logos.",
        tags: ["drip", "pure", "stealth wealth"],
      },
      {
        username: "luxe.drft",
        meaning: "Drifting between world capitals in first class.",
        tags: ["luxe", "drft", "travel"],
      },
      {
        username: "chic.core",
        meaning: "The foundational core of good design and manners.",
        tags: ["chic", "core", "manners"],
      },
      {
        username: "vogue.fit",
        meaning: "Fitted designer clothing tailored to perfection.",
        tags: ["vogue", "fit", "tailored"],
      },
      {
        username: "silk.zen",
        meaning: "Silken peace resting in quiet bedrooms.",
        tags: ["silk", "zen", "peace"],
      },
      {
        username: "mode.luxe",
        meaning: "Living in high luxury mode.",
        tags: ["mode", "luxe", "living"],
      },
      {
        username: "pure.drip",
        meaning: "Clean style without try-hard desperation.",
        tags: ["pure", "drip", "effortless"],
      },
      {
        username: "chic.apex",
        meaning: "The absolute height of feminine chic.",
        tags: ["chic", "apex", "height"],
      },
      {
        username: "luxe.raw.x",
        meaning: "The definitive short stylish luxury username.",
        tags: ["luxe", "raw", "definitive"],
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
  title: "300+ Stylish Instagram Usernames (2026) – VIP & Luxury",
  description:
    "Discover 300+ stylish Instagram usernames and luxury Instagram username style presets. Copy VIP font handles, high-fashion Parisian names & chic handles in 1 click.",
  canonical: "https://www.biosstyle.com/usernames/stylish-instagram-usernames",
  keywords: [
    "stylish instagram usernames",
    "stylish instagram usernames",
    "instagram username ideas",
    "best instagram handles 2026",
  ],
};

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "508+ Handles · Updated 2026",
    titlePrimary: "Stylish Instagram Usernames",
    titleSecondary: "VIP, Luxury & Fashion Handles",
    subheading:
      "Elevate your social status with 300+ stylish Instagram usernames. Discover luxury Parisian vibes, editorial fashion handles, and VIP font aesthetics.",
    stats: [
      { value: "508+", label: "Stylish Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "🎩",
      title: "Use Editorial & Atelier Terms",
      text: "Words like maison, atelier, haute, and couture give your handle instant high-fashion credibility.",
    },
    {
      icon: "👑",
      title: "Reserve Fancy Fonts for Display Name",
      text: "Use unicode fancy fonts in your Instagram Display Name and clean letters for your @username to ensure 100% searchability.",
    },
    {
      icon: "💼",
      title: "Incorporate Sleek Modern Suffixes",
      text: "Clean tech and design suffixes like .co, .mode, or .luxe elevate simple handles into luxury brands.",
    },
    {
      icon: "✨",
      title: "Prioritize Timeless Monochromatic Balance",
      text: "Avoid trendy slang that dates quickly; classic luxury words remain stylish for years.",
    },
  ],

  faqs: [
    {
      question: "How do I choose the best stylish instagram usernames?",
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
    title: "300+ Stylish Instagram Usernames (2026) – VIP & Luxury",
    paragraphs: [
      "An exquisite aesthetic demands a handle that exudes luxury, elegance, and creative distinction. Choosing curated stylish instagram usernames gives your profile the polished appeal of a high-fashion editorial magazine or luxury brand atelier.",
      "Discover the latest instagram username style trends featuring sleek punctuation, cursive aesthetic accents, and VIP stylish username for instagram presets ready for instant one-click copying.",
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
