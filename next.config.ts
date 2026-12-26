import type { NextConfig } from "next";
import { securityHeaders } from "./security-headers";

const nextConfig: NextConfig = {
  // Don't tell visitors which framework runs the site.
  poweredByHeader: false,
  headers: async () => [{ source: "/(.*)", headers: securityHeaders(process.env.NODE_ENV === "development") }],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "empayro-assets.s3.ap-south-1.amazonaws.com",
        pathname: "/assets/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
