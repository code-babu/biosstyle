const SITE_URL = "https://www.biosstyle.com";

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
  { path: "/captions/comments-for-instagram-in-hindi", changefreq: "weekly", priority: 0.85 },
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
  { path: "/captions/saree-captions-for-instagram", changefreq: "weekly", priority: 0.85 },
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
  { path: "/dp/instagram-dp-for-boys", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/couple-dp-for-instagram", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/instagram-cute-dp", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/instagram-hijab-dp", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/love-dp-for-instagram", changefreq: "weekly", priority: 0.9 },
  { path: "/dp/sad-dp-for-instagram", changefreq: "weekly", priority: 0.9 },

  // ── Info / Legal Routes (5 routes) ──
  { path: "/about", changefreq: "monthly", priority: 0.5 },
  { path: "/contact", changefreq: "monthly", priority: 0.5 },
  { path: "/privacy-policy", changefreq: "monthly", priority: 0.3 },
  { path: "/terms-and-conditions", changefreq: "monthly", priority: 0.3 },
  { path: "/disclaimer", changefreq: "monthly", priority: 0.3 },

  // ── Editorial Blog Routes (8 routes) ──
  { path: "/blog", changefreq: "daily", priority: 0.8 },
  {
    path: "/blog/why-are-instagram-messages-purple-dm-theme-guide",
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/blog/how-to-download-audio-songs-from-instagram-reels",
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/blog/instagram-pro-apk-download-features-safety-review",
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/blog/attitude-bio-for-instagram-swag-ideas-quotes",
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/blog/gujarati-marathi-punjabi-instagram-bio-collection",
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/blog/mahadev-shiv-bhakt-krishna-bio-for-instagram",
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/blog/instagram-story-hacks-hide-music-stickers-black-screen-aesthetic",
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/blog/instagram-vip-bio-stylish-font-symbols-copypasta",
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/blog/how-to-write-the-perfect-instagram-bio-2026",
    changefreq: "weekly",
    priority: 0.85,
  },
  { path: "/blog/instagram-bio-character-limit-guide", changefreq: "weekly", priority: 0.8 },
  { path: "/blog/best-aesthetic-fonts-symbols-instagram", changefreq: "weekly", priority: 0.8 },
  { path: "/blog/how-to-make-instagram-profile-aesthetic", changefreq: "weekly", priority: 0.8 },
  { path: "/blog/instagram-bio-ideas-for-small-business", changefreq: "weekly", priority: 0.8 },
];

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(): Promise<Response> {
  const lastmod = new Date().toISOString().split("T")[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  for (const route of ALL_ROUTES) {
    const fullUrl = `${SITE_URL}${route.path}`;
    xml += `  <url>\n`;
    xml += `    <loc>${escapeXml(fullUrl)}</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += `    <changefreq>${route.changefreq}</changefreq>\n`;
    xml += `    <priority>${route.priority.toFixed(2)}</priority>\n`;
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
