import type { NextConfig } from "next";

const projectRoot =
  typeof __dirname !== "undefined" ? __dirname : import.meta.dirname;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: projectRoot,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
