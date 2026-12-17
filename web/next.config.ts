import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Resolve and trace the app's own dependencies even with a parent lockfile.
  outputFileTracingRoot: __dirname,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
