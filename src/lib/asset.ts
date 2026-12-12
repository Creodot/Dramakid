/** Prefix for a site hosted under a sub-path, e.g. "/Dramakid" on GitHub Pages; empty everywhere else. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Root-relative public file path, adjusted for the base path. */
export function asset(path: string): string {
  return `${basePath}${path}`;
}
