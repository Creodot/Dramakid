import type { ImageLoaderProps } from "next/image";
import { asset } from "./asset";

// Static hosting has no image optimizer: serve the original file. The width query keeps srcset entries distinct.
export default function imageLoader({ src, width }: ImageLoaderProps): string {
  return src.startsWith("/") ? `${asset(src)}?w=${width}` : src;
}
