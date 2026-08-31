import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  redirects: async () => {
    return [
      // Remove trailing slashes - redirect /path/ to /path
      {
        source: "/:path+/",
        destination: "/:path+",
        permanent: true,
      },
      // SEO Cannibalization 301 Redirect: Swag Attitude Girls Bio -> Attitude & Swag Girls Bio
      {
        source: "/bios/swag-attitude-bio-for-instagram-for-girl",
        destination: "/bios/instagram-bio-for-girls-attitude",
        permanent: true,
      },
    ];
  },
  /* config options here */
};

export default nextConfig;
