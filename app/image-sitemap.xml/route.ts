import { COUPLE_DP, INSTA_DP_FOR_GIRLS, INSTA_HIJAB_DP, AESTHETIC_DP_FOR_INSTAGRAM } from '@/data/dpallery'

const SITE_URL = 'https://www.biosstyle.com'

function escapeXml(unsafe: string) {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const images = [...COUPLE_DP, ...INSTA_DP_FOR_GIRLS, ...INSTA_HIJAB_DP, ...AESTHETIC_DP_FOR_INSTAGRAM]

  let xml = `<?xml version="1.0" encoding="UTF-8"?>`
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`
  xml += `<url>`
  xml += `<loc>${SITE_URL}/dp</loc>`
  xml += `<lastmod>${new Date().toISOString()}</lastmod>`

  for (const img of images) {
    xml += `<image:image>`
    xml += `<image:loc>${escapeXml(`${SITE_URL}${img.url}`)}</image:loc>`
    if (img.label) xml += `<image:caption>${escapeXml(img.label)}</image:caption>`
    if (img.keyword) xml += `<image:title>${escapeXml(img.keyword)}</image:title>`
    xml += `</image:image>`
  }

  xml += `</url>`
  xml += `</urlset>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
    },
  })
}

export const runtime = 'edge'
