import {
  COUPLE_DP,
  INSTA_DP_FOR_GIRLS,
  INSTA_HIJAB_DP,
  AESTHETIC_DP_FOR_INSTAGRAM,
  SAD_DP_FOR_INSTAGRAM,
  INSTAGRAM_CUTE_DP,
  LOVE_DP_FOR_INSTAGRAM,
  INSTA_DP_FOR_BOYS,
} from "@/dp/data";

export interface PinterestFeedItem {
  id: string;
  title: string;
  description: string;
  link: string;
  imageUrl: string;
  imageType: string;
  pubDate: string;
  category: string;
  hashtags: string[];
}

const BASE_URL = "https://www.biosstyle.com";

interface RawDPItem {
  url: string;
  label: string;
  keyword: string;
  h?: string;
  quote?: string;
}

interface CategoryConfig {
  slug: string;
  name: string;
  pageUrl: string;
  defaultHashtags: string[];
  descriptionPrefix: string;
  items: RawDPItem[];
}

const CATEGORY_CONFIGS: CategoryConfig[] = [
  {
    slug: "couple-dp",
    name: "Couple DP for Instagram",
    pageUrl: `${BASE_URL}/dp/couple-dp-for-instagram`,
    defaultHashtags: [
      "#CoupleDP",
      "#InstagramDP",
      "#MatchingOutfits",
      "#CoupleMatchingOutfits",
      "#CoupleGoals",
      "#LoveDP",
      "#AestheticCouple",
      "#CuteCoupleDP",
      "#BiosStyle",
    ],
    descriptionPrefix:
      "Looking for romantic and aesthetic couple profile pictures? Download this HD Couple DP for Instagram for free without watermarks.",
    items: COUPLE_DP,
  },
  {
    slug: "girls-dp",
    name: "Best DP for Instagram for Girls",
    pageUrl: `${BASE_URL}/dp/best-dp-for-instagram-for-girls`,
    defaultHashtags: [
      "#GirlsDP",
      "#InstagramDPForGirls",
      "#TrendyHairColors",
      "#HairBalayage",
      "#RedHairInspo",
      "#HairstylesForHoco",
      "#HocoHairstyles",
      "#AestheticGirl",
      "#CuteGirlDP",
      "#BiosStyle",
    ],
    descriptionPrefix:
      "Find trendy, aesthetic, and stylish profile pictures for girls. 1-click free HD download with no watermarks.",
    items: INSTA_DP_FOR_GIRLS,
  },
  {
    slug: "aesthetic-dp",
    name: "Aesthetic DP for Instagram",
    pageUrl: `${BASE_URL}/dp/aesthetic-dp-for-instagram`,
    defaultHashtags: [
      "#WinterOutfits",
      "#WinterOutfitIdeas",
      "#CozyWinter",
      "#WinterAesthetic",
      "#WinterFashion",
      "#Jeans",
      "#JeansOutfit",
      "#JeansOutfitIdeas",
      "#BaggyJeans",
      "#WideLegJeans",
      "#DenimAesthetic",
      "#AestheticDP",
      "#ApplePickingOutfit",
      "#RainyDayOutfit",
      "#OutfitIdeas",
      "#AestheticClothes",
      "#ThanksgivingOutfit",
      "#MatchingOutfits",
      "#InstagramAesthetic",
      "#DarkAesthetic",
      "#MinimalistDP",
      "#VintageVibes",
      "#ProfilePictureIdeas",
      "#BiosStyle",
    ],
    descriptionPrefix:
      "Download high-aesthetic Instagram DPs, cozy winter outfits, and trending denim fashion in crisp HD. Featuring wool coats, cropped puffers, shearling jackets, baggy denim, and minimalist portraits.",
    items: AESTHETIC_DP_FOR_INSTAGRAM,
  },
  {
    slug: "cute-dp",
    name: "Instagram Cute DP",
    pageUrl: `${BASE_URL}/dp/instagram-cute-dp`,
    defaultHashtags: [
      "#CuteDP",
      "#InstagramCuteDP",
      "#KawaiiDP",
      "#CuteAvatars",
      "#SoftGirlAesthetic",
      "#BiosStyle",
    ],
    descriptionPrefix:
      "Super cute and soft aesthetic profile pictures for Instagram, WhatsApp, and social media. Free HD download.",
    items: INSTAGRAM_CUTE_DP,
  },
  {
    slug: "hijab-dp",
    name: "Instagram Hijab DP",
    pageUrl: `${BASE_URL}/dp/instagram-hijab-dp`,
    defaultHashtags: [
      "#HijabDP",
      "#MuslimahDP",
      "#AestheticHijab",
      "#ModestFashion",
      "#ModestFashionOutfits",
      "#OutfitIdeas",
      "#HijabStyle",
      "#BiosStyle",
    ],
    descriptionPrefix:
      "Graceful, modern, and aesthetic Hijab DP ideas for Instagram & WhatsApp. Elegant modest photography in Ultra HD.",
    items: INSTA_HIJAB_DP,
  },
  {
    slug: "love-dp",
    name: "Love DP for Instagram",
    pageUrl: `${BASE_URL}/dp/love-dp-for-instagram`,
    defaultHashtags: [
      "#LoveDP",
      "#RomanticDP",
      "#HeartDP",
      "#CoupleVibes",
      "#AestheticLove",
      "#BiosStyle",
    ],
    descriptionPrefix:
      "Express your love with romantic profile pictures and mood aesthetics. Download full HD love DPs for Instagram.",
    items: LOVE_DP_FOR_INSTAGRAM,
  },
  {
    slug: "sad-dp",
    name: "Sad DP for Instagram",
    pageUrl: `${BASE_URL}/dp/sad-dp-for-instagram`,
    defaultHashtags: [
      "#SadDP",
      "#AloneDP",
      "#BrokenHeart",
      "#MoodyAesthetic",
      "#DarkDP",
      "#BiosStyle",
    ],
    descriptionPrefix:
      "Deep, emotional, and moody profile pictures for Instagram and WhatsApp. Aesthetic rain, lone silhouette, and shadow DPs in HD.",
    items: SAD_DP_FOR_INSTAGRAM,
  },
  {
    slug: "boys-dp",
    name: "Instagram DP for Boys",
    pageUrl: `${BASE_URL}/dp/instagram-dp-for-boys`,
    defaultHashtags: [
      "#BoysDP",
      "#InstagramDPForBoys",
      "#AttitudeDP",
      "#GymDP",
      "#StreetwearAesthetic",
      "#SuperbikeDP",
      "#DarkAesthetic",
      "#CoolDP",
      "#BiosStyle",
    ],
    descriptionPrefix:
      "Level up your Instagram profile with HD boys DPs. King attitude, gym fitness, dark shadow silhouettes, and cool anime avatars in crisp HD.",
    items: INSTA_DP_FOR_BOYS,
  },
];

function sanitizeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getImageMimeType(url: string): string {
  if (url.endsWith(".webp")) return "image/webp";
  if (url.endsWith(".png")) return "image/png";
  if (url.endsWith(".gif")) return "image/gif";
  if (url.endsWith(".svg")) return "image/svg+xml";
  return "image/jpeg";
}

/**
 * Returns all Pinterest feed items, optionally filtered by category slug.
 */
export function getPinterestFeedItems(categoryFilter?: string): PinterestFeedItem[] {
  const configs = categoryFilter
    ? CATEGORY_CONFIGS.filter(
        (c) =>
          c.slug.toLowerCase() === categoryFilter.toLowerCase() ||
          c.name.toLowerCase().includes(categoryFilter.toLowerCase())
      )
    : CATEGORY_CONFIGS;

  const targetConfigs = configs.length > 0 ? configs : CATEGORY_CONFIGS;
  const items: PinterestFeedItem[] = [];
  const seenImageUrls = new Set<string>();

  // Fixed baseline date (2026-08-01 UTC)
  const baseDate = new Date("2026-08-01T00:00:00Z").getTime();

  for (const config of targetConfigs) {
    for (let i = 0; i < config.items.length; i++) {
      const item = config.items[i];
      if (!item.url || seenImageUrls.has(item.url)) continue;
      seenImageUrls.add(item.url);

      const cleanLabel = item.label.trim();
      const title = `${cleanLabel} – ${config.name} | BiosStyle`;

      const hashtagsStr = config.defaultHashtags.slice(0, 6).join(" ");
      const quoteText = item.quote ? ` "${item.quote}" ` : "";

      const description = `${config.descriptionPrefix} ${quoteText}Featuring ${item.keyword}. Click to download the full HD version and explore 100+ trending Instagram DPs on BiosStyle. ${hashtagsStr}`;

      const fullImageUrl = item.url.startsWith("http")
        ? item.url
        : `${BASE_URL}${item.url.startsWith("/") ? "" : "/"}${item.url}`;

      // Stable deterministic timestamp based on clean URL characters
      // (ensures adding new items never shifts dates of existing items)
      let hash = 0;
      for (let c = 0; c < item.url.length; c++) {
        hash = (hash * 31 + item.url.charCodeAt(c)) & 0x7fffffff;
      }
      const deterministicOffsetHours = hash % (365 * 24);
      const itemDate = new Date(baseDate + deterministicOffsetHours * 3600 * 1000).toUTCString();

      const fileSlug =
        item.url
          .split("/")
          .pop()
          ?.replace(/\.[^/.]+$/, "")
          .toLowerCase()
          .replace(/[^a-z0-9_-]+/g, "-") ||
        encodeURIComponent(cleanLabel.toLowerCase().replace(/\s+/g, "-"));

      items.push({
        id: `biosstyle-${config.slug}-${fileSlug}`,
        title: title.slice(0, 100),
        description: description.slice(0, 500),
        link: config.pageUrl,
        imageUrl: fullImageUrl,
        imageType: getImageMimeType(item.url),
        pubDate: itemDate,
        category: config.name,
        hashtags: config.defaultHashtags,
      });
    }
  }

  return items;
}

/**
 * Generates valid Media RSS 2.0 XML for Pinterest RSS Auto-Publishing.
 */
export function generatePinterestRssXml(categoryFilter?: string): string {
  const items = getPinterestFeedItems(categoryFilter);
  const buildDate = new Date().toUTCString();
  const feedUrl = categoryFilter
    ? `${BASE_URL}/feeds/${encodeURIComponent(categoryFilter)}.xml`
    : `${BASE_URL}/feeds/all-dp.xml`;

  const channelTitle = categoryFilter
    ? `BiosStyle – ${categoryFilter.toUpperCase()} Pinterest Image Feed`
    : "BiosStyle – HD Instagram DP & Aesthetic Profile Pictures";

  const channelDescription =
    "Curated HD aesthetic profile pictures, Instagram DPs for girls, couple DPs, cute avatars, and love DP ideas with instant free HD download on BiosStyle.";

  const itemsXml = items
    .map((item) => {
      return `    <item>
      <title>${sanitizeXml(item.title)}</title>
      <link>${sanitizeXml(item.link)}</link>
      <guid isPermaLink="false">${sanitizeXml(item.id)}</guid>
      <pubDate>${item.pubDate}</pubDate>
      <category>${sanitizeXml(item.category)}</category>
      <description><![CDATA[${item.description}]]></description>
      <enclosure url="${sanitizeXml(item.imageUrl)}" type="${item.imageType}" length="150000" />
      <media:content url="${sanitizeXml(item.imageUrl)}" medium="image" type="${item.imageType}">
        <media:title>${sanitizeXml(item.title)}</media:title>
        <media:description><![CDATA[${item.description}]]></media:description>
      </media:content>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" 
     xmlns:media="http://search.yahoo.com/mrss/" 
     xmlns:atom="http://www.w3.org/2005/Atom"
     xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${sanitizeXml(channelTitle)}</title>
    <link>${BASE_URL}/dp</link>
    <description>${sanitizeXml(channelDescription)}</description>
    <language>en-US</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${sanitizeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    <image>
      <url>${BASE_URL}/logo/logo.png</url>
      <title>${sanitizeXml(channelTitle)}</title>
      <link>${BASE_URL}/dp</link>
    </image>
${itemsXml}
  </channel>
</rss>`;
}
