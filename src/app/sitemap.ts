import type { MetadataRoute } from "next";
import { programs } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

// Generated once at build time (required for the static GitHub Pages export).
export const dynamic = "force-static";

// Bump when page content changes; a fixed date keeps the sitemap stable between builds.
const LAST_UPDATED = new Date("2026-12-12");

const pages: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/programs", priority: 0.9, changeFrequency: "monthly" },
  { path: "/find-a-class", priority: 0.9, changeFrequency: "monthly" },
  { path: "/camps", priority: 0.8, changeFrequency: "monthly" },
  { path: "/our-story", priority: 0.6, changeFrequency: "yearly" },
  { path: "/testimonials", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
  ...programs.map((p) => ({
    path: `/programs/${p.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: LAST_UPDATED,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
