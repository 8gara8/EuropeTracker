// Site-wide settings, read at build time.

export const SITE_NAME = "EuropeTracker";
export const SITE_DESCRIPTION = "A daily morning brief on the risk of the Russia-Ukraine war spilling into Europe: by which routes, where, and what changed in the last 24 hours.";

/**
 * The four trackers, in the order every one of them shows them in the bar at the top of the page: ME, Europe, Cyber, Unveiling. `id` "europe"
 * is this site (its tab links to "/" and is marked); the others are their sites' production addresses.
 */
export const TRACKERS = [
  { id: "me", label: "ME", href: "https://metracker.vercel.app" },
  { id: "europe", label: "Europe", href: "/" },
  { id: "cyber", label: "Cyber", href: "https://cybertracker-alpha.vercel.app" },
  { id: "unveiling", label: "Unveiling", href: "https://unveilingtracker.vercel.app" },
] as const;

/** The tracker whose site this is. */
export const THIS_TRACKER = "europe";

export function siteUrl(): string {
  return (process.env.ET_SITE_URL || "https://europetracker.vercel.app").replace(/\/+$/, "");
}

/** The content folder: ET_CONTENT_DIR, except that a review/DATE preview builds from the real content (SPEC §8.1). */
export function contentDir(): string {
  if (process.env.VERCEL_GIT_COMMIT_REF?.startsWith("review/")) return "content";
  return process.env.ET_CONTENT_DIR || "content";
}

/** True when the site is built from anything other than the real content folder. */
export function isSampleData(): boolean {
  return contentDir().replace(/\/+$/, "") !== "content";
}
