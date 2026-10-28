import {
  COUPLE_DP,
  INSTA_DP_FOR_GIRLS,
  INSTA_HIJAB_DP,
  AESTHETIC_DP_FOR_INSTAGRAM,
  SAD_DP_FOR_INSTAGRAM,
  INSTAGRAM_CUTE_DP,
  LOVE_DP_FOR_INSTAGRAM,
} from "@/dp/data";

const SITE_URL = "https://www.biosstyle.com";
const DEFAULT_PAGE_IMAGE = "/og-image/biosstyle-og-image.webp";

interface SitemapRoute {
  path: string;
  changefreq: "daily" | "weekly" | "monthly";
  priority: number;
}

const ALL_ROUTES: SitemapRoute[] = [
  // ── Core / Hub Routes ──
  { path: "", changefreq: "daily", priority: 1.0 },
  { path: "/bios", changefreq: "daily", priority: 0.9 },
  { path: "/captions", changefreq: "daily", priority: 0.9 },
  { path: "/usernames", changefreq: "daily", priority: 0.9 },
  { path: "/dp", changefreq: "daily", priority: 0.9 },

  // ── Bios Sub-Pages (15 routes) ──
  { path: "/bios/instagram-bio-for-girls", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/instagram-bio-for-girls-attitude", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/swag-attitude-bio-for-instagram-for-girl", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/instagram-bio-for-boys", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/instagram-bio-for-boys-attitude", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/2-line-bio-for-instagram-for-boy", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/instagram-bio-for-yadav", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/mahadev-bio-for-instagram-in-hindi", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/rajputana-bio-for-instagram-in-hindi", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/bangla-bio-for-instagram", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/instagram-stylish-bio", changefreq: "weekly", priority: 0.85 },
  { path: "/bios/instagram-bio-shayari-hindi", changefreq: "weekly", priority: 0.8 },
  { path: "/bios/quotes-in-hindi-for-instagram-bio", changefreq: "weekly", priority: 0.8 },
  { path: "/bios/nepali-bio-for-instagram", changefreq: "weekly", priority: 0.8 },
  { path: "/bios/sad-bio-instagram-in-hindi", changefreq: "weekly", priority: 0.8 },

  // ── Captions Sub-Pages (13 routes) ──
  { path: "/captions/aesthetic-captions-for-instagram", changefreq: "weekly", priority: 0.85 },
  {
    path: "/captions/attitude-captions-for-instagram-for-boy",
    changefreq: "weekly",
    priority: 0.85,
  },
  {
    path: "/captions/comments-for-instagram-in-hindi",
    changefreq: "weekly",
    priority: 0.85,
  },
  { path: "/captions/hashtag-caption-for-instagram", changefreq: "weekly", priority: 0.8 },
  { path: "/captions/instagram-captions-for-couples", changefreq: "weekly", priority: 0.85 },
  { path: "/captions/instagram-captions-for-girls", changefreq: "weekly", priority: 0.85 },
  { path: "/captions/instagram-captions-for-girls-attitude", changefreq: "weekly", priority: 0.85 },
  {
    path: "/captions/instagram-captions-for-girls-traditional",
    changefreq: "weekly",
    priority: 0.8,
  },
  { path: "/captions/nature-captions-for-instagram", changefreq: "weekly", priority: 0.8 },
  {
    path: "/captions/saree-captions-for-instagram",
    changefreq: "weekly",
    priority: 0.85,
  },
  { path: "/captions/self-love-captions-for-instagram", changefreq: "weekly", priority: 0.85 },
  {
    path: "/captions/self-love-captions-for-instagram-for-girl",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/captions/self-love-captions-in-hindi-for-instagram",
    changefreq: "weekly",
    priority: 0.8,
  },

  // ── Usernames Sub-Pages (10 routes) ──
  { path: "/usernames/aesthetic-instagram-usernames", changefreq: "weekly", priority: 0.85 },
  { path: "/usernames/attitude-instagram-usernames", changefreq: "weekly", priority: 0.85 },
  {
    path: "/usernames/attitude-names-for-instagram-for-girl-in-hindi",
    changefreq: "weekly",
    priority: 0.85,
  },
  { path: "/usernames/instagram-fake-account-names", changefreq: "weekly", priority: 0.85 },
  { path: "/usernames/instagram-username-for-girls", changefreq: "weekly", priority: 0.85 },
  { path: "/usernames/instagram-usernames-for-boys", changefreq: "weekly", priority: 0.85 },
  { path: "/usernames/sad-instagram-usernames", changefreq: "weekly", priority: 0.8 },
  { path: "/usernames/self-love-instagram-usernames", changefreq: "weekly", priority: 0.85 },
  { path: "/usernames/stylish-instagram-usernames", changefreq: "weekly", priority: 0.85 },
  { path: "/usernames/unique-instagram-usernames", changefreq: "weekly", priority: 0.85 },

  // ── DP Sub-Pages (8 routes) ──
  { path: "/dp/aesthetic-dp-for-instagram", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/best-dp-for-instagram-for-girls", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/couple-dp-for-instagram", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/instagram-cute-dp", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/instagram-dp-for-girls", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/instagram-hijab-dp", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/love-dp-for-instagram", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/sad-dp-for-instagram", changefreq: "weekly", priority: 0.9 },

  // ── Info / Legal Routes (5 routes) ──
  { path: "/about", changefreq: "monthly", priority: 0.5 },
  { path: "/contact", changefreq: "monthly", priority: 0.5 },
  { path: "/privacy-policy", changefreq: "monthly", priority: 0.3 },
  { path: "/terms-and-conditions", changefreq: "monthly", priority: 0.3 },
  { path: "/disclaimer", changefreq: "monthly", priority: 0.3 },

  // ── Editorial Blog Routes (6 routes) ──
  { path: "/blog", changefreq: "daily", priority: 0.8 },
  {
    path: "/blog/how-to-write-the-perfect-instagram-bio-2026",
    changefreq: "weekly",
    priority: 0.85,
  },
  {
    path: "/blog/instagram-bio-character-limit-guide",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/blog/best-aesthetic-fonts-symbols-instagram",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/blog/how-to-make-instagram-profile-aesthetic",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/blog/instagram-bio-ideas-for-small-business",
    changefreq: "weekly",
    priority: 0.8,
  },
];

const DP_PAGE_IMAGES: Record<string, { url: string; caption: string; title: string }[]> = {
  "/dp": [
    ...AESTHETIC_DP_FOR_INSTAGRAM.slice(0, 3).map((img) => ({
      url: img.url,
      caption: `${img.label} - Instagram DP hub aesthetic photo`,
      title: `${img.label} - BiosStyle Instagram DP`,
    })),
    ...INSTA_DP_FOR_GIRLS.slice(0, 3).map((img) => ({
      url: img.url,
      caption: `${img.label} - Best Instagram DP for Girls`,
      title: `${img.label} - Girls Instagram DP`,
    })),
    ...COUPLE_DP.slice(0, 2).map((img) => ({
      url: img.url,
      caption: `${img.label} - Couple DP for Instagram matching avatar`,
      title: `${img.label} - Couple DP`,
    })),
    ...INSTA_HIJAB_DP.slice(0, 2).map((img) => ({
      url: img.url,
      caption: `${img.label} - Instagram Hijab DP aesthetic style`,
      title: `${img.label} - Hijab DP`,
    })),
  ],
  "/dp/aesthetic-dp-for-instagram": AESTHETIC_DP_FOR_INSTAGRAM.map((img) => ({
    url: img.url,
    caption: `${img.label} - Aesthetic DP for Instagram free HD download`,
    title: `${img.label} - Aesthetic DP for Instagram`,
  })),
  "/dp/best-dp-for-instagram-for-girls": INSTA_DP_FOR_GIRLS.map((img) => ({
    url: img.url,
    caption: `${img.label} - Best DP for Instagram for Girls HD profile picture`,
    title: `${img.label} - Best DP for Instagram for Girls`,
  })),
  "/dp/couple-dp-for-instagram": COUPLE_DP.map((img) => ({
    url: img.url,
    caption: `${img.label} - Couple DP for Instagram matching partner avatar`,
    title: `${img.label} - Matching Couple DP for Instagram`,
  })),
  "/dp/instagram-cute-dp": INSTAGRAM_CUTE_DP.map((img) => ({
    url: img.url,
    caption: `${img.label} - Cute DP for Instagram sweet pastel avatar`,
    title: `${img.label} - Instagram Cute DP`,
  })),
  "/dp/instagram-dp-for-girls": INSTA_DP_FOR_GIRLS.map((img) => ({
    url: img.url,
    caption: `${img.label} - Instagram DP for Girls cute & aesthetic photo`,
    title: `${img.label} - Instagram DP for Girls`,
  })),
  "/dp/instagram-hijab-dp": INSTA_HIJAB_DP.map((img) => ({
    url: img.url,
    caption: `${img.label} - Instagram Hijab DP aesthetic modest profile picture`,
    title: `${img.label} - Instagram Hijab DP`,
  })),
  "/dp/love-dp-for-instagram": LOVE_DP_FOR_INSTAGRAM.map((img) => ({
    url: img.url,
    caption: `${img.label} - Love DP for Instagram romantic heart avatar`,
    title: `${img.label} - Love DP for Instagram`,
  })),
  "/dp/sad-dp-for-instagram": SAD_DP_FOR_INSTAGRAM.map((img) => ({
    url: img.url,
    caption: `${img.label} - Sad DP for Instagram moody heartbreak profile picture`,
    title: `${img.label} - Sad DP for Instagram`,
  })),
};

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(): Promise<Response> {
  const lastmod = new Date().toISOString().split("T")[0]; // YYYY-MM-DD standard format

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

  for (const route of ALL_ROUTES) {
    const fullUrl = `${SITE_URL}${route.path}`;
    const pageImages = DP_PAGE_IMAGES[route.path] || [
      {
        url: DEFAULT_PAGE_IMAGE,
        caption: `BiosStyle Instagram Bio & Captions — ${route.path ? route.path.replace(/^\//, "").replace(/-/g, " ") : "Home"}`,
        title: "BiosStyle — Instagram Bios, Captions, Usernames & DP",
      },
    ];

    xml += `  <url>\n`;
    xml += `    <loc>${fullUrl}</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += `    <changefreq>${route.changefreq}</changefreq>\n`;
    xml += `    <priority>${route.priority.toFixed(2)}</priority>\n`;

    for (const pageImage of pageImages) {
      const imgUrl = pageImage.url.startsWith("http")
        ? pageImage.url
        : `${SITE_URL}${pageImage.url.startsWith("/") ? "" : "/"}${pageImage.url}`;

      xml += `    <image:image>\n`;
      xml += `      <image:loc>${escapeXml(imgUrl)}</image:loc>\n`;
      xml += `      <image:caption>${escapeXml(pageImage.caption)}</image:caption>\n`;
      xml += `      <image:title>${escapeXml(pageImage.title)}</image:title>\n`;
      xml += `    </image:image>\n`;
    }

    xml += `  </url>\n`;
  }

  xml += `</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

export const runtime = "edge";
