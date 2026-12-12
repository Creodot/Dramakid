import type { MetadataRoute } from "next";
import { asset } from "@/lib/asset";
import { site } from "@/lib/content";

// Generated once at build time (required for the static GitHub Pages export).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} | After-School Drama & Acting Classes`,
    short_name: site.name,
    description: site.description,
    start_url: asset("/"),
    display: "standalone",
    background_color: "#f6f3ed",
    theme_color: "#1b2a49",
    icons: [
      { src: asset("/icon.svg"), sizes: "any", type: "image/svg+xml" },
      { src: asset("/apple-icon.png"), sizes: "180x180", type: "image/png" },
    ],
  };
}
