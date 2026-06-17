import { NAV_LINKS } from '@/data/content';
import {
    COUPLE_DP,
    INSTA_DP_FOR_GIRLS,
    INSTA_HIJAB_DP,
    AESTHETIC_DP_FOR_INSTAGRAM,
    SAD_DP_FOR_INSTAGRAM
} from '@/data/dpallery'

const SITE_URL = 'https://www.biosstyle.com';
const DEFAULT_PAGE_IMAGE = '/og-image/biosstyle-og-image.webp';

const DP_PAGE_IMAGES: Record<string, { url: string; caption: string; title: string }[]> = {
    '/dp/aesthetic-dp-for-instagram': AESTHETIC_DP_FOR_INSTAGRAM.map((img) => ({
        url: img.url,
        caption: img.label,
        title: img.keyword || img.label,
    })),
    '/dp/best-dp-for-instagram-for-girls': INSTA_DP_FOR_GIRLS.map((img) => ({
        url: img.url,
        caption: img.label,
        title: img.keyword || img.label,
    })),
    '/dp/couple-dp-for-instagram': COUPLE_DP.map((img) => ({
        url: img.url,
        caption: img.label,
        title: img.keyword || img.label,
    })),
    '/dp/instagram-cute-dp': INSTA_DP_FOR_GIRLS.map((img) => ({
        url: img.url,
        caption: img.label,
        title: img.keyword || img.label,
    })),
    '/dp/instagram-dp-for-girls': INSTA_DP_FOR_GIRLS.map((img) => ({
        url: img.url,
        caption: img.label,
        title: img.keyword || img.label,
    })),
    '/dp/instagram-hijab-dp': INSTA_HIJAB_DP.map((img) => ({
        url: img.url,
        caption: img.label,
        title: img.keyword || img.label,
    })),
    '/dp/love-dp-for-instagram': INSTA_DP_FOR_GIRLS.map((img) => ({
        url: img.url,
        caption: img.label,
        title: img.keyword || img.label,
    })),
    '/dp/sad-dp-for-instagram': SAD_DP_FOR_INSTAGRAM.map((img) => ({
        url: img.url,
        caption: img.label,
        title: img.keyword || img.label,
    })),
};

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

const Pages = [
    { href: "/contact" },
    { href: "/about" },
    { href: "/privacy-policy" },
    { href: "/terms-and-conditions" },
];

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

    Pages.forEach((p: { href: string }) => urls.add(`${SITE_URL}${p.href}`));
    NAV_LINKS.forEach((l: { href: string }) => urls.add(`${SITE_URL}${l.href}`));
    BIOSCATEGORIES.forEach((c: { href: string }) => urls.add(`${SITE_URL}${c.href}`));
    CAPTIONSCATEGORIES.forEach((c: { href: string }) => urls.add(`${SITE_URL}${c.href}`));
    DP_CATEGORIES.forEach((c: { href: string }) => urls.add(`${SITE_URL}${c.href}`));
    USERNAME_CATEGORIES.forEach((c: { href: string }) => urls.add(`${SITE_URL}${c.href}`));

    let xml = `<?xml version="1.0" encoding="UTF-8"?>`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`;

    for (const url of urls) {
        const path = url.replace(SITE_URL, '');
        const pageImages = DP_PAGE_IMAGES[path] || [{
            url: DEFAULT_PAGE_IMAGE,
            caption: `BiosStyle image for ${path || '/'} page`,
            title: 'BiosStyle page image',
        }];

        xml += `<url>`;
        xml += `<loc>${url}</loc>`;
        xml += `<lastmod>${new Date().toISOString()}</lastmod>`;

        for (const pageImage of pageImages) {
            xml += `<image:image>`;
            xml += `<image:loc>${escapeXml(`${SITE_URL}${pageImage.url}`)}</image:loc>`;
            xml += `<image:caption>${escapeXml(pageImage.caption)}</image:caption>`;
            xml += `<image:title>${escapeXml(pageImage.title)}</image:title>`;
            xml += `</image:image>`;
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
