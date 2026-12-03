
import type { NextConfig } from "next";

const repoName = "aura-skincare-website";

const nextConfig: NextConfig = {
  output: "export",
  cacheComponents: false,
  partialPrefetching: false,

  basePath: process.env.NODE_ENV === "production" ? `/${repoName}` : "",

  images: {
    unoptimized: true,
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
