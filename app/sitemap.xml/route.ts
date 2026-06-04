import { NAV_LINKS, DP_GALLERY } from '@/data/content';

const SITE_URL = 'https://www.biosstyle.com';

const BIOSCATEGORIES = [
    {
        href: '/bios/instagram-bio-for-girls',
    },
    {
        href: '/bios/instagram-bio-for-boys',
    },
    {
        href: '/bios/instagram-bio-for-boys-attitude',
    },
    {
        href: '/bios/instagram-bio-for-girls-attitude',
    },
    {
        href: '/bios/instagram-bio-shayari-hindi',
    },
    {
        href: '/bios/nepali-bio-for-instagram',
    },
    {
        href: '/bios/instagram-stylish-bio'
    },
    {
        href: '/bios/quotes-in-hindi-for-instagram-bio'
    },
    {
        href: '/bios/sad-bio-instagram-in-hindi'
    },
    {
        href: '/bios/swag-attitude-bio-for-instagram-for-girl'
    }
];


const CAPTIONSCATEGORIES = [
    {
        href: '/captions/instagram-captions-for-girls',
    },
    {
        href: '/captions/instagram-captions-for-girls-attitude',
    },
    {
        href: '/captions/instagram-captions-for-girls-traditional',
    },
    {
        href: '/captions/self-love-captions-for-instagram',
    },
    {
        href: '/captions/self-love-captions-for-instagram-for-girl',
    },
    {
        href: '/captions/self-love-captions-in-hindi-for-instagram',
    },
    {
        href: '/captions/hashtag-caption-for-instagram',
    },
    {
        href: '/captions/aesthetic-captions-for-instagram',
    },
    {
        href: '/captions/nature-captions-for-instagram',
    },
    {
        href: '/captions/instagram-captions-for-couples',
    }

];

const DP_CATEGORIES = [
    {
        href: '/dp/aesthetic-dp-for-instagram',

    },
    {
        href: '/dp/best-dp-for-instagram-for-girls',
    },
    {
        href: '/dp/couple-dp-for-instagram',
    },
    {
        href: '/dp/instagram-cute-dp',
    },
    {
        href: '/dp/instagram-dp-for-girls',
    },
    {
        href: '/dp/instagram-hijab-dp',
    },
    {
        href: '/dp/love-dp-for-instagram',
    },
    {
        href: '/dp/sad-dp-for-instagram',
    },
]

const USERNAME_CATEGORIES = [
    {
        href: '/usernames/instagram-username-for-girls',
    },
    {
        href: '/usernames/instagram-usernames-for-boys',
    },
    {
        href: '/usernames/aesthetic-instagram-usernames',
    },
    {
        href: '/usernames/attitude-instagram-usernames',
    },
    {
        href: '/usernames/stylish-instagram-usernames',
    },
    {
        href: '/usernames/unique-instagram-usernames',

    },
    {
        href: '/usernames/sad-instagram-usernames',
    }

]

function escapeXml(unsafe: string) {
    return unsafe
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

export async function GET() {
    const urls = new Set<string>();
    urls.add(`${SITE_URL}/`);

    NAV_LINKS.forEach((l: { href: string }) => urls.add(`${SITE_URL}${l.href}`));
    BIOSCATEGORIES.forEach((c: { href: string }) => urls.add(`${SITE_URL}${c.href}`));
    CAPTIONSCATEGORIES.forEach((c: { href: string }) => urls.add(`${SITE_URL}${c.href}`));
    DP_CATEGORIES.forEach((c: { href: string }) => urls.add(`${SITE_URL}${c.href}`));
    USERNAME_CATEGORIES.forEach((c: { href: string }) => urls.add(`${SITE_URL}${c.href}`));


    let xml = `<?xml version="1.0" encoding="UTF-8"?>`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`;

    for (const url of urls) {
        xml += `<url>`;
        xml += `<loc>${url}</loc>`;
        xml += `<lastmod>${new Date().toISOString()}</lastmod>`;

        // Attach images to the DP category page
        if (url === `${SITE_URL}/dp`) {
            for (const img of DP_GALLERY) {
                xml += `<image:image>`;
                xml += `<image:loc>${escapeXml(img.url)}</image:loc>`;
                if (img.label) xml += `<image:caption>${escapeXml(img.label)}</image:caption>`;
                if (img.keyword) xml += `<image:title>${escapeXml(img.keyword)}</image:title>`;
                xml += `</image:image>`;
            }
        }

        xml += `</url>`;
    }

    xml += `</urlset>`;

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
        },
    });
}

export const runtime = 'edge';
