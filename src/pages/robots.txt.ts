import type { APIRoute } from 'astro';
import { resolveSiteUrl } from '@/config/env.mjs';

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() || resolveSiteUrl()).replace(/\/+$/, '');
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /privacy',
    'Disallow: /terms',
    'Disallow: /en/privacy',
    'Disallow: /en/terms',
    'Disallow: /invite',
    'Disallow: /en/invite',
    'Disallow: /discord',
    'Disallow: /en/discord',
    '',
    `Sitemap: ${baseUrl}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
