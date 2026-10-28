import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  redirects: async () => {
    return [
      // SEO Cannibalization 301 Redirect: Swag Attitude Girls Bio -> Attitude & Swag Girls Bio
      {
        source: "/bios/swag-attitude-bio-for-instagram-for-girl",
        destination: "/bios/instagram-bio-for-girls-attitude",
        permanent: true,
      },
      // SEO Cannibalization 301 Redirect: Low-ranking Girls DP -> Best DP for Instagram for Girls
      {
        source: "/dp/instagram-dp-for-girls",
        destination: "/dp/best-dp-for-instagram-for-girls",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
