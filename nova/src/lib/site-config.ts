const configuredSiteHost =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL;

const normalizedSiteHost = configuredSiteHost?.trim().replace(/\/$/, "");

export const siteUrl = new URL(
  normalizedSiteHost
    ? /^https?:\/\//i.test(normalizedSiteHost)
      ? normalizedSiteHost
      : `https://${normalizedSiteHost}`
    : "http://localhost:3000",
);

export const siteName = "Nova International";
