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
    id: "desi-queen",
    label: "Desi Queen & Royal Rajputana",
    emoji: "👑",
    description:
      "Hukumat, Rajkumari, Maharani vibes, and royal Rajputana pride handles crafted for girls with unmatched regal attitude in Hindi.",
    usernames: [
      {
        username: "rajkumari_attitude",
        meaning: "Royal princess who commands respect with her regal demeanor.",
        tags: ["rajkumari", "royal", "attitude"],
      },
      {
        username: "desi_queen_hukumat",
        meaning: "Desi Queen whose orders and presence rule every heart.",
        tags: ["desi queen", "hukumat", "swag"],
      },
      {
        username: "shahi_shehzadi_x",
        meaning: "Royal noble daughter born to inherit luxury and power.",
        tags: ["shahi", "shehzadi", "royal"],
      },
      {
        username: "maharani_tevar",
        meaning: "Empress swagger that never bows down to anyone.",
        tags: ["maharani", "tevar", "queen"],
      },
      {
        username: "rajputana_sherni",
        meaning: "Courageous lioness carrying fearless warrior blood.",
        tags: ["rajputana", "sherni", "brave"],
      },
      {
        username: "hukumat_ki_rani",
        meaning: "Queen of sovereign authority and unmatched self-worth.",
        tags: ["hukumat", "rani", "boss"],
      },
      {
        username: "shahi_andaaz_girl",
        meaning: "Classy royal style that captivates every room.",
        tags: ["shahi", "andaaz", "classy"],
      },
      {
        username: "queen_of_swag_in",
        meaning: "Undisputed ruler of modern Desi street swagger.",
        tags: ["queen", "swag", "desi"],
      },
      {
        username: "rajputi_tevar_kudi",
        meaning: "Proud Rajputi heritage girl with uncompromising dignity.",
        tags: ["rajputi", "tevar", "kudi"],
      },
      {
        username: "nawabzadi_attitude",
        meaning: "Aristocratic charm paired with sharp royal pride.",
        tags: ["nawabzadi", "attitude", "aristocrat"],
      },
      {
        username: "begum_e_khaas",
        meaning: "A queen of special distinction and exclusive status.",
        tags: ["begum", "khaas", "exclusive"],
      },
      {
        username: "desi_shahi_girl",
        meaning: "Blending traditional Indian elegance with modern nobility.",
        tags: ["desi", "shahi", "elegance"],
      },
      {
        username: "royal_blood_chhori",
        meaning: "A fiery girl carrying ancestral royal pride in her veins.",
        tags: ["royal blood", "chhori", "pride"],
      },
      {
        username: "tevar_e_rajkumari",
        meaning: "Attitude reserved exclusively for royalty.",
        tags: ["tevar", "rajkumari", "unmatched"],
      },
      {
        username: "swag_wali_rani",
        meaning: "A queen whose signature swagger speaks louder than words.",
        tags: ["swag", "rani", "swagger"],
      },
      {
        username: "shahi_nazaakat_girl",
        meaning: "Royal delicacy backed by untouchable boundaries.",
        tags: ["shahi", "nazaakat", "boundaries"],
      },
      {
        username: "mahal_ki_malkin",
        meaning: "Owner of the palace — leading with grace and authority.",
        tags: ["mahal", "malkin", "leader"],
      },
      {
        username: "rajputana_pride_girl",
        meaning: "Rooted in honor, valor, and Rajputana heritage.",
        tags: ["rajputana", "pride", "honor"],
      },
      {
        username: "desi_hukumat_x",
        meaning: "Ruling her world with unyielding Desi attitude.",
        tags: ["desi", "hukumat", "power"],
      },
      {
        username: "badshahat_wali_queen",
        meaning: "Sovereign kingdom mindset — needs no validation.",
        tags: ["badshahat", "queen", "sovereign"],
      },
      {
        username: "shahi_tevar_queen",
        meaning: "Regal presence that instantly stops arguments.",
        tags: ["shahi tevar", "queen", "respect"],
      },
      {
        username: "rajputi_shaan_girl",
        meaning: "The living pride and honor of Rajput tradition.",
        tags: ["rajputi shaan", "pride", "culture"],
      },
      {
        username: "desi_rajkumari_noor",
        meaning: "Radiant royal light paired with fiery self-respect.",
        tags: ["rajkumari", "noor", "radiant"],
      },
      {
        username: "tevar_ki_maharani",
        meaning: "Crowned empress of razor-sharp attitude.",
        tags: ["tevar", "maharani", "sharp"],
      },
      {
        username: "shahi_khoon_chhori",
        meaning: "Pure royal lineage, zero patience for disrespect.",
        tags: ["shahi khoon", "chhori", "boundaries"],
      },
      {
        username: "begum_attitude_x",
        meaning: "High-class Begum energy that commands quiet obedience.",
        tags: ["begum", "attitude", "high class"],
      },
      {
        username: "hukumat_meri_chhori",
        meaning: "My life, my rules, my kingdom.",
        tags: ["hukumat", "my rules", "independent"],
      },
      {
        username: "rajputana_queen_in",
        meaning: "Fierce queen carrying the valor of history.",
        tags: ["rajputana", "queen", "heritage"],
      },
      {
        username: "shehzadi_e_tevar",
        meaning: "A princess defined by her untouchable standard of living.",
        tags: ["shehzadi", "tevar", "standards"],
      },
      {
        username: "desi_sultanat_girl",
        meaning: "Building her own sultanate through hard work and grace.",
        tags: ["sultanat", "builder", "desi"],
      },
      {
        username: "royal_nakhre_wali",
        meaning: "High standards that only true kings can match.",
        tags: ["royal nakhre", "standards", "swag"],
      },
      {
        username: "rajputi_sherni_swag",
        meaning: "Swagger that commands the respect of the entire forest.",
        tags: ["rajputi sherni", "swag", "fearless"],
      },
      {
        username: "shahi_dabdaba_girl",
        meaning: "Intimidating aura of authority and royal respect.",
        tags: ["dabdaba", "shahi", "authority"],
      },
      {
        username: "maharani_e_swag",
        meaning: "Empress of Desi aesthetic swagger.",
        tags: ["maharani", "swag", "desi"],
      },
      {
        username: "desi_queen_diaries",
        meaning: "Chronicling life at the top of the social ladder.",
        tags: ["desi queen", "diaries", "top"],
      },
      {
        username: "tevar_e_nawabzadi",
        meaning: "Aristocratic disdain for fake gossip.",
        tags: ["tevar", "nawabzadi", "authenticity"],
      },
      {
        username: "shahi_roab_chhori",
        meaning: "Incredible presence that turns heads effortlessly.",
        tags: ["shahi roab", "presence", "aura"],
      },
      {
        username: "rajkumari_ki_hukumat",
        meaning: "A princess who writes her own royal laws.",
        tags: ["rajkumari", "hukumat", "autonomy"],
      },
      {
        username: "begum_of_swag",
        meaning: "Sovereign lady of traditional and modern style.",
        tags: ["begum", "swag", "style"],
      },
      {
        username: "royal_desi_tevar",
        meaning: "Authentic Indian royal attitude, zero apologies.",
        tags: ["royal desi", "tevar", "bold"],
      },
      {
        username: "rajputana_chhori_swag",
        meaning: "Fearless daughter of historical warriors.",
        tags: ["rajputana", "chhori", "swag"],
      },
      {
        username: "shahi_nazaakat_tevar",
        meaning: "Delicate eyes, but an iron-willed mind.",
        tags: ["nazaakat", "tevar", "strong"],
      },
      {
        username: "hukumat_wali_queen",
        meaning: "She who rules the room with silence.",
        tags: ["hukumat", "queen", "command"],
      },
      {
        username: "desi_shehzadi_noor",
        meaning: "Luminescent beauty with fierce self-protection.",
        tags: ["shehzadi", "noor", "beauty"],
      },
      {
        username: "maharani_attitude_x",
        meaning: "Modern empress handle for confident creators.",
        tags: ["maharani", "attitude", "modern"],
      },
      {
        username: "rajputi_tevar_queen",
        meaning: "Honor-first attitude that never compromises.",
        tags: ["rajputi", "tevar", "honor"],
      },
      {
        username: "shahi_andaaz_rani",
        meaning: "Royal gait and effortless charisma.",
        tags: ["shahi andaaz", "rani", "charisma"],
      },
      {
        username: "nawabzadi_e_khaas",
        meaning: "An extraordinary aristocrat of top taste.",
        tags: ["nawabzadi", "khaas", "taste"],
      },
      {
        username: "desi_royal_swag_in",
        meaning: "Indian royal aesthetic for global digital feeds.",
        tags: ["desi royal", "swag", "aesthetic"],
      },
      {
        username: "badshahat_meri_hai",
        meaning: "Proclaiming sovereignty over her own destiny.",
        tags: ["badshahat", "destiny", "empowered"],
      },
      {
        username: "shahi_sherni_attitude",
        meaning: "A lioness adorned in royal jewels.",
        tags: ["shahi sherni", "attitude", "fierce"],
      },
      {
        username: "rajkumari_attitude_x",
        meaning: "Clean modern princess handle.",
        tags: ["rajkumari", "clean", "modern"],
      },
      {
        username: "tevar_wali_begum",
        meaning: "A begum known for keeping critics in line.",
        tags: ["tevar", "begum", "unbothered"],
      },
      {
        username: "desi_hukumat_rani",
        meaning: "Leading the family and community with pride.",
        tags: ["desi hukumat", "rani", "leader"],
      },
      {
        username: "royal_rajputi_shaan",
        meaning: "The glorious pride of ancestral courage.",
        tags: ["royal rajputi", "shaan", "courage"],
      },
      {
        username: "shahi_tevar_diaries",
        meaning: "Documenting royal life and fearless moments.",
        tags: ["shahi tevar", "diaries", "lifestyle"],
      },
      {
        username: "maharani_ki_duniya",
        meaning: "Her personal kingdom, built on her own terms.",
        tags: ["maharani", "duniya", "independence"],
      },
      {
        username: "shehzadi_with_attitude",
        meaning: "Princess looks with an untamable fighting spirit.",
        tags: ["shehzadi", "attitude", "spirit"],
      },
      {
        username: "desi_queen_tevar_in",
        meaning: "The ultimate Indian girl attitude handle.",
        tags: ["desi queen", "tevar", "signature"],
      },
      {
        username: "hukumat_e_rajkumari",
        meaning: "The royal decree of a modern sovereign lady.",
        tags: ["hukumat", "rajkumari", "power"],
      },
      {
        username: "shahi_rajkumari_noor",
        meaning: "Radiant princess blessed with noble heritage.",
        tags: ["shahi", "rajkumari", "noor"],
      },
      {
        username: "hukumat_ki_begum",
        meaning: "A wise begum whose orders govern the court.",
        tags: ["hukumat", "begum", "wisdom"],
      },
      {
        username: "maharani_e_hindustan",
        meaning: "Empress carrying the proud heart of India.",
        tags: ["maharani", "hindustan", "india"],
      },
      {
        username: "rajputana_tevar_chhori",
        meaning: "Rajput girl whose valor shines in everyday life.",
        tags: ["rajputana", "tevar", "chhori"],
      },
      {
        username: "shahi_nazaakat_queen",
        meaning: "Regal delicate beauty accompanied by iron resolve.",
        tags: ["nazaakat", "queen", "resolve"],
      },
      {
        username: "desi_queen_tevar_x",
        meaning: "Indian girl attitude handle for social media.",
        tags: ["desi queen", "tevar", "attitude"],
      },
      {
        username: "nawabzadi_ki_duniya",
        meaning: "The exclusive realm of an aristocratic girl.",
        tags: ["nawabzadi", "duniya", "realm"],
      },
      {
        username: "royal_rajputi_sherni",
        meaning: "Lioness from Rajput lineage with royal roar.",
        tags: ["rajputi", "sherni", "lioness"],
      },
      {
        username: "shahi_dabdaba_queen",
        meaning: "Commanding respect through quiet royal dignity.",
        tags: ["dabdaba", "queen", "respect"],
      },
      {
        username: "begum_of_attitude",
        meaning: "A queen whose attitude is polished like diamonds.",
        tags: ["begum", "attitude", "diamonds"],
      },
      {
        username: "hukumat_meri_chhori_in",
        meaning: "Indian girl living on her own terms and rules.",
        tags: ["hukumat", "chhori", "rules"],
      },
      {
        username: "rajkumari_e_khaas",
        meaning: "An extraordinary princess of rare virtues.",
        tags: ["rajkumari", "khaas", "virtue"],
      },
      {
        username: "desi_maharani_swag",
        meaning: "Desi empress walking with unmatched swagger.",
        tags: ["desi", "maharani", "swag"],
      },
      {
        username: "shahi_shehzadi_tevar",
        meaning: "Princess swagger that dismisses petty jealousy.",
        tags: ["shehzadi", "tevar", "poise"],
      },
      {
        username: "rajputana_pride_kudi",
        meaning: "Pride of the warrior clan in modern society.",
        tags: ["rajputana", "pride", "kudi"],
      },
      {
        username: "hukumat_wali_shehzadi",
        meaning: "A princess whose words hold sovereign weight.",
        tags: ["hukumat", "shehzadi", "weight"],
      },
      {
        username: "shahi_libaas_queen",
        meaning: "Draped in royal fabrics and royal thoughts.",
        tags: ["libaas", "queen", "royal"],
      },
      {
        username: "nawabzadi_e_tevar",
        meaning: "Aristocratic tevar that shines in any gathering.",
        tags: ["nawabzadi", "tevar", "gathering"],
      },
      {
        username: "royal_desi_queen_in",
        meaning: "Traditional Indian royal girl with global appeal.",
        tags: ["royal desi", "queen", "global"],
      },
      {
        username: "maharani_ki_shaan",
        meaning: "The glorious majesty of a true sovereign woman.",
        tags: ["maharani", "shaan", "majesty"],
      },
      {
        username: "shahi_andaaz_chhori",
        meaning: "Royal gait and effortless brown girl beauty.",
        tags: ["shahi andaaz", "chhori", "beauty"],
      },
      {
        username: "rajputi_tevar_sherni",
        meaning: "Fierce lioness upholding Rajputi tevar.",
        tags: ["rajputi", "tevar", "sherni"],
      },
      {
        username: "begum_e_shaan",
        meaning: "Dignity and honor that cannot be negotiated.",
        tags: ["begum", "shaan", "honor"],
      },
      {
        username: "hukumat_e_desi_queen",
        meaning: "The official sovereign decree of Desi Queen.",
        tags: ["hukumat", "desi queen", "decree"],
      },
      {
        username: "rajkumari_official_x",
        meaning: "The official handle for a true modern princess.",
        tags: ["rajkumari", "official", "princess"],
      },
    ],
  },
  {
    id: "badmash-tevar",
    label: "Badmash Chhori & Savage Tevar",
    emoji: "💥",
    description:
      "Dabangg, Bindass, Teekhi Mirchi swag, and savage attitude handles for girls who don't tolerate drama or foolishness.",
    usernames: [
      {
        username: "badmash_chhori_99",
        meaning: "Mischievous and daring girl who plays by her own rules.",
        tags: ["badmash", "chhori", "daring"],
      },
      {
        username: "dabangg_kudi_attitude",
        meaning: "Fearless Punjabi girl ready to handle any challenge.",
        tags: ["dabangg", "kudi", "attitude"],
      },
      {
        username: "bindass_tevar_girl",
        meaning: "Carefree and confident with untouchable swagger.",
        tags: ["bindass", "tevar", "carefree"],
      },
      {
        username: "teekhi_mirchi_queen",
        meaning: "Small, sweet, but burn you if you cross her.",
        tags: ["teekhi mirchi", "savage", "feisty"],
      },
      {
        username: "khatarnak_attitude_wali",
        meaning: "Possessing a dangerous aura that warns haters away.",
        tags: ["khatarnak", "attitude", "fierce"],
      },
      {
        username: "apni_marzi_ki_malik",
        meaning: "Absolute mistress of her own choices and lifestyle.",
        tags: ["apni marzi", "independent", "boss"],
      },
      {
        username: "chhoti_si_dabangg",
        meaning: "Small in height, but colossal in courage and swag.",
        tags: ["chhoti", "dabangg", "cute bold"],
      },
      {
        username: "savage_desi_chhori",
        meaning: "Sharp comebacks delivered with classic Desi flair.",
        tags: ["savage", "desi chhori", "comeback"],
      },
      {
        username: "aukaat_se_bahar",
        meaning: "Out of reach for cheap opinions and fake friends.",
        tags: ["aukaat", "standards", "unreachable"],
      },
      {
        username: "tevar_apne_dam_par",
        meaning: "Swagger earned through personal merit, not handouts.",
        tags: ["tevar", "apne dam par", "self-made"],
      },
      {
        username: "bindass_chhori_x",
        meaning: "Modern, liberated girl living life with pure joy.",
        tags: ["bindass", "chhori", "modern"],
      },
      {
        username: "beparwah_queen",
        meaning: "Completely unbothered by small minds and jealousy.",
        tags: ["beparwah", "queen", "unbothered"],
      },
      {
        username: "attitude_wali_chhori",
        meaning: "Direct statement of authentic feminine swagger.",
        tags: ["attitude", "chhori", "bold"],
      },
      {
        username: "teekha_swag_girl",
        meaning: "Spicy, bold personality that leaves an impression.",
        tags: ["teekha", "swag", "girl"],
      },
      {
        username: "sidhi_saadi_par_danger",
        meaning: "Looks simple, but can outwit anyone in seconds.",
        tags: ["sidhi saadi", "danger", "sharp"],
      },
      {
        username: "bawal_chhori_here",
        meaning: "Creating an exciting sensation wherever she arrives.",
        tags: ["bawal", "chhori", "sensation"],
      },
      {
        username: "desi_patakha_swag",
        meaning: "Explosive energy and celebratory confidence.",
        tags: ["desi patakha", "swag", "fire"],
      },
      {
        username: "badmash_dil_wali",
        meaning: "Mischievous heart that beats to its own rhythm.",
        tags: ["badmash dil", "heart", "playful"],
      },
      {
        username: "nakhre_unlimited_girl",
        meaning: "Countless high standards that will never decrease.",
        tags: ["nakhre", "unlimited", "high standard"],
      },
      {
        username: "shor_nahi_shanti_wali",
        meaning: "Quiet personality whose silence speaks volumes.",
        tags: ["shanti", "quiet strength", "powerful"],
      },
      {
        username: "dabangg_chhori_swag",
        meaning: "Fearless stance against unfair treatment.",
        tags: ["dabangg", "chhori", "justice"],
      },
      {
        username: "tevar_high_voltage",
        meaning: "Electrifying personality that shocks quiet crowds.",
        tags: ["tevar", "high voltage", "energy"],
      },
      {
        username: "badmash_queen_in",
        meaning: "Crowned leader of bold and fearless girls.",
        tags: ["badmash", "queen", "bold"],
      },
      {
        username: "teekhi_chhori_attitude",
        meaning: "Sharp mind, quick tongue, zero apologies.",
        tags: ["teekhi", "chhori", "sharp"],
      },
      {
        username: "apna_andaaz_apni_life",
        meaning: "Original lifestyle created without copying others.",
        tags: ["apna andaaz", "original", "life"],
      },
      {
        username: "bindass_kudi_diaries",
        meaning: "Daily chronicle of bold decisions and big smiles.",
        tags: ["bindass kudi", "diaries", "lifestyle"],
      },
      {
        username: "khatarnak_tevar_girl",
        meaning: "An attitude that commands immediate caution.",
        tags: ["khatarnak", "tevar", "caution"],
      },
      {
        username: "bawal_machane_wali",
        meaning: "Making waves and shaking up boring spaces.",
        tags: ["bawal", "waves", "energy"],
      },
      {
        username: "savage_badmash_chhori",
        meaning: "A girl whose sharp wits defeat every bully.",
        tags: ["savage", "badmash", "wits"],
      },
      {
        username: "apni_hukumat_apna_raj",
        meaning: "Self-governed life with complete agency.",
        tags: ["apni hukumat", "raj", "agency"],
      },
      {
        username: "tevar_wali_patakha",
        meaning: "Fiery and dazzling in both looks and mindset.",
        tags: ["patakha", "tevar", "dazzling"],
      },
      {
        username: "dabangg_girl_attitude",
        meaning: "Standing tall when others run away.",
        tags: ["dabangg girl", "attitude", "bravery"],
      },
      {
        username: "chhoti_par_khatarnak",
        meaning: "Never underestimate a girl with determination.",
        tags: ["chhoti", "khatarnak", "determined"],
      },
      {
        username: "badmash_babe_desi",
        meaning: "Modern desi girl owning her feisty nature.",
        tags: ["badmash babe", "desi", "trendy"],
      },
      {
        username: "bindass_attitude_queen",
        meaning: "Living life on 100% volume without regrets.",
        tags: ["bindass", "attitude", "no regrets"],
      },
      {
        username: "aukaat_check_kudi",
        meaning: "Reminding arrogant people of their true place.",
        tags: ["aukaat check", "reality", "savage"],
      },
      {
        username: "teekha_attitude_chhori",
        meaning: "Bold, peppery mindset that resists assimilation.",
        tags: ["teekha", "attitude", "unique"],
      },
      {
        username: "beparwah_tevar_x",
        meaning: "Free from the worries of haters.",
        tags: ["beparwah", "tevar", "free"],
      },
      {
        username: "desi_dabangg_rani",
        meaning: "Queen of bravery and grassroots power.",
        tags: ["desi dabangg", "rani", "power"],
      },
      {
        username: "tevar_se_bhari_kudi",
        meaning: "Overflowing with confidence and charisma.",
        tags: ["tevar", "kudi", "charisma"],
      },
      {
        username: "badmash_sherni_swag",
        meaning: "Mischievous lioness hunting her own dreams.",
        tags: ["badmash sherni", "dreams", "swag"],
      },
      {
        username: "sidhi_baat_no_bakwas",
        meaning: "Direct honesty without useless time wasting.",
        tags: ["sidhi baat", "honest", "direct"],
      },
      {
        username: "bawal_attitude_girl",
        meaning: "Sensational presence that sparks admiration.",
        tags: ["bawal", "attitude", "admiration"],
      },
      {
        username: "teekhi_mirchi_swag",
        meaning: "Tiny kick that awakens sleeping audiences.",
        tags: ["teekhi mirchi", "swag", "feisty"],
      },
      {
        username: "bindass_sherni_in",
        meaning: "Lioness roaming free without a care in the world.",
        tags: ["bindass sherni", "freedom", "fearless"],
      },
      {
        username: "khatarnak_chhori_attitude",
        meaning: "Mess with her and find out the hard way.",
        tags: ["khatarnak", "chhori", "warning"],
      },
      {
        username: "nakhre_high_class",
        meaning: "Standards so elevated they require binoculars.",
        tags: ["nakhre", "high class", "elite"],
      },
      {
        username: "apna_time_khud_laungi",
        meaning: "Not waiting for luck; building her own success.",
        tags: ["apna time", "success", "grind"],
      },
      {
        username: "dabangg_tevar_wali",
        meaning: "Walking through life with lionhearted stride.",
        tags: ["dabangg tevar", "stride", "courage"],
      },
      {
        username: "badmash_kudi_attitude",
        meaning: "Authentic badmash girl attitude in Hindi.",
        tags: ["badmash kudi", "attitude", "hindi"],
      },
      {
        username: "tevar_aur_swag_dono",
        meaning: "Double threat: lethal attitude and impeccable style.",
        tags: ["tevar", "swag", "style"],
      },
      {
        username: "bawal_chhori_attitude",
        meaning: "The ultimate explosive swagger identity.",
        tags: ["bawal", "attitude", "top"],
      },
      {
        username: "bindass_tevar_queen",
        meaning: "Queen of staying carefree and sovereign.",
        tags: ["bindass tevar", "queen", "peace"],
      },
      {
        username: "teekhi_patakha_girl",
        meaning: "Spicy firecracker that brightens every festival.",
        tags: ["teekhi patakha", "festival", "energy"],
      },
      {
        username: "dabangg_attitude_x",
        meaning: "Clean, punchy modern dabangg username.",
        tags: ["dabangg", "attitude", "punchy"],
      },
      {
        username: "apni_duniya_ki_queen",
        meaning: "Ruler of her personal universe.",
        tags: ["apni duniya", "queen", "universe"],
      },
      {
        username: "badmash_tevar_diaries",
        meaning: "Writing her story with bold strokes of courage.",
        tags: ["badmash tevar", "story", "courage"],
      },
      {
        username: "khatarnak_swag_wali",
        meaning: "Attitude that stops people in their tracks.",
        tags: ["khatarnak swag", "stopping", "bold"],
      },
      {
        username: "savage_tevar_kudi",
        meaning: "A Punjabi girl with razor sharp wit.",
        tags: ["savage tevar", "punjabi", "wit"],
      },
      {
        username: "bawal_sherni_swag",
        meaning: "The ultimate savage badmash handle.",
        tags: ["bawal sherni", "swag", "power"],
      },
      {
        username: "badmash_kudi_tevar",
        meaning: "Mischievous girl carrying sharp boundaries.",
        tags: ["badmash", "kudi", "tevar"],
      },
      {
        username: "dabangg_chhori_99",
        meaning: "Fearless girl ready to fight for what is right.",
        tags: ["dabangg", "chhori", "justice"],
      },
      {
        username: "teekhi_mirchi_attitude",
        meaning: "Fiery attitude that spices up quiet feeds.",
        tags: ["teekhi mirchi", "attitude", "spicy"],
      },
      {
        username: "bindass_queen_desi",
        meaning: "Carefree Indian queen living without apologies.",
        tags: ["bindass", "queen", "desi"],
      },
      {
        username: "khatarnak_tevar_kudi",
        meaning: "A girl whose sharp wits defeat every foolish troll.",
        tags: ["khatarnak", "tevar", "wits"],
      },
      {
        username: "apni_marzi_wali_queen",
        meaning: "Ruler of her choices, captain of her soul.",
        tags: ["apni marzi", "queen", "sovereign"],
      },
      {
        username: "bawal_chhori_swag",
        meaning: "Explosive charisma that attracts good people.",
        tags: ["bawal", "chhori", "swag"],
      },
      {
        username: "savage_desi_patakha",
        meaning: "Sensational firecracker girl celebrating victory.",
        tags: ["savage", "patakha", "victory"],
      },
      {
        username: "aukaat_check_queen",
        meaning: "Reminding fake friends of their true boundaries.",
        tags: ["aukaat", "check", "reality"],
      },
      {
        username: "tevar_apne_dum_par_x",
        meaning: "Swagger earned with personal honest work.",
        tags: ["tevar", "apne dum par", "honest"],
      },
      {
        username: "beparwah_sherni",
        meaning: "Lioness who ignores the barking of tiny dogs.",
        tags: ["beparwah", "sherni", "lioness"],
      },
      {
        username: "teekha_swag_wali",
        meaning: "A girl with peppery comebacks and stylish smiles.",
        tags: ["teekha", "swag", "smiles"],
      },
      {
        username: "chhoti_par_bawal",
        meaning: "Short in height, colossal in impact and charisma.",
        tags: ["chhoti", "bawal", "impact"],
      },
      {
        username: "badmash_dil_ki_rani",
        meaning: "Playful heart that loves genuine souls deeply.",
        tags: ["badmash dil", "rani", "heart"],
      },
      {
        username: "nakhre_high_standards_x",
        meaning: "Standards that protect your emotional energy.",
        tags: ["nakhre", "standards", "energy"],
      },
      {
        username: "sidhi_saadi_par_kadak",
        meaning: "Appears simple, but carries steel convictions.",
        tags: ["sidhi saadi", "kadak", "steel"],
      },
      {
        username: "dabangg_attitude_kudi",
        meaning: "Courageous girl whose honesty stops lies.",
        tags: ["dabangg", "attitude", "honesty"],
      },
      {
        username: "tevar_high_voltage_in",
        meaning: "Electrifying personality that shocks the boring.",
        tags: ["high voltage", "tevar", "energy"],
      },
      {
        username: "badmash_babe_swag",
        meaning: "Trendy Indian girl owning her feisty attitude.",
        tags: ["badmash babe", "feisty", "trendy"],
      },
      {
        username: "bindass_chhori_diaries",
        meaning: "Documenting adventurous carefree girl lifestyle.",
        tags: ["bindass", "diaries", "lifestyle"],
      },
      {
        username: "khatarnak_attitude_chhori",
        meaning: "Dangerous swagger that protects personal peace.",
        tags: ["khatarnak", "peace", "protection"],
      },
      {
        username: "bawal_machane_wali_in",
        meaning: "Creating waves of positivity and boldness.",
        tags: ["bawal", "waves", "boldness"],
      },
      {
        username: "savage_tevar_wali",
        meaning: "Sharp tongue, soft heart, solid character.",
        tags: ["savage", "tevar", "character"],
      },
      {
        username: "apni_hukumat_wali",
        meaning: "Sovereign governor of her life and schedule.",
        tags: ["hukumat", "schedule", "control"],
      },
      {
        username: "tevar_wali_sherni_in",
        meaning: "The ultimate savage badmash chhori handle.",
        tags: ["tevar", "sherni", "ultimate"],
      },
    ],
  },
  {
    id: "nawabzadi-shahi",
    label: "Nawabzadi & Shahi Noor",
    emoji: "🧕",
    description:
      "Nawabzadi, Begum, Shahi Noor, and Urdu-Hindi aristocratic handles for girls with graceful etiquette and elite self-respect.",
    usernames: [
      {
        username: "shahi_nawabzadi",
        meaning: "Noble daughter of an aristocratic household.",
        tags: ["shahi", "nawabzadi", "noble"],
      },
      {
        username: "noor_e_begum",
        meaning: "Radiance and celestial light of an honored lady.",
        tags: ["noor", "begum", "radiance"],
      },
      {
        username: "nazakat_aur_tevar",
        meaning: "The golden balance of delicate poise and sharp pride.",
        tags: ["nazakat", "tevar", "balance"],
      },
      {
        username: "shahi_khanum_x",
        meaning: "High-ranking lady of royal lineage and prestige.",
        tags: ["shahi", "khanum", "prestige"],
      },
      {
        username: "khamosh_shahi_queen",
        meaning: "A quiet queen whose grace speaks louder than shouts.",
        tags: ["khamosh", "shahi", "grace"],
      },
      {
        username: "ruab_e_nawabzadi",
        meaning: "Awe-inspiring presence of aristocratic authority.",
        tags: ["ruab", "nawabzadi", "authority"],
      },
      {
        username: "nawabon_ki_ladli",
        meaning: "Cherished daughter of a noble royal dynasty.",
        tags: ["nawab", "ladli", "cherished"],
      },
      {
        username: "zulf_aur_attitude",
        meaning: "Cascading dark tresses paired with uncompromising boundaries.",
        tags: ["zulf", "attitude", "poetic"],
      },
      {
        username: "hawa_e_begum",
        meaning: "Breeze of royal grace that perfumes every room.",
        tags: ["hawa", "begum", "gentle"],
      },
      {
        username: "tevar_e_nawab",
        meaning: "Regal pride inherited from generational aristocracy.",
        tags: ["tevar", "nawab", "lineage"],
      },
      {
        username: "shehzadi_e_dil",
        meaning: "Princess who holds the affection of all good souls.",
        tags: ["shehzadi", "dil", "pure"],
      },
      {
        username: "adab_aur_attitude",
        meaning: "Trained in royal etiquette, but deadly with self-respect.",
        tags: ["adab", "attitude", "etiquette"],
      },
      {
        username: "shahi_andaaz_wali",
        meaning: "Walking with the measured elegance of historical queens.",
        tags: ["shahi andaaz", "elegance", "history"],
      },
      {
        username: "royal_nawab_kudi",
        meaning: "A modern Desi girl carrying timeless aristocratic honor.",
        tags: ["royal nawab", "kudi", "honor"],
      },
      {
        username: "khushboo_e_noor",
        meaning: "The fragrance of celestial purity and dignity.",
        tags: ["khushboo", "noor", "pure"],
      },
      {
        username: "hukumat_e_begum",
        meaning: "The wise, sovereign rule of an educated lady.",
        tags: ["hukumat", "begum", "wisdom"],
      },
      {
        username: "chandni_shahi_girl",
        meaning: "Moonlight streaming into marble palace courtyards.",
        tags: ["chandni", "shahi", "moonlight"],
      },
      {
        username: "parwaz_e_nawabzadi",
        meaning: "The high, ambitious flight of an aristocratic soul.",
        tags: ["parwaz", "flight", "ambition"],
      },
      {
        username: "nawabzadi_attitude_x",
        meaning: "Clean modern handle celebrating royal poise.",
        tags: ["nawabzadi", "modern", "poise"],
      },
      {
        username: "pakeezah_aur_kadak",
        meaning: "Pure of heart, but ironclad in self-defense.",
        tags: ["pakeezah", "kadak", "pure iron"],
      },
      {
        username: "shahi_dastoor_girl",
        meaning: "Follows the royal code of honor and truth.",
        tags: ["shahi dastoor", "code", "truth"],
      },
      {
        username: "noor_e_shahi_queen",
        meaning: "Radiance worthy of crowning upon an empress.",
        tags: ["noor", "shahi", "queen"],
      },
      {
        username: "tevar_e_begum_in",
        meaning: "Unshakable poise that dismisses idle gossip.",
        tags: ["tevar", "begum", "poise"],
      },
      {
        username: "nawabzadi_ki_shaan",
        meaning: "The supreme pride of ancestral heritage.",
        tags: ["nawabzadi", "shaan", "heritage"],
      },
      {
        username: "shahi_libaas_attitude",
        meaning: "Dressed in silk and draped in impenetrable self-worth.",
        tags: ["libaas", "silk", "self-worth"],
      },
      {
        username: "adab_wali_sherni",
        meaning: "Polite with greetings, fierce in defending her honor.",
        tags: ["adab", "sherni", "fierce"],
      },
      {
        username: "chand_ki_shehzadi",
        meaning: "Princess of the silver crescent moon.",
        tags: ["chand", "shehzadi", "crescent"],
      },
      {
        username: "ruab_e_shahi_chhori",
        meaning: "A presence so commanding you immediately stand straight.",
        tags: ["ruab", "shahi", "command"],
      },
      {
        username: "nawabzadi_swag_diaries",
        meaning: "Writing stories of grace, jewelry, and intellect.",
        tags: ["nawabzadi", "swag", "intellect"],
      },
      {
        username: "nazakat_wali_queen",
        meaning: "Grace so refined it turns everyday tasks into art.",
        tags: ["nazakat", "queen", "art"],
      },
      {
        username: "hukumat_e_noor",
        meaning: "Ruling hearts through kindness backed by authority.",
        tags: ["hukumat", "noor", "kindness"],
      },
      {
        username: "shahi_khandan_girl",
        meaning: "Carrying the reputable values of a great family.",
        tags: ["khandan", "values", "reputation"],
      },
      {
        username: "shehzadi_e_khaas",
        meaning: "A princess chosen for extraordinary greatness.",
        tags: ["shehzadi", "khaas", "greatness"],
      },
      {
        username: "begum_e_tevar_x",
        meaning: "Contemporary handle for graceful, proud women.",
        tags: ["begum", "tevar", "modern"],
      },
      {
        username: "shahi_mehal_rani",
        meaning: "The living heart and soul of the royal estate.",
        tags: ["shahi mehal", "rani", "heart"],
      },
      {
        username: "noor_aur_nakhre",
        meaning: "Divine beauty accompanied by impossibly high standards.",
        tags: ["noor", "nakhre", "divine"],
      },
      {
        username: "nawabzadi_attitude_hub",
        meaning: "The ultimate space for regal, polite attitude.",
        tags: ["nawabzadi", "attitude", "regal"],
      },
      {
        username: "adab_aur_shaan",
        meaning: "Manners that reflect generational distinction.",
        tags: ["adab", "shaan", "manners"],
      },
      {
        username: "shahi_paakeezgi_girl",
        meaning: "Purity of intention, speech, and moral fiber.",
        tags: ["paakeezgi", "purity", "morals"],
      },
      {
        username: "shehzadi_noor_e_jahan",
        meaning: "Light of the world, adorned in golden attitude.",
        tags: ["noor e jahan", "shehzadi", "light"],
      },
      {
        username: "tevar_e_khanum",
        meaning: "Aristocratic dignity that never engages with petty drama.",
        tags: ["tevar", "khanum", "dignity"],
      },
      {
        username: "nawabzadi_e_swag",
        meaning: "Regal swagger that trends effortlessly.",
        tags: ["nawabzadi", "swag", "trending"],
      },
      {
        username: "ruab_wali_begum",
        meaning: "Her entrance commands immediate respectful hush.",
        tags: ["ruab", "begum", "respect"],
      },
      {
        username: "shahi_andaaz_queen",
        meaning: "Queen whose subtle gestures define high fashion.",
        tags: ["shahi andaaz", "queen", "fashion"],
      },
      {
        username: "parwaz_e_noor",
        meaning: "Soaring above jealousy with angelic wings.",
        tags: ["parwaz", "noor", "elevated"],
      },
      {
        username: "adab_se_khatarnak",
        meaning: "Polite on the surface, devastating when provoked.",
        tags: ["adab", "khatarnak", "subtle"],
      },
      {
        username: "chandni_nawabzadi",
        meaning: "Silver moonlight bathing historic marble arches.",
        tags: ["chandni", "nawabzadi", "marble"],
      },
      {
        username: "shehzadi_ki_shaan",
        meaning: "The crown jewel of a proud royal dynasty.",
        tags: ["shehzadi", "shaan", "crown jewel"],
      },
      {
        username: "begum_e_hukumat_in",
        meaning: "Ruling with quiet intellect and iron conviction.",
        tags: ["begum", "hukumat", "intellect"],
      },
      {
        username: "nawabzadi_roab_girl",
        meaning: "Prestige that shines without expensive jewelry.",
        tags: ["nawabzadi", "roab", "prestige"],
      },
      {
        username: "shahi_tevar_noor",
        meaning: "Luminous glow matching a sovereign mind.",
        tags: ["shahi tevar", "noor", "sovereign"],
      },
      {
        username: "nazakat_aur_swag",
        meaning: "Traditional Indian delicacy married to modern swagger.",
        tags: ["nazakat", "swag", "fusion"],
      },
      {
        username: "hukumat_e_shehzadi",
        meaning: "The decree of the rising young queen.",
        tags: ["hukumat", "shehzadi", "rising"],
      },
      {
        username: "noor_e_khandan",
        meaning: "The pride and radiant light of her lineage.",
        tags: ["noor", "khandan", "lineage"],
      },
      {
        username: "adab_wali_queen_x",
        meaning: "Manners are non-negotiable; standards are supreme.",
        tags: ["adab", "queen", "standards"],
      },
      {
        username: "shahi_begum_diaries",
        meaning: "Journal entries of a modern aristocratic woman.",
        tags: ["shahi begum", "diaries", "journal"],
      },
      {
        username: "tevar_e_nawabzadi_in",
        meaning: "Signature Indian aristocratic attitude handle.",
        tags: ["tevar", "nawabzadi", "india"],
      },
      {
        username: "shehzadi_noor_swag",
        meaning: "Grace and swagger walking hand in hand.",
        tags: ["shehzadi", "noor", "swag"],
      },
      {
        username: "ruab_e_noor_queen",
        meaning: "Awe-inspiring radiance commanding deep reverence.",
        tags: ["ruab", "noor", "reverence"],
      },
      {
        username: "nawabzadi_official_x",
        meaning: "The definitive Nawabzadi attitude handle.",
        tags: ["nawabzadi", "official", "regal"],
      },
      {
        username: "shahi_begum_noor",
        meaning: "Radiant royal lady carrying ancestral poise.",
        tags: ["shahi", "begum", "noor"],
      },
      {
        username: "nawabzadi_ki_adaab",
        meaning: "Manners so refined they elevate every salon.",
        tags: ["nawabzadi", "adaab", "manners"],
      },
      {
        username: "nazakat_aur_shaan",
        meaning: "Delicate feminine beauty paired with grand pride.",
        tags: ["nazakat", "shaan", "pride"],
      },
      {
        username: "shahi_khanum_noor",
        meaning: "Light of an aristocratic household.",
        tags: ["khanum", "noor", "aristocrat"],
      },
      {
        username: "khamosh_nawabzadi",
        meaning: "Silent noble lady whose presence commands awe.",
        tags: ["khamosh", "nawabzadi", "awe"],
      },
      {
        username: "ruab_e_shahi_queen",
        meaning: "Awe-inspiring authority that needs no shouting.",
        tags: ["ruab", "shahi", "authority"],
      },
      {
        username: "nawabon_ki_shehzadi",
        meaning: "Royal daughter of a historic noble court.",
        tags: ["nawab", "shehzadi", "court"],
      },
      {
        username: "zulf_e_begum",
        meaning: "Dark cascading hair like midnight clouds.",
        tags: ["zulf", "begum", "poetry"],
      },
      {
        username: "hawa_e_nawabzadi",
        meaning: "Gentle breeze bringing the scent of royal rose ittar.",
        tags: ["hawa", "nawabzadi", "ittar"],
      },
      {
        username: "tevar_e_shahi_khanum",
        meaning: "Dignified boundaries that keep gossip away.",
        tags: ["tevar", "khanum", "dignity"],
      },
      {
        username: "shehzadi_e_nazakat",
        meaning: "Princess defined by her graceful walk and speech.",
        tags: ["shehzadi", "nazakat", "grace"],
      },
      {
        username: "adab_aur_tevar_dono",
        meaning: "Polite greeting in public, iron will in decisions.",
        tags: ["adab", "tevar", "iron will"],
      },
      {
        username: "shahi_andaaz_begum",
        meaning: "Walking like the empresses of historical India.",
        tags: ["shahi andaaz", "begum", "history"],
      },
      {
        username: "royal_nawabzadi_x",
        meaning: "Modern aristocratic girl with timeless values.",
        tags: ["royal", "nawabzadi", "values"],
      },
      {
        username: "khushboo_e_begum",
        meaning: "The pure fragrance of an honored matriarch.",
        tags: ["khushboo", "begum", "fragrance"],
      },
      {
        username: "hukumat_e_nawabzadi",
        meaning: "Wise decree issued with kindness and strength.",
        tags: ["hukumat", "nawabzadi", "kindness"],
      },
      {
        username: "chandni_shahi_noor",
        meaning: "Moonlight reflecting off marble palace arches.",
        tags: ["chandni", "noor", "marble"],
      },
      {
        username: "parwaz_e_shehzadi",
        meaning: "High ambitious flight towards educational glory.",
        tags: ["parwaz", "shehzadi", "ambition"],
      },
      {
        username: "pakeezah_nawabzadi",
        meaning: "Purity of intention, speech, and moral fiber.",
        tags: ["pakeezah", "nawabzadi", "morals"],
      },
      {
        username: "shahi_dastoor_begum",
        meaning: "Honoring the noble customs of hospitality and truth.",
        tags: ["shahi dastoor", "truth", "hospitality"],
      },
      {
        username: "noor_e_shahi_adaab",
        meaning: "Radiance that flows from impeccable etiquette.",
        tags: ["noor", "adaab", "etiquette"],
      },
      {
        username: "tevar_e_begum_khaas",
        meaning: "Special status reserved for a woman of substance.",
        tags: ["tevar", "begum", "substance"],
      },
      {
        username: "nawabzadi_ki_tevar",
        meaning: "Uncompromising self-respect of royal lineage.",
        tags: ["nawabzadi", "tevar", "lineage"],
      },
      {
        username: "shahi_mehal_shehzadi",
        meaning: "The heart and soul of the ancestral residence.",
        tags: ["mehal", "shehzadi", "palace"],
      },
      {
        username: "adab_wali_nawabzadi",
        meaning: "The definitive Nawabzadi etiquette handle.",
        tags: ["adab", "nawabzadi", "definitive"],
      },
    ],
  },
  {
    id: "cute-par-kadak",
    label: "Cute Par Kadak (Dangerous Mind)",
    emoji: "🎀",
    description:
      "Masoom face, sharp tongue, dangerous mind handles for girls who look sweet like Barbie but strike back like a thunderbolt.",
    usernames: [
      {
        username: "masoom_face_kadak_mind",
        meaning: "Innocent facial expressions hiding a strategic brain.",
        tags: ["masoom face", "kadak mind", "strategic"],
      },
      {
        username: "drama_queen_attitude",
        meaning: "High drama, high glam, and zero apologies for shining.",
        tags: ["drama queen", "glam", "attitude"],
      },
      {
        username: "cute_par_danger",
        meaning: "Sweet as honey until boundaries are crossed.",
        tags: ["cute", "danger", "boundary"],
      },
      {
        username: "chashmish_attitude_girl",
        meaning: "Nerdy glasses, brilliant books, and lethal comebacks.",
        tags: ["chashmish", "attitude", "intellect"],
      },
      {
        username: "dimple_wali_sherni",
        meaning: "Cute dimples when she smiles, lioness when provoked.",
        tags: ["dimple", "sherni", "lioness"],
      },
      {
        username: "gusse_wali_barbie",
        meaning: "Looks like a doll, but carries a fiery temper.",
        tags: ["barbie", "gussa", "temper"],
      },
      {
        username: "pari_with_attitude",
        meaning: "Angel from heaven with an iron backbone.",
        tags: ["pari", "angel", "attitude"],
      },
      {
        username: "shant_par_toofan",
        meaning: "Calm like a summer lake, stormy when triggered.",
        tags: ["shant", "toofan", "storm"],
      },
      {
        username: "sweet_poison_girl_in",
        meaning: "Deliciously kind until you try to take advantage.",
        tags: ["sweet poison", "clever", "protective"],
      },
      {
        username: "gudiya_par_teekhi",
        meaning: "Looks delicate like a doll, spicy like a chili.",
        tags: ["gudiya", "teekhi", "spicy"],
      },
      {
        username: "bubbly_par_badmash",
        meaning: "Laughs easily, but never lets anyone disrespect her.",
        tags: ["bubbly", "badmash", "respect"],
      },
      {
        username: "cuteness_overload_swag",
        meaning: "Extreme charm deployed with strategic intent.",
        tags: ["cuteness", "overload", "charm"],
      },
      {
        username: "masoom_shaitaan_girl",
        meaning: "Adorable exterior concealing a brilliant prankster.",
        tags: ["masoom shaitaan", "prankster", "fun"],
      },
      {
        username: "nakhrewali_kudi_swag",
        meaning: "Spoiled by self-love and proud of her standards.",
        tags: ["nakhrewali", "self-love", "swag"],
      },
      {
        username: "smile_par_tevar",
        meaning: "Flashing a bright smile while dismantling an insult.",
        tags: ["smile", "tevar", "witty"],
      },
      {
        username: "barbie_with_swag_in",
        meaning: "Fashion icon who can defend her own honor.",
        tags: ["barbie", "swag", "fashion"],
      },
      {
        username: "chhoti_par_badi_danger",
        meaning: "Never judge someone's fighting spirit by their height.",
        tags: ["chhoti", "danger", "spirit"],
      },
      {
        username: "cute_look_dangerous_hook",
        meaning: "Catching people off guard with sharp intellect.",
        tags: ["cute look", "dangerous", "intellect"],
      },
      {
        username: "shaitaani_queen_x",
        meaning: "Playfully troublesome, impossible not to adore.",
        tags: ["shaitaani", "queen", "playful"],
      },
      {
        username: "sweet_aur_kadak_dono",
        meaning: "Warm like ginger chai, strong like black espresso.",
        tags: ["sweet", "kadak", "balance"],
      },
      {
        username: "masoom_look_teekhi_baat",
        meaning: "Baby-face visuals paired with adult assertiveness.",
        tags: ["masoom", "teekhi", "assertive"],
      },
      {
        username: "dimple_wali_chhori",
        meaning: "Winning hearts with sweet smiles and quick humor.",
        tags: ["dimple", "chhori", "sweet"],
      },
      {
        username: "drama_ki_dukaan_girl",
        meaning: "Turn everyday occurrences into cinematic moments.",
        tags: ["drama", "cinematic", "fun"],
      },
      {
        username: "gusse_wali_pari",
        meaning: "Fairy with a lightning bolt hidden in her pocket.",
        tags: ["pari", "lightning", "bold"],
      },
      {
        username: "chashmish_sherni_swag",
        meaning: "Studious, observant, and unstoppable in arguments.",
        tags: ["chashmish", "sherni", "smart"],
      },
      {
        username: "cute_baddie_desi",
        meaning: "Cute pastel outfits paired with dominant swagger.",
        tags: ["cute baddie", "pastel", "dominant"],
      },
      {
        username: "nakhrebaaz_queen",
        meaning: "Unapologetic about wanting the best out of life.",
        tags: ["nakhrebaaz", "queen", "the best"],
      },
      {
        username: "masoom_par_shaitaan",
        meaning: "The teacher thinks she is an angel; friends know better.",
        tags: ["masoom", "shaitaan", "humor"],
      },
      {
        username: "sweet_look_savage_soul",
        meaning: "Sweet aesthetic on feed, savage comebacks in DMs.",
        tags: ["sweet look", "savage", "comeback"],
      },
      {
        username: "kadak_chhori_cute_swag",
        meaning: "Tough as steel wrapped in soft velvet.",
        tags: ["kadak", "velvet", "swag"],
      },
      {
        username: "chhoti_patakha_kudi",
        meaning: "Compact firecracker that lights up celebrations.",
        tags: ["patakha", "kudi", "celebration"],
      },
      {
        username: "smile_wali_sherni",
        meaning: "Grinning warmly while protecting her boundaries.",
        tags: ["smile", "sherni", "boundaries"],
      },
      {
        username: "barbie_attitude_hub",
        meaning: "Pink aesthetic powered by sovereign confidence.",
        tags: ["barbie", "pink", "confidence"],
      },
      {
        username: "gusse_wali_gudiya",
        meaning: "Doll-like cheeks with zero tolerance for nonsense.",
        tags: ["gudiya", "gussa", "boundaries"],
      },
      {
        username: "cute_par_khatarnak_in",
        meaning: "Adorably feisty Indian girl handle.",
        tags: ["cute", "khatarnak", "feisty"],
      },
      {
        username: "shant_look_toofan_mind",
        meaning: "Quiet demeanor, explosive brainstorms.",
        tags: ["shant", "toofan", "creative"],
      },
      {
        username: "bubbly_tevar_wali",
        meaning: "Always enthusiastic, never pushed around.",
        tags: ["bubbly", "tevar", "independent"],
      },
      {
        username: "nakhre_wali_barbie",
        meaning: "Pampered by her own ambition and success.",
        tags: ["nakhre", "barbie", "ambition"],
      },
      {
        username: "masoom_attitude_queen",
        meaning: "Innocence backed by unwavering self-respect.",
        tags: ["masoom", "attitude", "dignity"],
      },
      {
        username: "sweet_poison_chhori",
        meaning: "Charming smile, but don't play silly games with her.",
        tags: ["sweet poison", "games", "protect"],
      },
      {
        username: "dimple_wali_dabangg",
        meaning: "Charming dimples on a girl who fears nobody.",
        tags: ["dimple", "dabangg", "fearless"],
      },
      {
        username: "chashmish_par_kadak",
        meaning: "Spectacles on, nonsense off.",
        tags: ["chashmish", "kadak", "clear"],
      },
      {
        username: "drama_queen_hindi_x",
        meaning: "Bollywood-inspired glamorous feminine handle.",
        tags: ["drama queen", "bollywood", "glam"],
      },
      {
        username: "cute_aur_ziddi_dono",
        meaning: "Cute smile, stubborn determination to succeed.",
        tags: ["cute", "ziddi", "determined"],
      },
      {
        username: "gusse_wali_babe",
        meaning: "Quick to show irritation, quicker to forgive real friends.",
        tags: ["gusse", "babe", "honest"],
      },
      {
        username: "masoom_face_savage_dil",
        meaning: "Gentle eyes and a heart that takes no prisoners.",
        tags: ["masoom face", "savage dil", "brave"],
      },
      {
        username: "pari_ki_hukumat",
        meaning: "An angel whose soft words become absolute rules.",
        tags: ["pari", "hukumat", "gentle authority"],
      },
      {
        username: "cute_swag_ki_rani",
        meaning: "Queen of blending sweetness with high self-esteem.",
        tags: ["cute swag", "rani", "esteem"],
      },
      {
        username: "chhoti_sherni_swag",
        meaning: "Young lioness finding her authoritative roar.",
        tags: ["chhoti sherni", "roar", "growing"],
      },
      {
        username: "smile_kar_tevar_dikhana",
        meaning: "Winning arguments simply with a confident grin.",
        tags: ["smile", "tevar", "grin"],
      },
      {
        username: "nakhrewali_patakha",
        meaning: "Fiery standards wrapped in festive charm.",
        tags: ["nakhrewali", "patakha", "festive"],
      },
      {
        username: "barbie_with_attitude_x",
        meaning: "Clean, viral cute-par-kadak username.",
        tags: ["barbie", "attitude", "viral"],
      },
      {
        username: "masoom_look_kadak_swag",
        meaning: "The ultimate sweet-looking dangerous girl handle.",
        tags: ["masoom look", "kadak swag", "ultimate"],
      },
      {
        username: "sweet_teekhi_chhori",
        meaning: "Sweet like jalebi, teekhi like green chili.",
        tags: ["sweet", "teekhi", "desi food"],
      },
      {
        username: "cute_baddie_attitude",
        meaning: "Modern aesthetics combined with fierce Desi attitude.",
        tags: ["cute baddie", "attitude", "desi"],
      },
      {
        username: "gusse_wali_queen_in",
        meaning: "A queen who refuses to tolerate injustice.",
        tags: ["gussa", "queen", "justice"],
      },
      {
        username: "chashmish_patakha",
        meaning: "Spectacled firecracker burning bright.",
        tags: ["chashmish", "patakha", "bright"],
      },
      {
        username: "drama_wali_sherni",
        meaning: "Dramatic flair backed by real courage.",
        tags: ["drama", "sherni", "courage"],
      },
      {
        username: "cute_par_kadak_queen",
        meaning: "The definitive cute par kadak username in Hindi.",
        tags: ["cute par kadak", "queen", "hindi"],
      },
      {
        username: "masoom_shaitaan_swag",
        meaning: "Innocent face, pure fun, total independence.",
        tags: ["masoom shaitaan", "swag", "fun"],
      },
      {
        username: "masoom_look_kadak_dil",
        meaning: "Sweet gentle face backed by an indomitable heart.",
        tags: ["masoom", "kadak", "heart"],
      },
      {
        username: "drama_queen_tevar_in",
        meaning: "Bollywood-inspired glam paired with sharp boundaries.",
        tags: ["drama queen", "tevar", "bollywood"],
      },
      {
        username: "cute_par_danger_chhori",
        meaning: "Sweet as sugar, dangerous if you step on her toes.",
        tags: ["cute", "danger", "boundary"],
      },
      {
        username: "chashmish_sherni_in",
        meaning: "Spectacled bookish girl who dominates debate stages.",
        tags: ["chashmish", "sherni", "debate"],
      },
      {
        username: "dimple_wali_patakha",
        meaning: "Dimpled smile that lights up festive celebrations.",
        tags: ["dimple", "patakha", "smile"],
      },
      {
        username: "gusse_wali_barbie_in",
        meaning: "Doll-like cheeks with zero patience for drama.",
        tags: ["barbie", "gusse", "drama free"],
      },
      {
        username: "pari_with_tevar",
        meaning: "An angel from above who carries an iron sword.",
        tags: ["pari", "tevar", "iron"],
      },
      {
        username: "shant_par_toofan_kudi",
        meaning: "Quiet lake that turns into a storm when provoked.",
        tags: ["shant", "toofan", "storm"],
      },
      {
        username: "sweet_poison_queen",
        meaning: "Polite speech with lethal analytical clarity.",
        tags: ["sweet poison", "clarity", "clever"],
      },
      {
        username: "gudiya_par_teekhi_in",
        meaning: "Looks delicate like a doll, feisty like green chili.",
        tags: ["gudiya", "teekhi", "feisty"],
      },
      {
        username: "bubbly_par_badmash_x",
        meaning: "Always laughing, but never allowing disrespect.",
        tags: ["bubbly", "badmash", "respect"],
      },
      {
        username: "cuteness_wali_sherni",
        meaning: "Cute facial charm combined with lioness courage.",
        tags: ["cuteness", "sherni", "courage"],
      },
      {
        username: "masoom_shaitaan_kudi",
        meaning: "Innocent exterior concealing a mischievous genius.",
        tags: ["masoom", "shaitaan", "genius"],
      },
      {
        username: "nakhrewali_doll_swag",
        meaning: "Pampered by her own success and self-love.",
        tags: ["nakhrewali", "doll", "self-love"],
      },
      {
        username: "smile_par_tevar_wali",
        meaning: "Dismantling rude remarks with a brilliant grin.",
        tags: ["smile", "tevar", "grin"],
      },
      {
        username: "barbie_with_swag_x",
        meaning: "Pink fashion aesthetic powered by sovereign confidence.",
        tags: ["barbie", "swag", "fashion"],
      },
      {
        username: "chhoti_par_khatarnak_kudi",
        meaning: "Small stature, giant spirit, invincible grit.",
        tags: ["chhoti", "khatarnak", "grit"],
      },
      {
        username: "cute_look_dangerous_hook_in",
        meaning: "Catching rivals off guard with sharp intellect.",
        tags: ["cute look", "intellect", "sharp"],
      },
      {
        username: "shaitaani_queen_in",
        meaning: "Playful queen of harmless pranks and laughter.",
        tags: ["shaitaani", "queen", "laughter"],
      },
      {
        username: "sweet_aur_kadak_kudi",
        meaning: "Sweet like mango lassi, strong like masala chai.",
        tags: ["sweet", "kadak", "chai"],
      },
      {
        username: "dimple_wali_dabangg_x",
        meaning: "Deep dimples on a girl who fears no challenge.",
        tags: ["dimple", "dabangg", "challenge"],
      },
      {
        username: "drama_ki_dukaan_swag",
        meaning: "Making every regular day feel like a film festival.",
        tags: ["drama", "dukaan", "festival"],
      },
      {
        username: "gusse_wali_gudiya_in",
        meaning: "Doll face that quickly flags dishonest behavior.",
        tags: ["gudiya", "gusse", "honest"],
      },
      {
        username: "cute_baddie_tevar",
        meaning: "Modern trendy aesthetic paired with Desi tevar.",
        tags: ["cute baddie", "tevar", "trendy"],
      },
      {
        username: "masoom_par_kadak_official",
        meaning: "The official cute par kadak attitude handle.",
        tags: ["masoom", "kadak", "official"],
      },
    ],
  },
  {
    id: "khatarnak-ziddi",
    label: "Ziddi Sherni & Khatarnak Kudi",
    emoji: "🦁",
    description:
      "Baaghi, unbothered, stubborn pride, and fierce lioness handles for girls who refuse to settle for second place in life.",
    usernames: [
      {
        username: "ziddi_sherni_attitude",
        meaning: "Stubborn lioness who refuses to compromise her ambitions.",
        tags: ["ziddi", "sherni", "attitude"],
      },
      {
        username: "khatarnak_kudi_here",
        meaning: "A bold girl with sharp focus who walks fearlessly.",
        tags: ["khatarnak", "kudi", "bold"],
      },
      {
        username: "baaghi_chhori_swag",
        meaning: "Rebel girl breaking through outdated societal limits.",
        tags: ["baaghi", "chhori", "rebel"],
      },
      {
        username: "sherni_apne_dam_pe",
        meaning: "A lioness standing independently on her own two feet.",
        tags: ["sherni", "apne dam pe", "self-made"],
      },
      {
        username: "unbothered_desi_girl",
        meaning: "Completely indifferent to gossip, envy, and opinions.",
        tags: ["unbothered", "desi girl", "calm"],
      },
      {
        username: "zidd_hai_meri_hukumat",
        meaning: "Stubborn ambition that manifests as sovereign rule.",
        tags: ["zidd", "hukumat", "ambition"],
      },
      {
        username: "khatarnak_attitude_queen",
        meaning: "Empress of intimidating, razor-sharp self-respect.",
        tags: ["khatarnak", "attitude", "queen"],
      },
      {
        username: "khamosh_sherni_in",
        meaning: "Silent lioness before the lightning strike.",
        tags: ["khamosh", "sherni", "stealth"],
      },
      {
        username: "dil_se_baaghi_girl",
        meaning: "Rebellious soul fighting for freedom and passion.",
        tags: ["baaghi", "rebel", "passion"],
      },
      {
        username: "apna_time_aa_gaya",
        meaning: "Not waiting for the future; ruling the present moment.",
        tags: ["apna time", "present", "rule"],
      },
      {
        username: "sherni_ka_tevar",
        meaning: "Fierce swagger that demands instant reverence.",
        tags: ["sherni", "tevar", "swagger"],
      },
      {
        username: "aag_aur_attraction",
        meaning: "Magnetic beauty backed by scorching fiery energy.",
        tags: ["aag", "attraction", "fire"],
      },
      {
        username: "tevar_se_khatarnak",
        meaning: "Dangerous attitude that keeps opponents cautious.",
        tags: ["tevar", "khatarnak", "caution"],
      },
      {
        username: "ziddi_dil_wali_x",
        meaning: "A stubborn heart that never stops pursuing dreams.",
        tags: ["ziddi dil", "dreams", "perseverance"],
      },
      {
        username: "darr_se_upar_kudi",
        meaning: "A girl who has risen entirely above fear.",
        tags: ["darr se upar", "fearless", "courage"],
      },
      {
        username: "baaghi_queen_in",
        meaning: "Crowned queen of rebellion and authenticity.",
        tags: ["baaghi", "queen", "authentic"],
      },
      {
        username: "sherni_rule_maker",
        meaning: "She doesn't follow instructions; she writes the rules.",
        tags: ["sherni", "rule maker", "leader"],
      },
      {
        username: "unbeatable_desi_kudi",
        meaning: "Indian girl whose mental stamina cannot be broken.",
        tags: ["unbeatable", "kudi", "resilient"],
      },
      {
        username: "khauf_e_attitude",
        meaning: "Inspiring healthy fear and respect through dignity.",
        tags: ["khauf", "attitude", "respect"],
      },
      {
        username: "khatarnak_andaaz_girl",
        meaning: "A lethal style that outshines generic trends.",
        tags: ["khatarnak andaaz", "unique", "style"],
      },
      {
        username: "ziddi_chhori_swag",
        meaning: "Swagger driven by unstoppable work ethic.",
        tags: ["ziddi", "chhori", "work ethic"],
      },
      {
        username: "baaghi_sherni_attitude",
        meaning: "Rebellious lioness tearing down glass ceilings.",
        tags: ["baaghi sherni", "attitude", "breakthrough"],
      },
      {
        username: "khatarnak_tevar_wali_in",
        meaning: "Lethal attitude that defends her dignity at all times.",
        tags: ["khatarnak", "tevar", "dignity"],
      },
      {
        username: "sherni_ki_dahaad",
        meaning: "Roar that echoes across social feeds.",
        tags: ["sherni", "dahaad", "roar"],
      },
      {
        username: "zidd_aur_junoon",
        meaning: "Stubborn passion that overcomes every wall.",
        tags: ["zidd", "junoon", "passion"],
      },
      {
        username: "unbothered_queen_tevar",
        meaning: "Sitting comfortably above petty competition.",
        tags: ["unbothered", "queen", "comfort"],
      },
      {
        username: "baaghi_kudi_diaries",
        meaning: "Documenting non-conformist lifestyle choices.",
        tags: ["baaghi", "kudi", "diaries"],
      },
      {
        username: "khatarnak_dil_wali",
        meaning: "Fierce heart that loves deeply and defends bravely.",
        tags: ["khatarnak dil", "brave", "fierce"],
      },
      {
        username: "sherni_attitude_hub",
        meaning: "The ultimate headquarters for lioness attitude.",
        tags: ["sherni", "attitude", "headquarters"],
      },
      {
        username: "ziddi_aur_khatarnak",
        meaning: "The deadly combination of stubbornness and power.",
        tags: ["ziddi", "khatarnak", "powerful"],
      },
      {
        username: "tevar_e_baaghi",
        meaning: "Swagger born from questioning every status quo.",
        tags: ["tevar", "baaghi", "rebel"],
      },
      {
        username: "apni_sharton_pe_jeena",
        meaning: "Living 100% on personal terms and values.",
        tags: ["sharton pe", "values", "freedom"],
      },
      {
        username: "khatarnak_queen_attitude",
        meaning: "Dominant sovereign attitude for fearless creators.",
        tags: ["khatarnak", "queen", "dominant"],
      },
      {
        username: "sherni_swag_unlimited",
        meaning: "Lioness swagger that never runs dry.",
        tags: ["sherni", "swag", "unlimited"],
      },
      {
        username: "ziddi_kudi_attitude_x",
        meaning: "Contemporary handle for ambitious stubborn girls.",
        tags: ["ziddi kudi", "modern", "ambition"],
      },
      {
        username: "baaghi_patakha_girl",
        meaning: "Explosive rebel spirit bursting with brilliance.",
        tags: ["baaghi", "patakha", "brilliance"],
      },
      {
        username: "unbothered_chhori_in",
        meaning: "Watching drama from a distance with zero interest.",
        tags: ["unbothered", "chhori", "distance"],
      },
      {
        username: "khatarnak_swag_diaries",
        meaning: "Chronicles of taking bold career and life risks.",
        tags: ["khatarnak swag", "risk taker", "bold"],
      },
      {
        username: "sherni_e_hindustan",
        meaning: "Proud lioness representing Indian strength globally.",
        tags: ["sherni", "hindustan", "national pride"],
      },
      {
        username: "zidd_meri_pehchaan",
        meaning: "Stubborn refusal to quit is her greatest identity.",
        tags: ["zidd", "pehchaan", "identity"],
      },
      {
        username: "baaghi_tevar_queen",
        meaning: "Rebel empress wearing her scars as golden medals.",
        tags: ["baaghi", "tevar", "empress"],
      },
      {
        username: "khatarnak_look_girl",
        meaning: "Eyes that pierce through superficial flattery.",
        tags: ["khatarnak look", "penetrating", "real"],
      },
      {
        username: "sherni_without_fear",
        meaning: "Walking into dark valleys without trembling.",
        tags: ["sherni", "without fear", "courage"],
      },
      {
        username: "ziddi_dil_ki_queen",
        meaning: "Ruler of her stubborn, dreaming heart.",
        tags: ["ziddi dil", "queen", "dreams"],
      },
      {
        username: "unmatched_baaghi_swag",
        meaning: "Rebel swagger that cannot be imitated.",
        tags: ["baaghi", "swag", "unmatched"],
      },
      {
        username: "khatarnak_attitude_diaries",
        meaning: "Documenting hard-won lessons and cold truths.",
        tags: ["khatarnak attitude", "lessons", "truth"],
      },
      {
        username: "sherni_ki_hukumat_in",
        meaning: "A lioness ruling her territory with integrity.",
        tags: ["sherni", "hukumat", "integrity"],
      },
      {
        username: "zidd_aur_tevar",
        meaning: "Twin engines of unstoppable forward momentum.",
        tags: ["zidd", "tevar", "momentum"],
      },
      {
        username: "baaghi_chhori_attitude",
        meaning: "A girl whose defiance sparks social change.",
        tags: ["baaghi chhori", "change", "bold"],
      },
      {
        username: "khatarnak_kudi_attitude",
        meaning: "Authentic dangerous kudi handle for Instagram.",
        tags: ["khatarnak kudi", "attitude", "clean"],
      },
      {
        username: "unbothered_sherni_swag",
        meaning: "A lioness who doesn't look back at barking dogs.",
        tags: ["unbothered", "sherni", "sovereign"],
      },
      {
        username: "ziddi_queen_official",
        meaning: "Official handle for girls with iron resolve.",
        tags: ["ziddi queen", "official", "resolve"],
      },
      {
        username: "baaghi_sherni_in",
        meaning: "The ultimate Indian rebel lioness username.",
        tags: ["baaghi sherni", "india", "power"],
      },
      {
        username: "khatarnak_chhori_swag",
        meaning: "Fiery swagger that commands room silence.",
        tags: ["khatarnak", "chhori", "silence"],
      },
      {
        username: "sherni_ka_khauf",
        meaning: "Inspiring respect wherever her name is spoken.",
        tags: ["sherni", "khauf", "respect"],
      },
      {
        username: "zidd_se_hukumat",
        meaning: "Gaining sovereign control through sheer persistence.",
        tags: ["zidd", "persistence", "control"],
      },
      {
        username: "baaghi_dil_wali_x",
        meaning: "A rebellious heart passionate about truth.",
        tags: ["baaghi dil", "passion", "truth"],
      },
      {
        username: "khatarnak_tevar_hub",
        meaning: "The central nexus of sharp attitude handles.",
        tags: ["khatarnak tevar", "nexus", "sharp"],
      },
      {
        username: "sherni_apne_dam_par_x",
        meaning: "Living and winning solely through her own effort.",
        tags: ["sherni", "apne dam par", "winner"],
      },
      {
        username: "ziddi_sherni_official",
        meaning: "The definitive Ziddi Sherni handle.",
        tags: ["ziddi sherni", "official", "top"],
      },
      {
        username: "ziddi_sherni_swag",
        meaning: "Stubborn lioness who hunts her ambitious goals.",
        tags: ["ziddi", "sherni", "goals"],
      },
      {
        username: "khatarnak_chhori_99",
        meaning: "A girl with sharp focus who walks fearlessly.",
        tags: ["khatarnak", "chhori", "focus"],
      },
      {
        username: "baaghi_kudi_attitude",
        meaning: "Rebel girl breaking barriers with proud head.",
        tags: ["baaghi", "kudi", "rebel"],
      },
      {
        username: "sherni_apne_dam_par_in",
        meaning: "Lioness built on her own work and sacrifices.",
        tags: ["sherni", "self-made", "sacrifices"],
      },
      {
        username: "unbothered_desi_sherni",
        meaning: "Completely indifferent to gossip and negativity.",
        tags: ["unbothered", "desi", "peace"],
      },
      {
        username: "zidd_meri_hukumat_in",
        meaning: "Refusing to quit until the crown is secured.",
        tags: ["zidd", "hukumat", "crown"],
      },
      {
        username: "khatarnak_attitude_wali_x",
        meaning: "Dangerous aura that warns haters to keep distance.",
        tags: ["khatarnak", "attitude", "boundaries"],
      },
      {
        username: "khamosh_sherni_swag",
        meaning: "Quiet lioness whose achievements make the roar.",
        tags: ["khamosh", "sherni", "roar"],
      },
      {
        username: "dil_se_baaghi_chhori",
        meaning: "Passionate rebel standing up for the underdog.",
        tags: ["dil se baaghi", "passion", "justice"],
      },
      {
        username: "apna_time_khud_laenge",
        meaning: "Not waiting for opportunities; creating them.",
        tags: ["apna time", "opportunity", "creator"],
      },
      {
        username: "sherni_ka_tevar_in",
        meaning: "Lioness swagger that inspires other young girls.",
        tags: ["sherni", "tevar", "inspire"],
      },
      {
        username: "aag_aur_attitude",
        meaning: "Fiery energy that burns away self-doubt.",
        tags: ["aag", "attitude", "confidence"],
      },
      {
        username: "tevar_se_khatarnak_kudi",
        meaning: "A girl whose standards are non-negotiable.",
        tags: ["tevar", "khatarnak", "standards"],
      },
      {
        username: "ziddi_dil_ki_rani",
        meaning: "A stubborn dreaming heart that never surrenders.",
        tags: ["ziddi dil", "rani", "never surrender"],
      },
      {
        username: "darr_se_upar_sherni",
        meaning: "Living far above fear and peer pressure.",
        tags: ["darr se upar", "fearless", "sovereign"],
      },
      {
        username: "baaghi_queen_official",
        meaning: "Official handle for the queen of rebellion.",
        tags: ["baaghi queen", "official", "rebel"],
      },
      {
        username: "sherni_rule_maker_in",
        meaning: "Writing her personal constitution and boundaries.",
        tags: ["sherni", "rule maker", "boundaries"],
      },
      {
        username: "unbeatable_desi_sherni",
        meaning: "Unbreakable mental stamina in trials.",
        tags: ["unbeatable", "stamina", "trials"],
      },
      {
        username: "khauf_e_attitude_girl",
        meaning: "Inspiring healthy respect through quiet integrity.",
        tags: ["khauf", "respect", "integrity"],
      },
      {
        username: "khatarnak_andaaz_chhori",
        meaning: "A style that sets trends rather than following.",
        tags: ["khatarnak andaaz", "trendsetter", "style"],
      },
      {
        username: "ziddi_kudi_diaries",
        meaning: "Documenting relentless study and career grit.",
        tags: ["ziddi kudi", "study", "career"],
      },
      {
        username: "baaghi_patakha_swag",
        meaning: "Explosive brilliance that lights up dark rooms.",
        tags: ["baaghi", "patakha", "brilliance"],
      },
      {
        username: "unbothered_queen_swag",
        meaning: "Living in peace while competitors burn with envy.",
        tags: ["unbothered", "peace", "calm"],
      },
      {
        username: "sherni_e_hindustan_x",
        meaning: "Lioness representing the strength of Indian women.",
        tags: ["sherni", "hindustan", "national pride"],
      },
      {
        username: "ziddi_sherni_hub",
        meaning: "The premier hub for determined lioness handles.",
        tags: ["ziddi sherni", "hub", "determined"],
      },
    ],
  },
  {
    id: "hinglish-swag",
    label: "Hinglish Attitude & Stylish Fonts",
    emoji: "⚡",
    description:
      "Modern Hinglish swagger, trendy slang combinations, and stylish attitude handles blending global pop culture with Desi roots.",
    usernames: [
      {
        username: "tevar_on_top",
        meaning: "Keeping self-respect and swagger above everything else.",
        tags: ["tevar", "on top", "hinglish"],
      },
      {
        username: "desi_swag_diaries",
        meaning: "Daily documentation of brown girl excellence and style.",
        tags: ["desi swag", "diaries", "style"],
      },
      {
        username: "attitude_overloaded_x",
        meaning: "Overflowing with confidence and vibrant energy.",
        tags: ["attitude", "overloaded", "vibrant"],
      },
      {
        username: "swag_meri_identity",
        meaning: "Style and self-respect are her core passport.",
        tags: ["swag", "identity", "core"],
      },
      {
        username: "queen_dimaag_se_boss",
        meaning: "Queen at heart, executive boss in intellect.",
        tags: ["queen", "boss", "intellect"],
      },
      {
        username: "queen_of_my_world_in",
        meaning: "The undisputed architect of her own lifestyle.",
        tags: ["queen", "world", "architect"],
      },
      {
        username: "desi_aura_unmatched",
        meaning: "A magnetic Indian aura that shines in any room.",
        tags: ["desi aura", "unmatched", "magnet"],
      },
      {
        username: "born_to_rule_chhori",
        meaning: "Destined from birth to lead with dignity and charm.",
        tags: ["born to rule", "chhori", "leader"],
      },
      {
        username: "tevar_high_class",
        meaning: "Luxury attitude with zero room for cheap drama.",
        tags: ["tevar", "high class", "luxury"],
      },
      {
        username: "nakhre_high_standards",
        meaning: "Unapologetic standards in work, love, and life.",
        tags: ["nakhre", "standards", "excellence"],
      },
      {
        username: "desi_baddie_vibes",
        meaning: "Combining traditional Jhumkas with modern street fashion.",
        tags: ["desi baddie", "jhumka", "fashion"],
      },
      {
        username: "apna_swag_apni_life",
        meaning: "Living authentically without copying Western or Eastern molds.",
        tags: ["apna swag", "life", "authentic"],
      },
      {
        username: "classy_par_kadak",
        meaning: "Sophisticated styling paired with sharp boundaries.",
        tags: ["classy", "kadak", "sophisticated"],
      },
      {
        username: "style_aur_attitude_hub",
        meaning: "Where modern fashion meets unapologetic confidence.",
        tags: ["style", "attitude", "hub"],
      },
      {
        username: "swag_di_kudi_attitude",
        meaning: "Punjabi-Hinglish swagger that lights up every room.",
        tags: ["swag di kudi", "punjabi", "hinglish"],
      },
      {
        username: "boss_babe_desi_edition",
        meaning: "Corporate ambition wrapped in colorful sarees.",
        tags: ["boss babe", "desi edition", "ambition"],
      },
      {
        username: "tevar_ki_dukaan",
        meaning: "Humorous boast of having attitude in surplus.",
        tags: ["tevar", "dukaan", "humor"],
      },
      {
        username: "attitude_queen_hindi",
        meaning: "Direct and authoritative Hindi girl handle.",
        tags: ["attitude queen", "hindi", "authority"],
      },
      {
        username: "swag_with_sanskari_twist",
        meaning: "Modern rebellious thoughts with deep cultural roots.",
        tags: ["sanskari", "swag", "cultural"],
      },
      {
        username: "royal_tevar_diaries",
        meaning: "Chronicles of unapologetic self-worth and glam.",
        tags: ["royal tevar", "diaries", "glam"],
      },
      {
        username: "desi_queen_energy",
        meaning: "Radiating powerful, untouchable queen vibes.",
        tags: ["desi queen", "energy", "vibes"],
      },
      {
        username: "attitude_wali_babe",
        meaning: "Modern Hinglish handle for bold lifestyle creators.",
        tags: ["attitude", "babe", "modern"],
      },
      {
        username: "tevar_full_on",
        meaning: "Operating attitude at maximum 100% volume.",
        tags: ["tevar", "full on", "maximum"],
      },
      {
        username: "swag_meri_hukumat",
        meaning: "My personal swagger governs how I walk and talk.",
        tags: ["swag", "hukumat", "poise"],
      },
      {
        username: "desi_chic_attitude",
        meaning: "High-fashion Indian aesthetic with sharp mind.",
        tags: ["desi chic", "fashion", "mind"],
      },
      {
        username: "apna_style_apna_rule",
        meaning: "Original fashion codes written without stylists.",
        tags: ["apna style", "rules", "original"],
      },
      {
        username: "tevar_queen_official",
        meaning: "Official handle for the crowned queen of swag.",
        tags: ["tevar queen", "official", "sovereign"],
      },
      {
        username: "desi_glam_baddie",
        meaning: "Smokey eyes, silk kurtis, and unbothered posture.",
        tags: ["desi glam", "baddie", "aesthetic"],
      },
      {
        username: "high_standards_kudi",
        meaning: "Refusing to settle for anything less than excellence.",
        tags: ["high standards", "kudi", "excellence"],
      },
      {
        username: "swag_wali_chhori_in",
        meaning: "Indian village and metro swag fusion.",
        tags: ["swag", "chhori", "fusion"],
      },
      {
        username: "attitude_ka_tadka",
        meaning: "Adding just the right spice of attitude to life.",
        tags: ["attitude", "tadka", "spice"],
      },
      {
        username: "tevar_se_loaded",
        meaning: "Packed with confidence and witty responses.",
        tags: ["tevar", "loaded", "witty"],
      },
      {
        username: "desi_queen_vibes_only",
        meaning: "Filtering out low-energy negativity and jealousy.",
        tags: ["queen vibes", "positivity", "filter"],
      },
      {
        username: "boss_lady_desi_swag",
        meaning: "Leading startups and enterprises with Desi flair.",
        tags: ["boss lady", "leadership", "swag"],
      },
      {
        username: "swag_overloaded_girl",
        meaning: "Bursting with charisma across every photo.",
        tags: ["swag", "overloaded", "charisma"],
      },
      {
        username: "tevar_meri_shaan",
        meaning: "Self-respect is her greatest ancestral jewelry.",
        tags: ["tevar", "shaan", "jewelry"],
      },
      {
        username: "desi_attitude_hub_x",
        meaning: "The premier spot for Hindi-English handles.",
        tags: ["desi attitude", "hub", "top"],
      },
      {
        username: "classy_tevar_wali",
        meaning: "Never loud, but infinitely powerful.",
        tags: ["classy", "tevar", "quiet power"],
      },
      {
        username: "swag_wali_sherni_in",
        meaning: "Lioness walking in high heels and confident strides.",
        tags: ["swag", "sherni", "stride"],
      },
      {
        username: "apna_andaaz_best_hai",
        meaning: "Loving your own quirkiness more than generic perfection.",
        tags: ["apna andaaz", "quirky", "self-love"],
      },
      {
        username: "tevar_and_glam",
        meaning: "Golden hour lighting paired with unbreakable dignity.",
        tags: ["tevar", "glam", "dignity"],
      },
      {
        username: "desi_baddie_official",
        meaning: "The gold standard of Desi baddie aesthetics.",
        tags: ["desi baddie", "gold standard", "official"],
      },
      {
        username: "swag_ki_rani_here",
        meaning: "Announcing the arrival of true authentic style.",
        tags: ["swag ki rani", "arrival", "style"],
      },
      {
        username: "attitude_with_grace_in",
        meaning: "Sharp mind wrapped in peaceful kindness.",
        tags: ["attitude", "grace", "kindness"],
      },
      {
        username: "tevar_unlimited_chhori",
        meaning: "Limitless supply of bold independent energy.",
        tags: ["tevar unlimited", "energy", "bold"],
      },
      {
        username: "desi_queen_diaries_x",
        meaning: "Documenting brown girl triumphs and fashion.",
        tags: ["desi queen", "diaries", "triumph"],
      },
      {
        username: "swag_on_point_kudi",
        meaning: "Every outfit, every caption, every post is crisp.",
        tags: ["swag on point", "kudi", "crisp"],
      },
      {
        username: "apna_tevar_apni_marzi",
        meaning: "Doing what feels right without asking permission.",
        tags: ["apna tevar", "apni marzi", "permission"],
      },
      {
        username: "classy_desi_queen",
        meaning: "Timeless elegance with modern swagger.",
        tags: ["classy", "desi queen", "timeless"],
      },
      {
        username: "tevar_wali_babe_in",
        meaning: "Trendy Hinglish username for social media creators.",
        tags: ["tevar", "babe", "creator"],
      },
      {
        username: "swag_aur_sanskaar",
        meaning: "Respecting roots while redefining modern boundaries.",
        tags: ["swag", "sanskaar", "boundaries"],
      },
      {
        username: "desi_baddie_energy",
        meaning: "Confidence that lights up exploring screens.",
        tags: ["desi baddie", "energy", "screen"],
      },
      {
        username: "tevar_se_bhari_queen",
        meaning: "An empress filled to the brim with self-worth.",
        tags: ["tevar", "queen", "worth"],
      },
      {
        username: "swag_diaries_hindi",
        meaning: "Bilingual diary of aesthetic Indian lifestyle.",
        tags: ["swag diaries", "hindi", "bilingual"],
      },
      {
        username: "attitude_high_class_girl",
        meaning: "High-tier standards for conversation and friendship.",
        tags: ["attitude", "high class", "standards"],
      },
      {
        username: "desi_queen_aesthetic",
        meaning: "Aesthetic mood boards celebrating brown girl pride.",
        tags: ["desi queen", "aesthetic", "pride"],
      },
      {
        username: "tevar_on_fire_x",
        meaning: "Blazing hot confidence that never cools down.",
        tags: ["tevar", "on fire", "blazing"],
      },
      {
        username: "swag_wali_chhori_hub",
        meaning: "Collection hub for fearless girl identities.",
        tags: ["swag", "chhori", "hub"],
      },
      {
        username: "apna_swag_zindabad",
        meaning: "Long live personal originality and authenticity.",
        tags: ["apna swag", "zindabad", "authentic"],
      },
      {
        username: "ultimate_desi_queen",
        meaning: "The ultimate Hinglish attitude handle on Instagram.",
        tags: ["ultimate", "desi queen", "signature"],
      },
      {
        username: "tevar_always_on_top",
        meaning: "Keeping self-respect elevated above all things.",
        tags: ["tevar", "on top", "hinglish"],
      },
      {
        username: "desi_swag_queen_in",
        meaning: "Brown girl excellence combined with global chic.",
        tags: ["desi swag", "queen", "chic"],
      },
      {
        username: "attitude_overload_kudi",
        meaning: "Radiating vibrant charisma and joyful confidence.",
        tags: ["attitude", "charisma", "joy"],
      },
      {
        username: "swag_meri_pehchaan",
        meaning: "Style and strong morals are her true passport.",
        tags: ["swag", "pehchaan", "identity"],
      },
      {
        username: "queen_dimaag_se_boss_in",
        meaning: "Kind queen at heart, brilliant boss in strategy.",
        tags: ["queen", "boss", "strategy"],
      },
      {
        username: "queen_of_my_destiny",
        meaning: "Writing the script of her life with golden ink.",
        tags: ["queen", "destiny", "author"],
      },
      {
        username: "desi_aura_supreme",
        meaning: "A magnetic brown girl aura that illuminates feeds.",
        tags: ["desi aura", "supreme", "magnetic"],
      },
      {
        username: "born_to_rule_kudi",
        meaning: "Destined to lead teams and communities with grace.",
        tags: ["born to rule", "kudi", "leader"],
      },
      {
        username: "tevar_high_class_in",
        meaning: "Elevated lifestyle with zero tolerance for cheapness.",
        tags: ["tevar", "high class", "elite"],
      },
      {
        username: "nakhre_unmatched_girl",
        meaning: "Standards that only worthy people can match.",
        tags: ["nakhre", "standards", "worthy"],
      },
      {
        username: "desi_baddie_in_saree",
        meaning: "Looking drop-dead gorgeous in traditional sarees.",
        tags: ["desi baddie", "saree", "gorgeous"],
      },
      {
        username: "apna_swag_apni_rules",
        meaning: "Designing life rules according to personal values.",
        tags: ["apna swag", "rules", "values"],
      },
      {
        username: "classy_par_kadak_in",
        meaning: "Soft elegant styling, ironclad boundary defense.",
        tags: ["classy", "kadak", "elegance"],
      },
      {
        username: "style_aur_attitude_queen",
        meaning: "The ultimate balance of high fashion and spine.",
        tags: ["style", "attitude", "queen"],
      },
      {
        username: "swag_di_kudi_in",
        meaning: "Punjabi swagger turning heads on global runways.",
        tags: ["swag di kudi", "punjabi", "runway"],
      },
      {
        username: "boss_babe_desi_style",
        meaning: "Young female entrepreneur with traditional roots.",
        tags: ["boss babe", "desi", "entrepreneur"],
      },
      {
        username: "tevar_ki_dukaan_in",
        meaning: "Surplus supply of attitude, humor, and charm.",
        tags: ["tevar", "dukaan", "humor"],
      },
      {
        username: "attitude_queen_hindi_x",
        meaning: "Direct, punchy Hindi attitude handle.",
        tags: ["attitude queen", "hindi", "punchy"],
      },
      {
        username: "swag_with_sanskaar_x",
        meaning: "Rebellious modern thinking with cultural grounding.",
        tags: ["swag", "sanskaar", "grounded"],
      },
      {
        username: "royal_tevar_chhori",
        meaning: "Royal swagger lived out with humble kindness.",
        tags: ["royal tevar", "kindness", "humble"],
      },
      {
        username: "desi_queen_energy_in",
        meaning: "Energetic presence that dispels low vibes.",
        tags: ["desi queen", "energy", "high vibes"],
      },
      {
        username: "attitude_wali_babe_x",
        meaning: "Modern Hinglish handle for lifestyle influencers.",
        tags: ["attitude", "babe", "influencer"],
      },
      {
        username: "tevar_full_on_kudi",
        meaning: "Operating attitude at maximum volume.",
        tags: ["tevar", "full on", "volume"],
      },
      {
        username: "swag_meri_hukumat_in",
        meaning: "My personal swagger governs my life choices.",
        tags: ["swag", "hukumat", "freedom"],
      },
      {
        username: "ultimate_desi_queen_x",
        meaning: "The definitive Hinglish attitude queen handle.",
        tags: ["ultimate", "desi queen", "definitive"],
      },
    ],
  },
];

export const categories: ContentCategory[] = rawCategories.map((cat) => ({
  id: cat.id,
  title: cat.label,
  emoji: cat.emoji,
  description: cat.description,
  accent: "pink" as AccentColor,
  items: cat.usernames.map((item, index) => ({
    id: `${cat.id}-${index + 1}`,
    text: item.username,
    meaning: item.meaning,
    tags: item.tags,
    category: cat.id,
  })),
}));

export const pageMetadata = {
  title: "350+ Attitude Names for Instagram for Girl in Hindi (2026)",
  description:
    "Copy 350+ royal attitude names for Instagram for girl in Hindi. Discover Desi queen, Rajputana, badmash chhori & attitude username for Instagram in 1 click.",
  canonical: "https://www.biosstyle.com/usernames/attitude-names-for-instagram-for-girl-in-hindi",
  keywords: [
    "attitude names for instagram for girl in hindi",
    "attitude username for instagram for girl in hindi",
    "attitude id for instagram for girl in hindi",
    "royal girl name for instagram in hindi",
    "desi queen attitude names",
    "badmash chhori instagram names",
    "instagram name for girl attitude in hindi",
  ],
};

export const pageData: CollectionPageData = {
  meta: pageMetadata,
  hero: {
    badge: "510+ Handles · Updated 2026",
    titlePrimary: "Attitude Names for Instagram for Girl in Hindi",
    titleSecondary: "Desi Queen & Royal Handles",
    subheading:
      "Showcase your royal swagger and bold Desi pride with 350+ attitude names for Instagram for girl in Hindi, featuring Badmash Chhori, Nawabzadi, and Rajputana vibes.",
    stats: [
      { value: "510+", label: "Hindi Handles" },
      { value: `${categories.length}`, label: "Categories" },
      { value: "1-Click", label: "Copy & Paste" },
    ],
  },
  categories,
  tips: [
    {
      icon: "👑",
      title: "Incorporate Royal Rajputana & Shahi Titles",
      text: "Words like Rajkumari, Nawabzadi, Begum, and Maharani immediately command respect and reflect ancestral honor.",
    },
    {
      icon: "💥",
      title: "Embrace Badmash & Dabangg Swagger",
      text: "For girls who don't tolerate nonsense, terms like Teekhi Mirchi, Bindass Chhori, and Dabangg Kudi establish an unbothered boundary.",
    },
    {
      icon: "🎀",
      title: "The Cute Par Kadak Formula",
      text: "Pairing soft words with sharp mindset (e.g. Masoom Face Kadak Mind, Chashmish Sherni) creates an intriguing, memorable contrast.",
    },
    {
      icon: "⚡",
      title: "Clean Hinglish Punctuation",
      text: "Use clean single underscores (_) between Hindi words so your username reads effortlessly across Instagram search feeds and comments.",
    },
  ],

  faqs: [
    {
      question: "How to choose the best attitude names for instagram for girl in hindi?",
      answer:
        "Choose a handle that reflects your authentic nature — whether you resonate with royal Desi Queen dignity, fearless Badmash Chhori tevar, or cute-par-kadak charm. Tap any card in our collection to copy your favorite handle in one touch.",
    },
    {
      question: "What are popular royal attitude names for girls in Hindi?",
      answer:
        "Popular royal handles include combinations featuring Nawabzadi, Rajkumari, Shahi Noor, Begum, and Rajputana Sherni, which communicate noble poise and strong self-respect.",
    },
    {
      question: "Can I use special symbols or Hindi script in my Instagram username?",
      answer:
        "Instagram handle fields only support English letters, numbers, dots, and underscores. You can use our Hinglish transliterated handles for your @username, and paste Devanagari Hindi or fancy script into your Profile Display Name.",
    },
    {
      question: "Are these attitude names for instagram for girl in hindi free to use?",
      answer:
        "Yes! All 350+ Hindi attitude usernames on BiosStyle are 100% free to copy, modify, and use without any sign-up or verification needed.",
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
      href: "/usernames/attitude-instagram-usernames",
      title: "Attitude Instagram Usernames",
      emoji: "🔥",
      description: "Savage, dominant & fearless handles",
    },
    {
      href: "/bios/instagram-bio-for-girls",
      title: "Instagram Bio for Girls",
      emoji: "✨",
      description: "Aesthetic, attitude & cute bio ideas for girls",
    },
    {
      href: "/dp/instagram-dp-for-girls",
      title: "Instagram DP for Girls",
      emoji: "📸",
      description: "Trending profile pictures & display photos",
    },
    {
      href: "/usernames/stylish-instagram-usernames",
      title: "Stylish Instagram Usernames",
      emoji: "🎩",
      description: "VIP fancy font & high-fashion handles",
    },
  ],

  seoIntro: {
    title: "350+ Attitude Names for Instagram for Girl in Hindi (2026)",
    paragraphs: [
      "Apne Instagram profile ko ek royal aur fearless pehchaan dene ke liye ek dhamakedar handle ka hona bohot zaroori hai. Sahi attitude names for instagram for girl in hindi chunne se aapki profile par aate hi logon ko samajh aa jata hai ki aapki self-respect aur swag ke aage koi compromise nahi hai.",
      "Humne yahan Desi Queens, Nawabzadi, Rajputana tevar, aur stylish Badmash Chhori vibes ke saath 350+ authentic attitude username for instagram for girl in hindi collect kiye hain. Kisi bhi username par tap karke instant 1-click copy karein aur apni Insta ID ko sabse alag banayein.",
    ],
  },
  contentType: "username",
  accentColor: "pink" as AccentColor,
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
