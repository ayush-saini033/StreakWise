import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // Allow any HTTPS domain
        pathname: "/**", // Allow all paths
      },
    ],
  },
};

export default nextConfig;
