import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  async headers() {
    return [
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
    ];
  },
};

export default nextConfig;
