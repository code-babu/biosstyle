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
    ];
  },
  /* config options here */
};

export default nextConfig;
