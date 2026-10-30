import {
  COUPLE_DP,
  INSTA_DP_FOR_GIRLS,
  INSTA_HIJAB_DP,
  AESTHETIC_DP_FOR_INSTAGRAM,
  SAD_DP_FOR_INSTAGRAM,
  INSTAGRAM_CUTE_DP,
  LOVE_DP_FOR_INSTAGRAM,
  INSTA_DP_FOR_BOYS,
  featuredDPGallery,
} from "@/dp/data";

const SITE_URL = "https://www.biosstyle.com";

const DP_IMAGE_PAGES: { path: string; images: { url: string }[] }[] = [
  {
    path: "/dp",
    images: featuredDPGallery,
  },
  {
    path: "/dp/aesthetic-dp-for-instagram",
    images: AESTHETIC_DP_FOR_INSTAGRAM,
  },
  {
    path: "/dp/best-dp-for-instagram-for-girls",
    images: INSTA_DP_FOR_GIRLS,
  },
  {
    path: "/dp/instagram-dp-for-boys",
    images: INSTA_DP_FOR_BOYS,
  },
  {
    path: "/dp/couple-dp-for-instagram",
    images: COUPLE_DP,
  },
  {
    path: "/dp/instagram-cute-dp",
    images: INSTAGRAM_CUTE_DP,
  },
  {
    path: "/dp/instagram-hijab-dp",
    images: INSTA_HIJAB_DP,
  },
  {
    path: "/dp/love-dp-for-instagram",
    images: LOVE_DP_FOR_INSTAGRAM,
  },
  {
    path: "/dp/sad-dp-for-instagram",
    images: SAD_DP_FOR_INSTAGRAM,
  },
  {
    path: "/blog/why-are-instagram-messages-purple-dm-theme-guide",
    images: [
      { url: "/images/blog/purple-instagram-dm-chat-theme-preview.webp" },
      { url: "/images/blog/how-to-change-instagram-dm-theme-steps.webp" },
      { url: "/images/blog/instagram-purple-messages-reset-fix.webp" },
    ],
  },
  {
    path: "/blog/how-to-download-audio-songs-from-instagram-reels",
    images: [
      { url: "/images/blog/how-to-download-audio-songs-from-instagram-reels-hero.webp" },
      { url: "/images/blog/instagram-audio-mp3-extractor-interface.webp" },
    ],
  },
  {
    path: "/blog/instagram-pro-apk-download-features-safety-review",
    images: [
      { url: "/images/blog/instagram-pro-apk-download-safety-review-preview.webp" },
      { url: "/images/blog/instagram-pro-vs-official-app-comparison.webp" },
      { url: "/images/blog/safe-instagram-downloader-tools-guide.webp" },
    ],
  },
  {
    path: "/blog/attitude-bio-for-instagram-swag-ideas-quotes",
    images: [
      { url: "/images/blog/attitude-instagram-bio-swag-ideas-hero.webp" },
      { url: "/images/blog/boys-attitude-bio-instagram-hindi-swag.webp" },
      { url: "/images/blog/girls-attitude-bio-instagram-baisa-queen.webp" },
    ],
  },
  {
    path: "/blog/gujarati-marathi-punjabi-instagram-bio-collection",
    images: [
      { url: "/images/blog/gujarati-marathi-punjabi-instagram-bio-hero.webp" },
      { url: "/images/blog/gujarati-marathi-instagram-bio-status-showcase.webp" },
      { url: "/images/blog/punjabi-haryanvi-instagram-bio-swag-showcase.webp" },
    ],
  },
  {
    path: "/blog/mahadev-shiv-bhakt-krishna-bio-for-instagram",
    images: [
      { url: "/images/blog/mahadev-shiv-bhakt-krishna-bio-hero.webp" },
      { url: "/images/blog/mahadev-krishna-instagram-bio-showcase.webp" },
    ],
  },
  {
    path: "/blog/instagram-story-hacks-hide-music-stickers-black-screen-aesthetic",
    images: [
      { url: "/images/blog/instagram-story-hacks-hide-music-sticker-hero.webp" },
      { url: "/images/blog/instagram-story-black-screen-aesthetic-showcase.webp" },
    ],
  },
  {
    path: "/blog/instagram-vip-bio-stylish-font-symbols-copypasta",
    images: [
      { url: "/images/blog/instagram-vip-bio-stylish-font-hero.webp" },
      { url: "/images/blog/instagram-vip-bio-copypasta-showcase.webp" },
    ],
  },
];

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toAbsoluteUrl(url: string): string {
  return url.startsWith("http") ? url : `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export async function GET(): Promise<Response> {
  const lastmod = new Date().toISOString().split("T")[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

  for (const page of DP_IMAGE_PAGES) {
    const pageUrl = `${SITE_URL}${page.path}`;
    const uniqueImages = Array.from(new Set(page.images.map((img) => img.url).filter(Boolean)));

    if (uniqueImages.length === 0) continue;

    xml += `  <url>\n`;
    xml += `    <loc>${escapeXml(pageUrl)}</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;

    for (const imgUrl of uniqueImages) {
      xml += `    <image:image>\n`;
      xml += `      <image:loc>${escapeXml(toAbsoluteUrl(imgUrl))}</image:loc>\n`;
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
