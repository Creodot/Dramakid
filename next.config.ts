import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a static export served from https://creodot.github.io/Dramakid.
const githubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(githubPages && {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH,
    trailingSlash: true,
  }),
  images: {
    ...(githubPages && { loader: "custom", loaderFile: "./src/lib/image-loader.ts" }),
    // YouTube thumbnails for the testimonial video facades.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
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
