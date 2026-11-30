const DEFAULT_SITE_URL = "http://localhost:3000";

// Turns an env value into an origin URL, or null if it isn't a usable host.
// Tolerates common paste mistakes: surrounding quotes/whitespace, a leading
// "=" or "KEY=" prefix, a missing scheme, and trailing slashes or paths.
function parseSiteUrl(raw: string | undefined): URL | null {
  if (!raw) return null;

  const value = raw
    .trim()
    .replace(/^[A-Z0-9_]*=/, "")
    .replace(/^["'\s]+|["'\s]+$/g, "");
  if (!value) return null;

  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    const isValidHost =
      url.hostname === "localhost" || /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(url.hostname);
    return isValidHost ? new URL(url.origin) : null;
  } catch {
    return null;
  }
}

const candidates = [
  process.env.NEXT_PUBLIC_SITE_URL,
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
  process.env.VERCEL_URL,
];

const resolvedSiteUrl = candidates.map(parseSiteUrl).find((url) => url !== null);

if (!resolvedSiteUrl && process.env.NODE_ENV === "production") {
  console.warn(`[site-config] No valid site URL in env; falling back to ${DEFAULT_SITE_URL}`);
}

export const siteUrl = resolvedSiteUrl ?? new URL(DEFAULT_SITE_URL);

export const siteName = "Nova International";
