import { Sparkles, Quote, Image as ImageIcon, Users, Crown, Film } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Downloader", href: "/tools/instagram-video-downloader" },
  { label: "Bios", href: "/bios" },
  { label: "Captions", href: "/captions" },
  { label: "Usernames", href: "/usernames" },
  { label: "DP", href: "/dp" },
  { label: "Tools", href: "/tools" },
];

export const HERO_CHIPS = [
  "#InstagramBio",
  "#AttitudeBio",
  "#StylishNames",
  "#AestheticCaptions",
  "#VIPBio",
  "#InstagramDP",
  "#SareeCaptions",
  "#ShayariHindi",
  "#CoupleDP",
  "#SelfLove",
];

export interface CategoryCard {
  title: string;
  sub: string;
  icon: LucideIcon;
  gradient: string;
  href: string;
}

export const CATEGORIES: CategoryCard[] = [
  {
    title: "Instagram Bio For Girls",
    sub: "Cute, classy & aesthetic",
    icon: Sparkles,
    gradient: "from-pink-500/80 via-fuchsia-500/60 to-purple-600/40",
    href: "/bios/instagram-bio-for-girls",
  },
  {
    title: "Instagram Bio For Boys",
    sub: "Attitude, cool & VIP",
    icon: Crown,
    gradient: "from-cyan-500/80 via-sky-500/60 to-indigo-600/40",
    href: "/bios/instagram-bio-for-boys",
  },
  {
    title: "Instagram Captions",
    sub: "Trending & viral lines",
    icon: Quote,
    gradient: "from-purple-500/80 via-violet-500/60 to-pink-600/40",
    href: "/captions",
  },
  {
    title: "Stylish Instagram Usernames",
    sub: "Unique & aesthetic IDs",
    icon: Users,
    gradient: "from-emerald-500/70 via-teal-500/50 to-cyan-600/40",
    href: "/usernames",
  },
  {
    title: "Instagram DP",
    sub: "Aesthetic profile pics",
    icon: ImageIcon,
    gradient: "from-rose-500/80 via-pink-500/60 to-fuchsia-600/40",
    href: "/dp",
  },
  {
    title: "Instagram Downloader Tools",
    sub: "Reels, videos, audio & photos",
    icon: Film,
    gradient: "from-amber-500/80 via-orange-500/60 to-pink-600/40",
    href: "/tools",
  },
];

export const TRENDING_BIOS = [
  {
    text: "✨ Sun-kissed soul · Pinterest hearted · main character energy 💫",
    category: "Aesthetic",
    keyword: "instagram stylish bio",
  },
  {
    text: "👑 Born to stand out · attitude on fleek · zero tolerance for fake 🔥",
    category: "Attitude",
    keyword: "attitude bio for instagram",
  },
  {
    text: "🌸 दिल से दिल्ली · चाय + किताबें · ज़िन्दगी मेरी मर्ज़ी 🎀",
    category: "Hindi Shayari",
    keyword: "instagram bio shayari hindi",
  },
  {
    text: "🦋 Soft girl era · vanilla lattes · midnight playlists · 444 🤍",
    category: "Cool For Girls",
    keyword: "cool instagram bio for girls",
  },
  {
    text: "💎 VIP account · self-made · gym 🏋️ · code 💻 · coffee ☕",
    category: "VIP",
    keyword: "vip bio",
  },
  {
    text: "🚀 King of my own kingdom · grind in silence · success makes noise 👑",
    category: "For Boys",
    keyword: "bio for instagram for boys",
  },
  {
    text: "🌙 Lost in galaxies · poetry in my pocket · soul in the clouds ✨",
    category: "Aesthetic",
    keyword: "aesthetic bio for instagram",
  },
];

export const POPULAR_CAPTIONS = [
  {
    text: "Six yards of pure elegance and grace 🥻✨",
    category: "Traditional",
    keyword: "saree captions for instagram",
    tag: "Traditional",
    color: "from-amber-500 via-rose-500 to-purple-600",
  },
  {
    text: "Chasing golden hour and soft morning dreams 🌅✨",
    category: "Aesthetic",
    keyword: "aesthetic captions for instagram",
    tag: "Aesthetic",
    color: "from-fuchsia-500 via-purple-600 to-indigo-600",
  },
  {
    text: "Falling in love with the woman I am becoming 🌸💖",
    category: "Self Love",
    keyword: "self love captions for instagram",
    tag: "Self Love",
    color: "from-pink-500 via-rose-500 to-purple-600",
  },
  {
    text: "Throwing sass like confetti · Queen with high standards 👑💅",
    category: "Attitude",
    keyword: "instagram captions for girls attitude",
    tag: "Attitude",
    color: "from-purple-600 via-pink-600 to-red-500",
  },
  {
    text: "You are my favorite notification and my safest place 💑✨",
    category: "Couple",
    keyword: "instagram captions for couples",
    tag: "Couple",
    color: "from-cyan-500 via-blue-600 to-purple-600",
  },
  {
    text: "Where the wild things bloom and the soul breathes free 🌿🍃",
    category: "Nature",
    keyword: "nature captions for instagram",
    tag: "Nature",
    color: "from-emerald-500 via-teal-600 to-cyan-600",
  },
];

export const USERNAME_CATEGORIES = ["Aesthetic", "Attitude", "Classy", "Cute", "Sad", "Unique"];

export const USERNAMES = [
  { name: "kaleido.note", category: "Aesthetic" },
  { name: "studio.wisp", category: "Aesthetic" },
  { name: "paper.sunset", category: "Aesthetic" },
  { name: "orbit.dream", category: "Aesthetic" },
  { name: "rebel.forth", category: "Attitude" },
  { name: "edge.tyson", category: "Attitude" },
  { name: "viper.gaze", category: "Attitude" },
  { name: "raw.venom", category: "Attitude" },
  { name: "polished.silk", category: "Classy" },
  { name: "velvet.expert", category: "Classy" },
  { name: "urban.vern", category: "Classy" },
  { name: "meraki.rose", category: "Cute" },
  { name: "rose.glow", category: "Cute" },
  { name: "velvet.dreams", category: "Cute" },
  { name: "teardrop.bloom", category: "Sad" },
  { name: "broken.sky", category: "Sad" },
  { name: "midnight.sigh", category: "Sad" },
  { name: "petrichor.she", category: "Unique" },
  { name: "modern.crest", category: "Unique" },
  { name: "lune.ember", category: "Unique" },
];

export const FAQS = [
  {
    q: "How do I copy bios or captions from BiosStyle?",
    a: "Simply click or tap the 'Copy' button on any card. The text is copied to your clipboard instantly, ready to paste into your Instagram profile or post.",
  },
  {
    q: "Are these Instagram bios and captions free to use?",
    a: "Yes! 100% of our bios, captions, usernames, and DP images are completely free for personal use with no login or subscription required.",
  },
  {
    q: "How often is the content updated?",
    a: "We add fresh trending bios, viral captions, and aesthetic usernames regularly to keep up with current Instagram and TikTok trends.",
  },
  {
    q: "Can I download DP images directly to my phone?",
    a: "Yes, tap the Download button on any DP card to save high-resolution HD profile pictures directly to your gallery without watermarks.",
  },
  {
    q: "How do I search for specific bio or caption styles?",
    a: "Use our search bar at the top or visit /search to find content by keywords like 'attitude', 'saree', 'aesthetic', 'sad', 'VIP', and more.",
  },
];

export const STATS = [
  { value: "50,000+", label: "Total Bios & Captions" },
  { value: "100%", label: "Free & Ready to Copy" },
  { value: "1-Click", label: "Instant Copy" },
  { value: "Daily", label: "Trending Updates" },
];
