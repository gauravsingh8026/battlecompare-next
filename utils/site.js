/**
 * Canonical public site origin for SEO, Open Graph, and share links.
 * Set NEXT_PUBLIC_SITE_URL in the environment (e.g. https://shareoff.example.com).
 */
export const DEFAULT_SITE_URL = "https://shareoff.pages.dev";

export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;
  return raw.replace(/\/$/, "");
}

export function siteUrl(path = "/") {
  const base = getSiteUrl();
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const SITE_NAME = "ShareOff";
export const TWITTER_SITE = "@Leapofcode";
export const OG_IMAGE_PATH = "/assets/shareoff-og.png";
