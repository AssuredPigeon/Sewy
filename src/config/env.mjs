/**
 * Shared environment resolution for Astro config, site metadata, sitemap, and robots.txt.
 * Ensures canonical, Open Graph, hreflang, sitemap, and robots.txt always stay coherent.
 */
export function resolveSiteUrl() {
  const raw =
    process.env.SITE_URL?.trim() ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim() ||
    'https://sewybot.vercel.app';

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, '');
}

export function isLegalDraftsEnabled() {
  return process.env.SHOW_LEGAL_DRAFTS === 'true';
}
